import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  STANDARD_STUDENTS_SEED,
  STANDARD_STUDENT_CODES,
  STANDARD_STUDENT_COUNT,
  isStandardStudentCode,
  normalizeDetectiveCode,
} from '../src/data/standardStudents.js';
import {
  clearAdminSessionCredentials,
  readAdminSessionCredentials,
  storeAdminSessionCredentials,
  verifyAdminCredentials,
  verifyJuryCredentials,
} from '../src/services/credentialAuth.js';
import {
  ensureSeeded,
  exportAllLocalDataJson,
  getAdminStudentRoster,
  getAllStudents,
  getStudentByCode,
  loginStudent,
  registerStudent,
  setDemoSessionActive,
  updateAdminStudentManualName,
  updateStudentCharacter,
} from '../src/services/dataAdapter.js';
import {
  exportDeprivationScratchCsv,
  exportDrivingEthicsCsv,
  exportInteractionsCsv,
  exportLikertCsv,
  exportModul5ExamCsv,
  exportPixelMemoryCsv,
  exportPrePostCsv,
  exportPrePostSpssCsv,
} from '../src/services/csvExporter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    clear: () => map.clear(),
  };
}

function withMockBrowserStorage(fn) {
  const prevWindow = globalThis.window;
  const localStorage = createMemoryStorage();
  const sessionStorage = createMemoryStorage();
  globalThis.window = { localStorage, sessionStorage };
  return Promise.resolve()
    .then(() => fn({ localStorage, sessionStorage }))
    .finally(() => {
      setDemoSessionActive(null);
      if (prevWindow === undefined) {
        delete globalThis.window;
      } else {
        globalThis.window = prevWindow;
      }
    });
}

// 1. Closed Beta Lock
test('R1: registerStudent() is locked for Closed Beta with exact message', async () => {
  await withMockBrowserStorage(async () => {
    await assert.rejects(
      () =>
        registerStudent({
          groupType: 'deney',
          inviteCode: 'DENEY2027',
          grade: 7,
          pin: '1234',
        }),
      (err) => {
        assert.equal(
          err.message,
          'Kapalı Beta: Üye alımları ölçme değerlendirme işleminden sonra açılacaktır.'
        );
        return true;
      }
    );
  });
});

// 2. 45 Standard Students (ogrenci1-ogrenci45)
test('R3: 45 standard students have sequential codes, unique 4-digit PINs, and character_created=false', () => {
  assert.equal(STANDARD_STUDENT_COUNT, 45);
  assert.equal(STANDARD_STUDENT_CODES.length, 45);
  assert.equal(STANDARD_STUDENTS_SEED.length, 45);

  const pins = new Set();
  STANDARD_STUDENTS_SEED.forEach((student, idx) => {
    const expectedCode = `ogrenci${idx + 1}`;
    assert.equal(student.detective_code, expectedCode);
    assert.equal(STANDARD_STUDENT_CODES[idx], expectedCode);
    assert.match(student.access_pin, /^\d{4}$/);
    assert.equal(/^(\d)\1{3}$/.test(student.access_pin), false, `${expectedCode} PIN must not repeat 1 digit`);
    assert.equal(student.character_created, false);
    assert.equal(student.role, 'deney');
    assert.equal(student.group_type, 'deney');
    pins.add(student.access_pin);
  });

  assert.equal(pins.size, 45, 'All 45 standard student PINs must be strictly unique');
});

test('R3: normalizeDetectiveCode lowercases ogrenci1..ogrenci45 and uppercases legacy codes', () => {
  assert.equal(normalizeDetectiveCode(' OGRENCI1 '), 'ogrenci1');
  assert.equal(normalizeDetectiveCode('Ogrenci45'), 'ogrenci45');
  assert.equal(normalizeDetectiveCode('dk-d101'), 'DK-D101');
  assert.equal(normalizeDetectiveCode('dk-juri'), 'DK-JURI');
  assert.equal(normalizeDetectiveCode('ogrenci46'), 'OGRENCI46');
  assert.equal(isStandardStudentCode('ogrenci1'), true);
  assert.equal(isStandardStudentCode('OGRENCI45'), true);
  assert.equal(isStandardStudentCode('ogrenci0'), false);
  assert.equal(isStandardStudentCode('ogrenci46'), false);
});

