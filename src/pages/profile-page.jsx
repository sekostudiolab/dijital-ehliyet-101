import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Gamepad2,
  GraduationCap,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Unlock,
  UserCheck,
} from 'lucide-react';
import XpBar from '../components/common/xp-bar';
import BadgeCard from '../components/common/badge-card';
import StudentCharacterCard from '../components/common/student-character-card';
import { BADGES, MODULES } from '../data/contentConfig';
import {
  DEFENSE_GEAR_CATALOG,
  STARTER_CHARACTERS,
  getCharacterDefenseLevel,
  normalizeAvatarGender,
} from '../data/character-gear-data';
import { useAuth } from '../context/AuthContext';

const GLARE_DIMENSIONS = [
  {
    key: 'gorselSuphe',
    fallbackModKey: 'modul1',
    label: 'Görsel Şüphe & Doku Otopsisi',
    subtitle: 'Tarih, coğrafya ve sentetik görsel tutarsızlıklarını yakalama',
    colorClass: 'from-sky-500 to-blue-600',
  },
  {
    key: 'baglamKontrolu',
    fallbackModKey: 'modul2',
    label: 'Bağlam Kontrolü & Kaynak Sorgusu',
    subtitle: 'Işık çerçevesi yanlılığı ve sahte bellek etkisini çözme',
    colorClass: 'from-teal-500 to-emerald-600',
  },
  {
    key: 'ucSaniyeFreni',
    fallbackModKey: 'modul3',
    label: '3 Saniye Dürtü Freni',
    subtitle: 'Hızlı akış kancalarını durdurup mantık safsatasını ayıklama',
    colorClass: 'from-amber-500 to-orange-500',
  },
  {
    key: 'kanitUretimi',
    fallbackModKey: 'modul4',
    label: 'Kanıt Üretimi & Öz-Değer Kalkanı',
    subtitle: 'Kusursuzluk vitrinlerini kazıyıp etik karar üretme',
    colorClass: 'from-rose-500 to-teal-500',
  },
];

