import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Shield,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  DEFENSE_GEAR_CATALOG,
  STARTER_CHARACTERS,
  getCharacterDefenseLevel,
  getCharacterStageImage,
  normalizeAvatarGender,
} from '../data/character-gear-data';
import {
  CharacterPortraitSvg,
  DefenseGearIcon,
} from '../components/common/student-character-card';

function RadioCardThumb({ starter }) {
  const [failed, setFailed] = useState(false);

  if (failed || !starter?.starterImage) {
    return <CharacterPortraitSvg gender={starter?.id} completedModules={[]} className="w-full h-full" />;
  }

  return (
    <img
      src={starter.starterImage}
      alt={starter.label}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top"
    />
  );
}

function StagePortraitPreview({ gender, completedModules }) {
  const normalized = normalizeAvatarGender(gender);
  const src = getCharacterStageImage(normalized, completedModules);
  const starter = STARTER_CHARACTERS[normalized] || STARTER_CHARACTERS.kiz;
  const [failedSrc, setFailedSrc] = useState('');

  useEffect(() => {
    setFailedSrc('');
  }, [src]);

  const showSvg = !src || failedSrc === src;

  return (
    <div className="relative aspect-[3/4] w-full max-w-[300px] mx-auto rounded-2xl overflow-hidden border-2 border-teal-400/50 bg-slate-950 shadow-2xl">
      {showSvg ? (
        <CharacterPortraitSvg
          gender={normalized}
          completedModules={completedModules}
          className="w-full h-full"
        />
      ) : (
        <img
          src={src}
          alt={`${starter.label} — ${starter.subtitle}`}
          onError={() => setFailedSrc(src)}
          className="w-full h-full object-cover object-top"
        />
      )}

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <span className="rounded-lg bg-slate-950/85 border border-teal-400/40 px-2.5 py-1 font-mono text-[11px] font-bold text-teal-300">
          Seviye {getCharacterDefenseLevel(completedModules)} / 5
        </span>
        <span className="rounded-lg bg-slate-950/85 border border-white/15 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-300">
          Başlangıç Kostümü
        </span>
      </div>

      <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-slate-950/90 border border-white/15 px-3.5 py-2.5 text-white pointer-events-none">
        <div className="font-display font-bold text-sm">{starter.label}</div>
        <div className="text-[11px] text-teal-300 font-medium">{starter.subtitle}</div>
      </div>
    </div>
  );
}

