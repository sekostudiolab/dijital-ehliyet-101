// Yönetici (/adminpaneli) ve TÜBİTAK Jüri Paneli için Hash Doğrulamalı Kimlik Yardımcıları

const ADMIN_CREDENTIAL_SESSION_KEY = 'de101_admin_cred_v1';

const EXPECTED_ADMIN_USER_HASH = '625c74d0_72947912';
const EXPECTED_ADMIN_PASS_HASH = '1ac97167_ca231d7f';

const EXPECTED_JURY_USER_HASH = '2565846d_16b98575';
const EXPECTED_JURY_PASS_HASH = '2a5d4042_7ab86eb0';

export function fnv1aHash(str) {
  const input = String(str || '');
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function djb2Hash(str) {
  const input = String(str || '');
  let h = 5381;
  for (let i = 0; i < input.length; i += 1) {
    h = (Math.imul(h, 33) ^ input.charCodeAt(i)) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

function computeCredentialDigest(value) {
  return `${fnv1aHash(value)}_${djb2Hash(value)}`;
}

export function verifyAdminCredentials(username, password) {
  const normalizedUser = String(username || '').trim().toLowerCase();
  const normalizedPass = String(password || '').trim();
  const valid =
    Boolean(normalizedUser && normalizedPass) &&
    computeCredentialDigest(normalizedUser) === EXPECTED_ADMIN_USER_HASH &&
    computeCredentialDigest(normalizedPass) === EXPECTED_ADMIN_PASS_HASH;
  return { valid };
}

export function verifyJuryCredentials(username, password) {
  const normalizedUser = String(username || '').trim().toLowerCase();
  const normalizedPass = String(password || '').trim();
  const valid =
    Boolean(normalizedUser && normalizedPass) &&
    computeCredentialDigest(normalizedUser) === EXPECTED_JURY_USER_HASH &&
    computeCredentialDigest(normalizedPass) === EXPECTED_JURY_PASS_HASH;
  return { valid };
}

export function storeAdminSessionCredentials(username, password) {
  if (typeof window === 'undefined' || !window.sessionStorage) return false;
  const normalizedUser = String(username || '').trim().toLowerCase();
  const normalizedPass = String(password || '').trim();
  if (!verifyAdminCredentials(normalizedUser, normalizedPass).valid) {
    return false;
  }
  try {
    window.sessionStorage.setItem(
      ADMIN_CREDENTIAL_SESSION_KEY,
      JSON.stringify({ username: normalizedUser, password: normalizedPass })
    );
    return true;
  } catch {
    return false;
  }
}

export function readAdminSessionCredentials() {
  if (typeof window === 'undefined' || !window.sessionStorage) return null;
  try {
    const raw = window.sessionStorage.getItem(ADMIN_CREDENTIAL_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const { username, password } = parsed;
    if (!verifyAdminCredentials(username, password).valid) return null;
    return {
      username: String(username).trim().toLowerCase(),
      password: String(password).trim(),
    };
  } catch {
    return null;
  }
}

export function clearAdminSessionCredentials() {
  if (typeof window === 'undefined' || !window.sessionStorage) return;
  try {
    window.sessionStorage.removeItem(ADMIN_CREDENTIAL_SESSION_KEY);
  } catch {
    // Sessiz geç
  }
}
