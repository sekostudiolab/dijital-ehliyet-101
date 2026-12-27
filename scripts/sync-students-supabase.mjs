#!/usr/bin/env node
/**
 * Dijital Ehliyet 101 — 45 Standart Öğrenci (ogrenci1..ogrenci45) Supabase Senkronizasyon Betiği
 * Mevcut öğrenci ilerlemesini (xp, rozetler, tamamlanan modüller, karakter seçimi) ve
 * admin_student_roster.manual_name alanlarını KESİNLİKLE ezmeden (tahribatsız) senkronize eder.
 *
 * Kullanım:
 *   node scripts/sync-students-supabase.mjs --dry-run
 *   SUPABASE_SERVICE_ROLE_KEY=... VITE_SUPABASE_URL=... node scripts/sync-students-supabase.mjs
 *   ADMIN_USERNAME=... ADMIN_PASSWORD=... VITE_SUPABASE_URL=... VITE_SUPABASE_ANON_KEY=... node scripts/sync-students-supabase.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { STANDARD_STUDENTS_SEED } from '../src/data/standardStudents.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function loadEnvFiles() {
  const envVars = {};
  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(PROJECT_ROOT, filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (key) envVars[key] = val;
    }
  }
  return { ...envVars, ...process.env };
}

function parseArgs(argv) {
  const args = { dryRun: false, showPins: false, username: '', password: '' };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--dry-run') args.dryRun = true;
    else if (token === '--show-pins') args.showPins = true;
    else if (token === '--username' && argv[i + 1]) {
      args.username = argv[i + 1];
      i += 1;
    } else if (token === '--password' && argv[i + 1]) {
      args.password = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

async function syncWithServiceRole(supabase) {
  const studentRows = STANDARD_STUDENTS_SEED.map(({ access_pin: _ap, ...student }) => student);
  const rosterRows = STANDARD_STUDENTS_SEED.map((s) => ({
    student_code: s.detective_code,
    access_pin: s.access_pin,
    manual_name: '',
  }));

  const { error: studentsError } = await supabase
    .from('students')
    .upsert(studentRows, { onConflict: 'detective_code', ignoreDuplicates: true });

  if (studentsError) {
    throw new Error(`students tablosu senkronize edilemedi: ${studentsError.message}`);
  }

  const { error: rosterError } = await supabase
    .from('admin_student_roster')
    .upsert(rosterRows, { onConflict: 'student_code', ignoreDuplicates: true });

  if (rosterError) {
    throw new Error(`admin_student_roster tablosu senkronize edilemedi: ${rosterError.message}`);
  }

  return studentRows.length;
}

async function syncWithAdminRpc(supabase, username, password) {
  const payload = STANDARD_STUDENTS_SEED.map((s) => ({
    detective_code: s.detective_code,
    access_pin: s.access_pin,
    pin_hash: s.pin_hash,
    grade: s.grade,
    avatar_gender: s.avatar_gender,
    character_created: s.character_created,
  }));

  const { data, error } = await supabase.rpc('admin_sync_standard_students', {
    p_username: username,
    p_password: password,
    p_items: payload,
  });

  if (error) {
    throw new Error(`admin_sync_standard_students RPC hatası: ${error.message}`);
  }
  return Number(data || payload.length);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const env = loadEnvFiles();
  const uniquePins = new Set(STANDARD_STUDENTS_SEED.map((s) => s.access_pin));

  if (uniquePins.size !== STANDARD_STUDENTS_SEED.length) {
    throw new Error('Standart öğrenci PIN kodlarında tekrar tespit edildi.');
  }

  if (args.dryRun) {
    console.log(
      `[DRY-RUN] ${STANDARD_STUDENTS_SEED.length}/45 standart öğrenci (${STANDARD_STUDENTS_SEED[0].detective_code}..${STANDARD_STUDENTS_SEED[STANDARD_STUDENTS_SEED.length - 1].detective_code}) ve ${uniquePins.size} benzersiz 4 haneli PIN hazır.`
    );
    if (args.showPins) {
      for (const s of STANDARD_STUDENTS_SEED) {
        console.log(`${s.detective_code}: ${s.access_pin}`);
      }
    }
    return;
  }

  const supabaseUrl = (env.VITE_SUPABASE_URL || env.SUPABASE_URL || '').trim();
  const serviceRoleKey = (env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const anonKey = (env.VITE_SUPABASE_ANON_KEY || env.SUPABASE_ANON_KEY || '').trim();
  const adminUsername = (args.username || env.ADMIN_USERNAME || '').trim();
  const adminPassword = (args.password || env.ADMIN_PASSWORD || '').trim();

  if (!supabaseUrl) {
    throw new Error('VITE_SUPABASE_URL veya SUPABASE_URL ortam değişkeni tanımlanmalıdır.');
  }

  if (serviceRoleKey) {
    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const count = await syncWithServiceRole(supabase);
    console.log(`[SYNC] Service role ile ${count} standart öğrenci tahribatsız olarak senkronize edildi.`);
    return;
  }

  if (anonKey && adminUsername && adminPassword) {
    const supabase = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const count = await syncWithAdminRpc(supabase, adminUsername, adminPassword);
    console.log(`[SYNC] Admin RPC ile ${count} standart öğrenci tahribatsız olarak senkronize edildi.`);
    return;
  }

  throw new Error(
    'Senkronizasyon için SUPABASE_SERVICE_ROLE_KEY veya (VITE_SUPABASE_ANON_KEY + ADMIN_USERNAME + ADMIN_PASSWORD) gereklidir.'
  );
}

main().catch((err) => {
  console.error('[SYNC ERROR]:', err.message);
  process.exit(1);
});