export default function CharacterCreatePage() {
  const { user, rankInfo, completeCharacterCreation } = useAuth();
  const navigate = useNavigate();

  const optionalGameMedia =
    typeof __OPTIONAL_GAME_MEDIA__ !== 'undefined' ? __OPTIONAL_GAME_MEDIA__ : {};
  const optionalStageBg = optionalGameMedia?.characterCreate || null;
  const [stageBgFailed, setStageBgFailed] = useState(false);

  const [selectedGender, setSelectedGender] = useState(() =>
    normalizeAvatarGender(user?.avatar_gender)
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.avatar_gender) {
      setSelectedGender(normalizeAvatarGender(user.avatar_gender));
    }
  }, [user?.avatar_gender]);

  const completedModules = Array.isArray(user?.completed_modules) ? user.completed_modules : [];
  const activeStarter = STARTER_CHARACTERS[selectedGender] || STARTER_CHARACTERS.kiz;
  const alreadyCreated = user?.character_created === true;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await completeCharacterCreation(selectedGender);
      navigate('/profil', { replace: true });
    } catch (err) {
      setError(err?.message || 'Karakter seçimi kaydedilirken bir sorun oluştu.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-8rem)] bg-gradient-to-b from-slate-950 via-lab-navy to-slate-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Arka Plan Laboratuvar Sahnesi (opsiyonel dosya yoksa 404 atılmaz, CSS grid + SVG parıltı kullanılır) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {optionalStageBg && !stageBgFailed && (
          <img
            src={optionalStageBg}
            alt=""
            aria-hidden="true"
            onError={() => setStageBgFailed(true)}
            className="w-full h-full object-cover opacity-20"
          />
        )}
        <div className="absolute inset-0 game-lobby-grid opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-lab-navy/85 to-slate-950" />
      </div>

      <div className="relative max-w-6xl mx-auto space-y-6">
        {/* Üst HUD Başlık Şeridi */}
        <section className="rounded-3xl game-hud-panel border border-teal-400/30 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 border border-teal-400/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-200">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  İlk Giriş • Karakter Oluşturma İstasyonu
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 font-mono text-xs font-bold text-amber-300">
                  <UserCheck className="w-3.5 h-3.5" />
                  {user?.detective_code || 'DEDEKTİF'}
                </span>
                {rankInfo?.currentRank?.title && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/20 border border-sky-400/30 px-3 py-1 text-xs font-semibold text-sky-200">
                    {rankInfo.currentRank.title}
                  </span>
                )}
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
                Dedektif Karakterini Oluştur
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Laboratuvar yolculuğuna başlamadan önce başlangıç karakterini seç. Her iki dedektif de kırmızı okul
                forması ve lacivert pantolon ile başlar; modülleri tamamladıkça yeni savunma ekipmanları kazanırsın.
              </p>
            </div>

            {alreadyCreated && (
              <Link
                to="/profil"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 min-h-[44px] text-xs font-bold text-slate-100 hover:bg-white/20 transition shrink-0"
              >
                Profilime Geri Dön
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </section>

        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-950/90 border border-rose-400/50 px-4 py-3 text-sm text-rose-100 flex items-center gap-2.5"
          >
            <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sol Sahne: Canlı Karakter Podyumu */}
          <section className="lg:col-span-5 rounded-3xl game-hud-panel border border-slate-700/80 p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                Canlı Karakter Önizlemesi
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                Sadece Savunma
              </span>
            </div>

            <StagePortraitPreview gender={selectedGender} completedModules={completedModules} />

            <div className="rounded-2xl bg-slate-900/90 border border-slate-700 p-4 space-y-2 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-400">Seçili Profil</span>
                <span className="font-bold text-white">{activeStarter.label}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-400">Başlangıç Kıyafeti</span>
                <span className="font-semibold text-rose-300">Kırmızı Forma • Lacivert Pantolon</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-400">Anonim Kod</span>
                <span className="font-mono font-bold text-teal-300">{user?.detective_code}</span>
              </div>
            </div>
          </section>

          {/* Sağ Panel: Cinsiyet Seçimi + Savunma Ekipmanı Önizleme + Onay */}
          <section className="lg:col-span-7 rounded-3xl bg-white text-slate-900 border-2 border-teal-400/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <fieldset className="space-y-4">
              <legend className="font-display font-extrabold text-xl sm:text-2xl text-slate-900">
                1. Başlangıç Karakterini Seç
              </legend>
              <p className="text-xs sm:text-sm text-slate-600">
                Kız Dedektif veya Erkek Dedektif seçeneğinden birini seç. Dilersen daha sonra profilinden de
                güncelleyebilirsin.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.values(STARTER_CHARACTERS).map((starter) => {
                  const isSelected = selectedGender === starter.id;
                  return (
                    <label
                      key={starter.id}
                      className={`game-choice-card relative rounded-2xl p-4 cursor-pointer flex items-center gap-4 min-h-[116px] ${
                        isSelected
                          ? starter.id === 'kiz'
                            ? 'bg-rose-50/90'
                            : 'bg-blue-50/90'
                          : 'bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <input
                        type="radio"
                        name="character-gender"
                        value={starter.id}
                        checked={isSelected}
                        onChange={() => setSelectedGender(starter.id)}
                        className="sr-only"
                      />
                      <div className="w-20 aspect-[3/4] rounded-xl overflow-hidden bg-slate-900 border border-slate-300 shrink-0">
                        <RadioCardThumb starter={starter} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-extrabold text-base text-slate-900">
                            {starter.label}
                          </span>
                          {isSelected && (
                            <CheckCircle2 className="w-5 h-5 text-immune-teal shrink-0" />
                          )}
                        </div>
                        <span className="block text-xs text-slate-600 leading-snug">
                          {starter.subtitle}
                        </span>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isSelected
                              ? 'bg-lab-navy text-amber-300'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isSelected ? 'Seçili Karakter' : 'Seçmek için tıkla'}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Başlangıç Savunma Ekipmanı Koleksiyonu Önizlemesi */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-bold text-base text-slate-900 inline-flex items-center gap-2">
                  <Shield className="w-4 h-4 text-immune-teal" />
                  2. Kazanacağın 5 Başlangıç Savunma Ekipmanı Rotası
                </h2>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  Modül 1 → Modül 5
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DEFENSE_GEAR_CATALOG.map((gear) => (
                  <div
                    key={gear.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 flex items-center gap-3"
                  >
                    <DefenseGearIcon gear={gear} unlocked={false} sizeClass="w-10 h-10 shrink-0" />
                    <div className="min-w-0">
                      <span className="font-display font-bold text-xs text-slate-900 block truncate">
                        {gear.title}
                      </span>
                      <span className="text-[11px] text-slate-600 block truncate">
                        {gear.unlockHint}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-glare-amber shrink-0" />
                <span>Seçimin kaydedildikten sonra profil ekranın açılacaktır.</span>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-shield-blue to-immune-teal text-white px-7 py-3.5 text-sm sm:text-base font-extrabold hover:brightness-110 transition shadow-lg disabled:opacity-60"
              >
                {busy ? 'Karakter Kaydediliyor...' : 'Karakterimi Onayla ve Profilime Geç'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
}
