// 45 Standart Öğrenci Hesabı (ogrenci1..ogrenci45) ve Deterministik Benzersiz 4 Haneli PIN Tanımları
// ÖNEMLİ: Bu dosya kişisel veri (ad/soyad) içermez. Manuel isimler yalnızca /adminpaneli üzerinde admin tarafından atanır.

export const STANDARD_STUDENT_COUNT = 45;

export const STANDARD_STUDENT_CODES = Array.from(
  { length: STANDARD_STUDENT_COUNT },
  (_, index) => `ogrenci${index + 1}`
);

const STANDARD_STUDENT_CODE_RE = /^ogrenci([1-9]|[1-3][0-9]|4[0-5])$/i;

export function isStandardStudentCode(rawCode) {
  return STANDARD_STUDENT_CODE_RE.test(String(rawCode || '').trim());
}

export function normalizeDetectiveCode(rawCode) {
  const trimmed = String(rawCode || '').trim();
  if (!trimmed) return '';
  return isStandardStudentCode(trimmed) ? trimmed.toLowerCase() : trimmed.toUpperCase();
}

export function hashPin(pin) {
  const normalized = String(pin || '').trim();
  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `pin_${(hash >>> 0).toString(16)}`;
}

function buildDeterministicUniquePins(count = STANDARD_STUDENT_COUNT) {
  const pins = [];
  const used = new Set();
  let seed = 20270451;
  for (let i = 0; i < count; i += 1) {
    let candidate = '';
    do {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const numeric = 1000 + (seed % 9000);
      candidate = String(numeric);
    } while (used.has(candidate) || /^(\d)\1{3}$/.test(candidate));
    used.add(candidate);
    pins.push(candidate);
  }
  return pins;
}

const DETERMINISTIC_PINS = buildDeterministicUniquePins(STANDARD_STUDENT_COUNT);

export const STANDARD_STUDENTS_SEED = STANDARD_STUDENT_CODES.map((code, index) => {
  const accessPin = DETERMINISTIC_PINS[index];
  return {
    detective_code: code,
    access_pin: accessPin,
    pin_hash: hashPin(accessPin),
    role: 'deney',
    group_type: 'deney',
    grade: 7,
    avatar_gender: 'kiz',
    character_created: false,
    consent_confirmed: true,
    xp: 0,
    rank_title: 'Ekran Yolcusu',
    badges: [],
    completed_modules: [],
    module5_unlocked: false,
    glare_profile: {
      gorselSuphe: 25,
      baglamKontrolu: 25,
      ucSaniyeFreni: 25,
      kanitUretimi: 25,
    },
    baseline_profile: {
      gorselSuphe: 25,
      baglamKontrolu: 25,
      ucSaniyeFreni: 25,
      kanitUretimi: 25,
    },
  };
});