test('R3 & R6: all 45 standard students log in with unique PIN, strip sensitive fields, and persist character creation', async () => {
  await withMockBrowserStorage(async () => {
    ensureSeeded();

    for (const seed of STANDARD_STUDENTS_SEED) {
      const loggedIn = await loginStudent({
        detectiveCode: seed.detective_code.toUpperCase(),
        pin: seed.access_pin,
      });
      assert.equal(loggedIn.detective_code, seed.detective_code);
      assert.equal(loggedIn.character_created, false);
      assert.equal('pin_hash' in loggedIn, false);
      assert.equal('access_pin' in loggedIn, false);
      assert.equal('manual_name' in loggedIn, false);
    }

    await assert.rejects(
      () => loginStudent({ detectiveCode: 'ogrenci1', pin: '0000' }),
      /PIN kodu eşleşmedi/
    );

    const updated = await updateStudentCharacter('OGRENCI1', {
      avatarGender: 'erkek',
      characterCreated: true,
    });
    assert.equal(updated.detective_code, 'ogrenci1');
    assert.equal(updated.avatar_gender, 'erkek');
    assert.equal(updated.character_created, true);
    assert.equal('pin_hash' in updated, false);
    assert.equal('access_pin' in updated, false);
    assert.equal('manual_name' in updated, false);

    const reloaded = await getStudentByCode('ogrenci1');
    assert.equal(reloaded.avatar_gender, 'erkek');
    assert.equal(reloaded.character_created, true);
  });
});

// 3. Admin & Jury Credential Verification
test('R2 & R4: admin and jury credential verifiers accept valid pairs and reject invalid or cross-role pairs', async () => {
  assert.equal(verifyAdminCredentials('dijitalehliyet', 'metehan2204').valid, true);
  assert.equal(verifyAdminCredentials(' DIJITALEHLIYET ', 'metehan2204').valid, true);
  assert.equal(verifyAdminCredentials('dijitalehliyet', 'wrong').valid, false);
  assert.equal(verifyAdminCredentials('tubitakjuri', '2204-b').valid, false);
  assert.equal(verifyAdminCredentials('', '').valid, false);

  assert.equal(verifyJuryCredentials('tubitakjuri', '2204-b').valid, true);
  assert.equal(verifyJuryCredentials(' TUBITAKJURI ', '2204-b').valid, true);
  assert.equal(verifyJuryCredentials('tubitakjuri', 'dijitalkalkan').valid, false);
  assert.equal(verifyJuryCredentials('tubitakjuri', 'wrong').valid, false);
  assert.equal(verifyJuryCredentials('dijitalehliyet', 'metehan2204').valid, false);
  assert.equal(verifyJuryCredentials('', '').valid, false);

  await withMockBrowserStorage(async () => {
    assert.equal(storeAdminSessionCredentials('dijitalehliyet', 'wrong'), false);
    assert.equal(readAdminSessionCredentials(), null);
    assert.equal(storeAdminSessionCredentials('dijitalehliyet', 'metehan2204'), true);
    assert.deepEqual(readAdminSessionCredentials(), {
      username: 'dijitalehliyet',
      password: 'metehan2204',
    });
    clearAdminSessionCredentials();
    assert.equal(readAdminSessionCredentials(), null);
  });
});

