import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Gamepad2,
  KeyRound,
  Lock,
  Shield,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { login, loginJury, sessionNotice, clearSessionNotice } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const modeParam = searchParams.get('mode');

  const optionalGameMedia =
    typeof __OPTIONAL_GAME_MEDIA__ !== 'undefined' ? __OPTIONAL_GAME_MEDIA__ : {};
  const gateSceneSrc =
    optionalGameMedia?.loginPortal || '/media/showcase/showcase-savunma-gelisimi.jpg';
  const [sceneImgFailed, setSceneImgFailed] = useState(false);

  const [loginCode, setLoginCode] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [studentError, setStudentError] = useState('');
  const [studentBusy, setStudentBusy] = useState(false);

  const [showJuryForm, setShowJuryForm] = useState(() => modeParam === 'juri');
  const [juryUsername, setJuryUsername] = useState('');
  const [juryPassword, setJuryPassword] = useState('');
  const [juryError, setJuryError] = useState('');
  const [juryBusy, setJuryBusy] = useState(false);

  useEffect(() => {
    if (modeParam === 'juri') {
      setShowJuryForm(true);
    }
  }, [modeParam]);

  const handleOpenJuryPanel = () => {
    setShowJuryForm(true);
    setJuryError('');
    if (modeParam !== 'juri') {
      setSearchParams({ mode: 'juri' }, { replace: true });
    }
  };

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    setStudentError('');
    clearSessionNotice();
    setStudentBusy(true);
    try {
      const student = await login({
        detectiveCode: loginCode.trim(),
        pin: loginPin.trim(),
      });
      if (student?.character_created !== true) {
        navigate('/karakter-olustur');
      } else {
        navigate('/panel');
      }
    } catch (err) {
      setStudentError(err.message || 'Öğrenci girişi yapılamadı. Kodunu ve 4 haneli şifreni kontrol et.');
    } finally {
      setStudentBusy(false);
    }
  };

  const handleJuryLogin = async (e) => {
    e.preventDefault();
    setJuryError('');
    clearSessionNotice();
    setJuryBusy(true);
    try {
      await loginJury({
        username: juryUsername.trim(),
        password: juryPassword,
      });
      navigate('/panel');
    } catch (err) {
      setJuryError(err.message || 'Jüri Paneli girişi başarısız. Kullanıcı adı ve şifreyi kontrol edin.');
    } finally {
      setJuryBusy(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-slate-950 via-lab-navy to-slate-900 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {sessionNotice && (
          <div className="rounded-2xl bg-sky-950/80 border border-sky-400/40 px-4 py-3 text-sm text-sky-100 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-teal-300 shrink-0" />
            <span>{sessionNotice}</span>
          </div>
        )}

        {/* Oyun Lobisi / Görev Kapısı Üst Sahnesi */}
        <section className="relative rounded-3xl overflow-hidden border border-teal-400/30 bg-slate-950 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-4 relative z-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/20 border border-teal-400/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-200">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  Dijital Ehliyet 101 • Görev Giriş Kapısı
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 px-3 py-1 text-xs font-bold text-amber-200">
                  <Lock className="w-3.5 h-3.5" />
                  Kapalı Beta
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
                Çifte Kalkan Laboratuvarına Giriş Yap
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Sana verilen anonim öğrenci kodun ve 4 haneli şifrenle görev kapısından geç; ilk girişte kendi
                dedektif karakterini oluştur ve 5 duraklı Bilişsel Bağışıklık yolculuğuna başla.
              </p>

              <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-slate-200">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-300" />
                  %100 Anonim Kimlik
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  İlk Girişte Karakter Oluşturma
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5">
                  <Shield className="w-4 h-4 text-sky-300" />
                  5 Savunma Ekipmanı
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-52 sm:h-64 lg:h-full min-h-[220px] bg-slate-900 border-t lg:border-t-0 lg:border-l border-white/10">
              {!sceneImgFailed && gateSceneSrc ? (
                <img
                  src={gateSceneSrc}
                  alt="Dijital Ehliyet 101 Oyun Giriş Kapısı Sahnesi"
                  onError={() => setSceneImgFailed(true)}
                  className="w-full h-full object-cover opacity-85"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-teal-950">
                  <ShieldCheck className="w-20 h-20 text-teal-300/80" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent lg:bg-gradient-to-r lg:from-slate-950 lg:via-slate-950/20 lg:to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-slate-950/85 backdrop-blur border border-teal-400/30 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-200">
                <span className="font-mono font-bold text-teal-300">PORTAL DURUMU: ÇEVRİMİÇİ</span>
                <span className="font-mono text-[11px] text-amber-300">ogrenci1 – ogrenci45</span>
              </div>
            </div>
          </div>
        </section>

        {/* Ana Konsol + Kapalı Beta & Jüri Paneli */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sol / Ana Konsol: Öğrenci Girişi */}
          <section className="lg:col-span-7 rounded-3xl bg-white border-2 border-teal-400/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-immune-teal">
                  <UserCheck className="w-4 h-4" />
                  Görev Konsolu • Aktif Öğrenci Hesapları
                </span>
                <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                  Öğrenci Girişi
                </h2>
              </div>
              <span className="rounded-xl bg-slate-900 text-teal-300 font-mono text-xs font-bold px-3 py-1.5">
                ogrenci1 – ogrenci45
              </span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Gerçek adın veya e-postan asla sorulmaz. Araştırmacının senin için tanımladığı öğrenci kodunu
              (örneğin <code className="font-mono font-bold text-slate-900">ogrenci1</code>) ve 4 haneli şifreni
              girerek oyuna başla.
            </p>

            {studentError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{studentError}</span>
              </div>
            )}

            <form onSubmit={handleStudentLogin} className="space-y-5">
              <div>
                <label htmlFor="login-code" className="block text-sm font-bold text-slate-800 mb-1.5">
                  Öğrenci Kodun
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-code"
                    type="text"
                    autoComplete="username"
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                    placeholder="Örn. ogrenci1"
                    className="w-full min-h-[48px] rounded-xl border-2 border-slate-200 pl-10 pr-4 py-2.5 font-mono text-sm font-semibold text-slate-900 focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-pin" className="block text-sm font-bold text-slate-800 mb-1.5">
                  4 Haneli Şifren (PIN)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-pin"
                    type="password"
                    inputMode="numeric"
                    autoComplete="current-password"
                    maxLength={4}
                    value={loginPin}
                    onChange={(e) => setLoginPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="••••"
                    className="w-full min-h-[48px] rounded-xl border-2 border-slate-200 pl-10 pr-4 py-2.5 font-mono text-base tracking-[0.35em] text-slate-900 focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none transition"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={studentBusy}
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-shield-blue to-immune-teal text-white py-3.5 px-6 text-sm sm:text-base font-extrabold hover:brightness-110 transition shadow-lg disabled:opacity-60"
              >
                <Gamepad2 className="w-5 h-5" />
                {studentBusy ? 'Görev Kapısı Açılıyor...' : 'Öğrenci Girişi Yap ve Oyuna Başla'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <span>İlk kez giriş yaptığında cinsiyet seçmeli karakter oluşturma ekranına yönlendirilirsin.</span>
              <Link
                to="/etik"
                className="inline-flex items-center min-h-[36px] font-bold text-shield-blue underline underline-offset-2"
              >
                Etik & KVKK İlkeleri
              </Link>
            </div>
          </section>

          {/* Sağ Kolon: Kapalı Beta Bilgilendirme + Şifreli Jüri Paneli */}
          <div className="lg:col-span-5 space-y-6">
            {/* Kapalı Beta Kartı */}
            <section className="rounded-3xl bg-slate-900 border border-amber-400/40 p-6 text-white shadow-xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 px-3 py-1 text-xs font-bold">
                <Lock className="w-3.5 h-3.5" />
                Kapalı Beta Üyelik Durumu
              </div>
              <h2 className="font-display font-extrabold text-xl text-white">
                Kapalı Beta Süreci Aktif
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                Üye alımları ölçme değerlendirme işleminden sonra açılacaktır.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Bu süreçte bireysel yeni kayıtlar kapalıdır. Yalnızca çalışma kapsamında tanımlanan{' '}
                <code className="font-mono text-teal-300">ogrenci1</code>–
                <code className="font-mono text-teal-300">ogrenci45</code> hesapları ve şifreli TÜBİTAK Jüri
                Paneli erişime açıktır.
              </p>
            </section>

            {/* Şifreli TÜBİTAK Jüri Paneli */}
            <section className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-200/80 text-amber-950 px-3 py-1 text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    TÜBİTAK 2204-B Değerlendirme
                  </div>
                  <h2 className="mt-2.5 font-display font-extrabold text-xl text-slate-900">
                    Jüri Paneli
                  </h2>
                </div>
                <ShieldCheck className="w-8 h-8 text-amber-700 shrink-0" />
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Değerlendirme kurulu üyeleri, kendilerine iletilen kullanıcı adı ve şifre ile salt-okunur Jüri
                oturumu açarak tüm eğitim modüllerini ve gelişim ekranlarını inceleyebilir.
              </p>

              {!showJuryForm ? (
                <button
                  type="button"
                  onClick={handleOpenJuryPanel}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 text-slate-950 py-3 px-5 text-sm font-extrabold hover:bg-amber-400 transition shadow-sm"
                >
                  <Award className="w-4 h-4" />
                  Jüri Paneli
                </button>
              ) : (
                <form onSubmit={handleJuryLogin} className="space-y-3.5 pt-2 border-t border-amber-200">
                  {juryError && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{juryError}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="jury-username" className="block text-xs font-bold text-slate-800 mb-1">
                      Jüri Kullanıcı Adı
                    </label>
                    <input
                      id="jury-username"
                      type="text"
                      autoComplete="username"
                      value={juryUsername}
                      onChange={(e) => setJuryUsername(e.target.value)}
                      placeholder="Kullanıcı adı"
                      className="w-full min-h-[44px] rounded-xl border border-amber-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-amber-600 focus:ring-2 focus:ring-amber-200 outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="jury-password" className="block text-xs font-bold text-slate-800 mb-1">
                      Jüri Şifresi
                    </label>
                    <input
                      id="jury-password"
                      type="password"
                      autoComplete="current-password"
                      value={juryPassword}
                      onChange={(e) => setJuryPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full min-h-[44px] rounded-xl border border-amber-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 focus:border-amber-600 focus:ring-2 focus:ring-amber-200 outline-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={juryBusy}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-amber-300 py-3 px-4 text-sm font-bold hover:bg-slate-800 transition disabled:opacity-60"
                  >
                    <Award className="w-4 h-4" />
                    {juryBusy ? 'Doğrulanıyor...' : 'Jüri Paneline Giriş Yap'}
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