export default function ProfilePage() {
  const { user, role, rankInfo, updateAvatarGender, getModuleLockStatus } = useAuth();

  const completedModules = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
  const validModuleIds = new Set(MODULES.map((m) => m.id));
  const completedModuleCount = new Set(
    completedModules.filter((id) => validModuleIds.has(id))
  ).size;
  const earnedBadges = Array.isArray(user?.badges) ? user.badges : [];
  const defenseLevel = getCharacterDefenseLevel(completedModules);
  const gender = normalizeAvatarGender(user?.avatar_gender);
  const starterInfo = STARTER_CHARACTERS[gender] || STARTER_CHARACTERS.kiz;
  const canSwitchCharacter = role === 'deney' || role === 'kontrol';

  const currentProfile = user?.glare_profile || {
    gorselSuphe: 30,
    baglamKontrolu: 30,
    ucSaniyeFreni: 30,
    kanitUretimi: 30,
  };
  const baselineProfile = user?.baseline_profile || {
    gorselSuphe: 25,
    baglamKontrolu: 25,
    ucSaniyeFreni: 25,
    kanitUretimi: 25,
  };

  const roleLabel =
    role === 'jury_demo'
      ? 'TÜBİTAK Jüri Paneli'
      : role === 'admin'
        ? 'Yönetici'
        : role === 'kontrol'
          ? 'Kontrol Grubu'
          : 'Deney Grubu';

  const pretestDone = Boolean(user?.pretest_completed || completedModules.includes('modul-0'));
  const posttestDone = Boolean(user?.posttest_completed || completedModules.includes('son-test'));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Üst Anonim Profil & Rütbe Başlığı */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-lab-navy to-slate-900 text-white border border-teal-400/30 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500/20 border border-teal-400/40 px-3 py-1 font-mono text-xs font-bold text-teal-200">
                <UserCheck className="w-3.5 h-3.5" />
                {user?.detective_code}
              </span>
              <span className="rounded-xl bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-slate-200">
                {user?.grade || 7}. Sınıf
              </span>
              <span className="rounded-xl bg-blue-500/20 border border-sky-400/30 px-3 py-1 text-xs font-bold text-sky-200 uppercase">
                {roleLabel}
              </span>
              <span className="rounded-xl bg-amber-500/20 border border-amber-400/35 px-3 py-1 text-xs font-bold text-amber-200">
                {starterInfo.label}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              Dedektif Profilim ve Gelişim Karnem
            </h1>

            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Mevcut rütben: <strong className="text-amber-300">{rankInfo?.currentRank?.title}</strong> •{' '}
              Tamamlanan modül: <strong className="text-white">{completedModuleCount} / {MODULES.length}</strong> •{' '}
              Savunma ekipmanı:{' '}
              <strong className="text-teal-300">
                {defenseLevel} / {DEFENSE_GEAR_CATALOG.length} Açık
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {canSwitchCharacter && (
              <Link
                to="/karakter-olustur"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-3 min-h-[48px] text-xs sm:text-sm font-bold text-slate-100 transition"
              >
                <Compass className="w-4 h-4 text-teal-300" />
                Karakter Seçim Ekranı
              </Link>
            )}
            <Link
              to="/panel"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-immune-teal to-sky-600 hover:brightness-110 px-6 py-3 min-h-[48px] text-sm font-extrabold text-white transition shadow-lg shadow-teal-950/50"
            >
              <Gamepad2 className="w-4 h-4" />
              Yolculuk Paneline Geç
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Hızlı Durum Özeti Kutucukları */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
            <span className="text-slate-400 block">Toplam Puan</span>
            <span className="font-mono text-lg font-extrabold text-amber-300 mt-0.5 block">
              {Number(user?.xp || 0)} XP
            </span>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
            <span className="text-slate-400 block">Savunma Seviyesi</span>
            <span className="font-mono text-lg font-extrabold text-teal-300 mt-0.5 block">
              {defenseLevel} / 5
            </span>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
            <span className="text-slate-400 block">Kazanılan Rozet</span>
            <span className="font-mono text-lg font-extrabold text-sky-300 mt-0.5 block">
              {earnedBadges.length} / {BADGES.length}
            </span>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
            <span className="text-slate-400 block">Ölçüm Durumu</span>
            <span className="font-bold text-sm text-emerald-300 mt-1 block">
              {posttestDone ? 'Ön + Son Test Tamam' : pretestDone ? 'Ön Test Tamamlandı' : 'Ön Test Bekliyor'}
            </span>
          </div>
        </div>
      </section>

      {/* XP ve Rütbe Çubuğu */}
      <XpBar xp={user?.xp || 0} completedModules={completedModules} />

      {/* Karakter Kartı ve Savunma Ekipmanları */}
      <StudentCharacterCard
        student={user}
        allowGenderSwitch={canSwitchCharacter}
        onChangeGender={updateAvatarGender}
      />

      {/* GLARE 4 Boyutlu Bilişsel Kalkan Gelişimi + Ölçme Durumu */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
                4 Boyutlu Bilişsel Bağışıklık Profili
              </span>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Beceri Alanlarına Göre Gelişim
              </h2>
            </div>
            <TrendingUp className="w-6 h-6 text-immune-teal" />
          </div>

          <div className="space-y-4">
            {GLARE_DIMENSIONS.map((dim) => {
              const currentVal = Number(
                currentProfile[dim.key] ?? currentProfile[dim.fallbackModKey] ?? 25
              );
              const baseVal = Number(
                baselineProfile[dim.key] ?? baselineProfile[dim.fallbackModKey] ?? 25
              );
              const clampedCurrent = Math.min(100, Math.max(0, Math.round(currentVal)));
              const clampedBase = Math.min(100, Math.max(0, Math.round(baseVal)));
              const delta = clampedCurrent - clampedBase;

              return (
                <div key={dim.key} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-sm text-slate-900">{dim.label}</h3>
                      <p className="text-xs text-slate-600">{dim.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs shrink-0">
                      <span className="rounded-lg bg-slate-200 text-slate-700 px-2 py-0.5 font-semibold">
                        Başlangıç: {clampedBase}
                      </span>
                      <span className="rounded-lg bg-lab-navy text-teal-300 px-2.5 py-0.5 font-bold">
                        Güncel: {clampedCurrent}/100
                      </span>
                      {delta > 0 && (
                        <span className="rounded-lg bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold">
                          +{delta}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="relative h-3 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${dim.colorClass} transition-all duration-500`}
                      style={{ width: `${clampedCurrent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ölçme & Sertifika Özeti */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
                Ölçme Değerlendirme & Mezuniyet
              </span>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Test ve Belge Durumun
              </h2>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="font-display font-bold text-sm text-slate-900 block">
                    Modül 0: Ön Test & Algı Ölçeği
                  </span>
                  <span className="text-xs text-slate-600">Başlangıç bilişsel kalkan ölçümü</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                    pretestDone
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {pretestDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  {pretestDone ? 'Tamamlandı' : 'Bekliyor'}
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="font-display font-bold text-sm text-slate-900 block">
                    Son Test & Gelişim Karşılaştırması
                  </span>
                  <span className="text-xs text-slate-600">Eğitim sonrası kazanım ölçümü</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                    posttestDone
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {posttestDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  {posttestDone ? 'Tamamlandı' : 'Sırada'}
                </span>
              </div>

              <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="font-display font-bold text-sm text-slate-900 block">
                    15 Yaş Öncesi Dijital Ehliyet Belgesi
                  </span>
                  <span className="text-xs text-slate-600">Modül 5 ve Son Test sonrası sertifika</span>
                </div>
                <Link
                  to="/mezuniyet"
                  className="inline-flex items-center gap-1 rounded-xl bg-lab-navy text-white px-3 py-2 text-xs font-bold hover:bg-shield-blue transition shrink-0"
                >
                  <GraduationCap className="w-4 h-4 text-teal-300" />
                  İncele
                </Link>
              </div>
            </div>
          </div>

          <Link
            to="/panel"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-shield-blue text-white px-5 py-3 text-sm font-extrabold hover:bg-blue-700 transition shadow-sm"
          >
            Yolculuk Paneline Geç
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5 Rozet Koleksiyonu */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-glare-amber">
              Başarı Koleksiyonu
            </span>
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              5 Dedektif Rozeti ({earnedBadges.length} / {BADGES.length})
            </h2>
          </div>
          <Award className="w-6 h-6 text-glare-amber" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {BADGES.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} earned={earnedBadges.includes(badge.id)} />
          ))}
        </div>
      </section>

      {/* Modül Bazlı İlerleme Tablosu */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
              Adım Adım Modül Durumu
            </span>
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Modül İlerleme Haritan
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold text-immune-teal">
            <ShieldCheck className="w-4 h-4" />
            {completedModuleCount} / {MODULES.length} Tamamlandı
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {MODULES.map((mod) => {
            const isDone = completedModules.includes(mod.id);
            const lockInfo = getModuleLockStatus(mod.id);

            return (
              <div
                key={mod.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${
                  isDone
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : lockInfo.unlocked
                      ? 'bg-white border-slate-200'
                      : 'bg-slate-50 border-slate-200 opacity-85'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                        Modül {mod.order}
                      </span>
                      <span className="font-mono text-xs font-bold text-immune-teal">
                        +{mod.xpReward} XP
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-900">{mod.title}</h3>
                    <p className="text-xs text-slate-600">{mod.subtitle}</p>
                  </div>

                  {isDone ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-1 text-[11px] font-bold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Tamamlandı
                    </span>
                  ) : lockInfo.unlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 text-shield-blue px-2.5 py-1 text-[11px] font-bold shrink-0">
                      <Unlock className="w-3.5 h-3.5" />
                      Açık
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 text-slate-700 px-2.5 py-1 text-[11px] font-semibold shrink-0">
                      <Lock className="w-3.5 h-3.5" />
                      Kilitli
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-immune-teal shrink-0" />
                    {mod.skillTarget}
                  </span>
                  {lockInfo.unlocked ? (
                    <Link
                      to={mod.route}
                      className="inline-flex items-center gap-1 rounded-xl bg-lab-navy text-white px-3 py-1.5 min-h-[36px] text-xs font-bold hover:bg-shield-blue transition shrink-0"
                    >
                      {isDone ? 'Tekrar Bak' : 'Başla'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <span className="text-[11px] font-medium text-slate-500 text-right">
                      {lockInfo.reason}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