// 4. Admin Roster, Corrupted Recovery & Strict Anonymity
test('R2 & R3: getAdminStudentRoster returns 45 sorted rows, blocks jury_demo, recovers corrupted storage, and preserves anonymity', async () => {
  const adminCreds = { username: 'dijitalehliyet', password: 'metehan2204' };
  const secretName = 'Ahmet Gizli Denek';

  await withMockBrowserStorage(async ({ localStorage }) => {
    ensureSeeded();

    // Reject bad admin credentials and jury_demo (ER-01)
    await assert.rejects(
      () => getAdminStudentRoster({ username: 'dijitalehliyet', password: 'bad' }),
      /kimlik doğrulaması başarısız/
    );
    await assert.rejects(
      () => getAdminStudentRoster(adminCreds, { role: 'jury_demo' }),
      /salt-okunurdur/
    );
    await assert.rejects(
      () =>
        updateAdminStudentManualName(
          { ...adminCreds, studentCode: 'ogrenci1', manualName: 'Blocked' },
          { role: 'jury_demo' }
        ),
      /salt-okunurdur/
    );
    await assert.rejects(
      () =>
        updateAdminStudentManualName({
          ...adminCreds,
          studentCode: 'ogrenci46',
          manualName: 'Out of bounds',
        }),
      /ogrenci1–ogrenci45/
    );

    const roster = await getAdminStudentRoster(adminCreds);
    assert.equal(roster.length, 45);
    assert.deepEqual(
      roster.map((r) => r.student_code),
      STANDARD_STUDENT_CODES
    );

    // Save manual name for ogrenci1
    const saved = await updateAdminStudentManualName({
      ...adminCreds,
      studentCode: 'OGRENCI1',
      manualName: `  ${secretName}  `,
    });
    assert.equal(saved.student_code, 'ogrenci1');
    assert.equal(saved.manual_name, secretName);

    const ogrenci1Pin = STANDARD_STUDENTS_SEED[0].access_pin;

    // Corrupt de101_admin_roster_v1 with mixed invalid items while keeping ogrenci1 valid entry
    localStorage.setItem(
      'de101_admin_roster_v1',
      JSON.stringify([
        null,
        { student_code: 'invalid99', access_pin: '9999', manual_name: 'Bad' },
        { student_code: 'ogrenci1', access_pin: '0000', manual_name: secretName },
      ])
    );

    const recoveredRoster = await getAdminStudentRoster(adminCreds);
    assert.equal(recoveredRoster.length, 45);
    assert.deepEqual(
      recoveredRoster.map((r) => r.student_code),
      STANDARD_STUDENT_CODES
    );
    assert.equal(recoveredRoster[0].student_code, 'ogrenci1');
    assert.equal(recoveredRoster[0].access_pin, ogrenci1Pin, 'Corrupted PIN must be restored from seed');
    assert.equal(recoveredRoster[0].manual_name, secretName, 'Valid manual_name must be preserved across recovery');

    // Also recover completely non-array corrupted roster without crashing
    localStorage.setItem('de101_admin_roster_v1', '{"broken":true}');
    const fullResetRoster = await getAdminStudentRoster(adminCreds);
    assert.equal(fullResetRoster.length, 45);

    // Re-apply secretName for strict anonymity leakage checks
    await updateAdminStudentManualName({
      ...adminCreds,
      studentCode: 'ogrenci1',
      manualName: secretName,
    });

    const allStudents = await getAllStudents();
    const byCode = await getStudentByCode('ogrenci1');
    const loggedIn = await loginStudent({ detectiveCode: 'ogrenci1', pin: ogrenci1Pin });
    const jsonBackup = exportAllLocalDataJson();

    const csvOutputs = [
      exportPrePostCsv(allStudents, [], { role: 'admin', includeDemo: true, download: false }),
      exportLikertCsv(allStudents, [], [], { role: 'admin', includeDemo: true, download: false }),
      exportInteractionsCsv([], allStudents, { role: 'admin', includeDemo: true, download: false }),
      exportPixelMemoryCsv(allStudents, [], { role: 'admin', includeDemo: true, download: false }),
      exportDrivingEthicsCsv(allStudents, [], { role: 'admin', includeDemo: true, download: false }),
      exportDeprivationScratchCsv(allStudents, [], { role: 'admin', includeDemo: true, download: false }),
      exportPrePostSpssCsv(allStudents, [], { role: 'admin', includeDemo: true, download: false }),
      exportModul5ExamCsv(allStudents, [], { role: 'admin', includeDemo: true, download: false }),
    ];

    const leakPayloads = [
      localStorage.getItem('de101_students_v3') || '',
      JSON.stringify(allStudents),
      JSON.stringify(byCode),
      JSON.stringify(loggedIn),
      JSON.stringify(jsonBackup),
      ...csvOutputs,
    ];

    for (const payload of leakPayloads) {
      assert.equal(payload.includes(secretName), false, 'manual_name leaked outside admin roster');
      assert.equal(payload.includes('manual_name'), false, 'manual_name key leaked outside admin roster');
      assert.equal(payload.includes('access_pin'), false, 'access_pin key leaked outside admin roster');
      assert.equal(payload.includes(ogrenci1Pin), false, 'raw 4-digit PIN leaked outside admin roster');
    }
  });
});

// 5. Route & UI Static Acceptance Assertions
test('R1, R2, R4, R5, R6: routes, closed beta copy, hidden adminpaneli, credentialed jury link, and zero emojis', () => {
  const readSrc = (rel) => fs.readFileSync(path.join(PROJECT_ROOT, rel), 'utf8');

  const appJsx = readSrc('src/App.jsx');
  assert.match(appJsx, /path="\/adminpaneli"/);
  assert.match(appJsx, /path="\/karakter-olustur"/);
  assert.match(appJsx, /path="\/profil"/);
  assert.equal(/path="\/admin"/.test(appJsx), false, 'Legacy /admin route must be removed');

  const studentUiFiles = [
    'src/components/layout/navbar.jsx',
    'src/components/layout/footer.jsx',
    'src/pages/home-page.jsx',
    'src/pages/auth-page.jsx',
    'src/pages/dashboard-page.jsx',
    'src/components/layout/auth-guard.jsx',
    'src/components/assessment/AssessmentBattery.jsx',
  ];

  for (const rel of studentUiFiles) {
    const content = readSrc(rel);
    assert.equal(
      content.includes('/adminpaneli'),
      false,
      `${rel} must not contain any link or reference to /adminpaneli`
    );
    assert.equal(
      /(?<!\/)\/admin(?![a-z0-9_-])/i.test(content),
      false,
      `${rel} must not contain any link or reference to /admin`
    );
  }

  const authPage = readSrc('src/pages/auth-page.jsx');
  const homePage = readSrc('src/pages/home-page.jsx');
  const footer = readSrc('src/components/layout/footer.jsx');
  const navbar = readSrc('src/components/layout/navbar.jsx');
  const authGuard = readSrc('src/components/layout/auth-guard.jsx');

  for (const page of [authPage, homePage, footer]) {
    assert.equal(page.includes('Kapalı Beta'), true);
    assert.equal(page.includes('Üye alımları ölçme değerlendirme işleminden sonra açılacaktır.'), true);
  }

  // No quick test accounts or registration form in AuthPage
  for (const forbidden of ['DK-D101', 'DK-D102', 'DK-K201', 'Yeni Dedektif Kaydı', 'Hızlı Test']) {
    assert.equal(authPage.includes(forbidden), false, `AuthPage must not contain "${forbidden}"`);
  }

  // Credentialed Jury Panel buttons without passwordless enterJuryDemo
  for (const ui of [navbar, homePage, authGuard]) {
    assert.equal(ui.includes('Jüri Paneli'), true);
    assert.equal(ui.includes('/giris?mode=juri'), true);
  }

  const walkSrc = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walkSrc(full) : [full];
    });
  const allSrcFiles = walkSrc(path.join(PROJECT_ROOT, 'src')).filter((f) => /\.(js|jsx)$/.test(f));
  const emojiRe = /\p{Extended_Pictographic}/gu;

  for (const file of allSrcFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(
      content.includes('enterJuryDemo'),
      false,
      `Passwordless enterJuryDemo must not exist in ${path.relative(PROJECT_ROOT, file)}`
    );
    assert.equal(
      content.match(emojiRe),
      null,
      `Unicode emoji found in ${path.relative(PROJECT_ROOT, file)}`
    );
  }
});
