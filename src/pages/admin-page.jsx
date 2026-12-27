import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Car,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  KeyRound,
  Lock,
  LogOut,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Upload,
  Users,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  exportAllLocalDataJson,
  fetchPortalSettingsFromCloud,
  getAdminStudentRoster,
  getAllStudents,
  getAssessmentResults,
  getDrivingEthicsLogs,
  getModule5Results,
  getModuleInteractions,
  getPhase7Assessments,
  getPortalSettings,
  importAllLocalDataJson,
  updateAdminStudentManualName,
  updatePortalSettings,
} from '../services/dataAdapter';
import { readAdminSessionCredentials } from '../services/credentialAuth';
import {
  exportDeprivationScratchCsv,
  exportDrivingEthicsCsv,
  exportInteractionsCsv,
  exportLikertCsv,
  exportModul5ExamCsv,
  exportPixelMemoryCsv,
  exportPrePostCsv,
  exportPrePostSpssCsv,
} from '../services/csvExporter';
import { useAuth } from '../context/AuthContext';

const LOCK_LABELS = [
  { key: 'modul-1', label: 'Modül 1 (Büyüteç)' },
  { key: 'modul-2', label: 'Modül 2 (Üçlü Perde)' },
  { key: 'modul-3', label: 'Modül 3 (3S Simülatör)' },
  { key: 'modul-4', label: 'Modül 4 (Kazı-Kazan)' },
  { key: 'modul-5', label: 'Modül 5 (Dijital Direksiyon)' },
  { key: 'son-test', label: 'Son Test Penceresi' },
];

function extractStudentNumber(code) {
  const match = String(code || '').match(/(\d+)/);
  return match ? Number(match[1]) : 9999;
}

function AdminLoginScreen({ onLogin, currentRole }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await onLogin({ username: username.trim(), password });
    } catch (err) {
      setError(err.message || 'Yönetici kimlik bilgileri doğrulanamadı.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-10rem)] bg-gradient-to-b from-slate-950 via-lab-navy to-slate-900 px-4 py-14 flex items-center justify-center">
      <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-lab-navy text-teal-300 flex items-center justify-center mx-auto shadow-md">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <span className="inline-block rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            Gizli Araştırmacı Terminali
          </span>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            Yönetici Paneli Girişi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            45 standart öğrenci şifreleri, manuel isimlendirme, modül kilitleri ve SPSS dışa aktarımı için
            yönetici kimlik bilgilerinizi girin.
          </p>
        </div>

        {currentRole && currentRole !== 'guest' && currentRole !== 'admin' && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950">
            Şu anda başka bir oturum aktif. Yönetici girişi yaptığınızda yönetici oturumuna geçiş yapılır.
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs sm:text-sm text-rose-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-username" className="block text-xs font-bold text-slate-800 mb-1.5">
              Yönetici Kullanıcı Adı
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Kullanıcı adı"
              className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-bold text-slate-800 mb-1.5">
              Yönetici Şifresi
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-lab-navy text-white py-3 text-sm font-bold hover:bg-shield-blue transition disabled:opacity-60"
          >
            <Lock className="w-4 h-4" />
            {busy ? 'Doğrulanıyor...' : 'Yönetici Paneline Giriş Yap'}
          </button>
        </form>
      </div>
    </div>
  );
}

function AdminContent({ adminCreds, role, logout, refreshPortalSettings }) {
  const isJuryDemo = role === 'jury_demo';

  const [students, setStudents] = useState([]);
  const [roster, setRoster] = useState([]);
  const [draftNames, setDraftNames] = useState({});
  const [rosterFilter, setRosterFilter] = useState('');
  const [rosterStatusFilter, setRosterStatusFilter] = useState('all'); // all | named | unnamed | character_ready
  const [rosterLoading, setRosterLoading] = useState(true);
  const [savingCode, setSavingCode] = useState('');
  const [bulkSaving, setBulkSaving] = useState(false);
  const [savedCodeMap, setSavedCodeMap] = useState({});

  const [assessments, setAssessments] = useState([]);
  const [phase7Assessments, setPhase7Assessments] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [drivingLogs, setDrivingLogs] = useState([]);
  const [m5Results, setM5Results] = useState([]);
  const [settings, setSettings] = useState(() => getPortalSettings({ role }));
  const [includeDemoInCsv, setIncludeDemoInCsv] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorBanner, setErrorBanner] = useState('');

  const loadAll = useCallback(async () => {
    const queryOpts = { role };
    setRosterLoading(true);
    setErrorBanner('');
    try {
      const [st, asm, p7Asm, inter, drv, m5Res, cloudSettings, rosterRows] = await Promise.all([
        getAllStudents(queryOpts),
        getAssessmentResults(null, queryOpts),
        getPhase7Assessments(null, queryOpts),
        getModuleInteractions(null, queryOpts),
        getDrivingEthicsLogs(null, queryOpts),
        getModule5Results(null, queryOpts),
        fetchPortalSettingsFromCloud(queryOpts),
        getAdminStudentRoster(adminCreds, queryOpts),
      ]);

      const sortedRoster = [...(Array.isArray(rosterRows) ? rosterRows : [])].sort(
        (a, b) => extractStudentNumber(a.student_code) - extractStudentNumber(b.student_code)
      );
      const initialDrafts = {};
      sortedRoster.forEach((row) => {
        initialDrafts[row.student_code] = row.manual_name || '';
      });

      setStudents(st);
      setAssessments(asm);
      setPhase7Assessments(p7Asm);
      setInteractions(inter);
      setDrivingLogs(drv);
      setM5Results(m5Res);
      setSettings(cloudSettings || getPortalSettings(queryOpts));
      setRoster(sortedRoster);
      setDraftNames(initialDrafts);
    } catch (err) {
      setErrorBanner(err.message || 'Yönetici verileri yüklenirken bir hata oluştu.');
    } finally {
      setRosterLoading(false);
    }
  }, [adminCreds, role]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const rosterStats = useMemo(() => {
    const total = roster.length;
    const namedCount = roster.filter((r) => String(r.manual_name || '').trim().length > 0).length;
    const characterReadyCount = roster.filter((r) => Boolean(r.character_created)).length;
    return { total, namedCount, characterReadyCount };
  }, [roster]);

  const dirtyStudentCodes = useMemo(() => {
    return roster
      .filter((row) => (draftNames[row.student_code] ?? '') !== (row.manual_name || ''))
      .map((row) => row.student_code);
  }, [roster, draftNames]);

  const filteredRoster = useMemo(() => {
    const q = rosterFilter.trim().toLocaleLowerCase('tr-TR');
    return roster.filter((row) => {
      const hasName = String(row.manual_name || '').trim().length > 0;
      if (rosterStatusFilter === 'named' && !hasName) return false;
      if (rosterStatusFilter === 'unnamed' && hasName) return false;
      if (rosterStatusFilter === 'character_ready' && !row.character_created) return false;

      if (!q) return true;
      const code = String(row.student_code || '').toLocaleLowerCase('tr-TR');
      const mName = String(draftNames[row.student_code] ?? row.manual_name ?? '').toLocaleLowerCase('tr-TR');
      const pin = String(row.access_pin || '');
      return code.includes(q) || mName.includes(q) || pin.includes(q);
    });
  }, [roster, rosterFilter, rosterStatusFilter, draftNames]);

  const handleSaveManualName = async (studentCode) => {
    if (isJuryDemo) return;
    setSavingCode(studentCode);
    setErrorBanner('');
    try {
      const nextName = String(draftNames[studentCode] ?? '').trim();
      const updated = await updateAdminStudentManualName(
        {
          username: adminCreds.username,
          password: adminCreds.password,
          studentCode,
          manualName: nextName,
        },
        { role }
      );
      setRoster((prev) =>
        prev.map((row) =>
          row.student_code === studentCode
            ? { ...row, ...(updated || {}), manual_name: updated?.manual_name ?? nextName }
            : row
        )
      );
      setDraftNames((prev) => ({
        ...prev,
        [studentCode]: updated?.manual_name ?? nextName,
      }));
      setSavedCodeMap((prev) => ({ ...prev, [studentCode]: true }));
      setNotice(`${studentCode} için manuel isim kaydı güncellendi.`);
    } catch (err) {
      setErrorBanner(err.message || `${studentCode} manuel ismi kaydedilemedi.`);
    } finally {
      setSavingCode('');
    }
  };

  const handleBulkSaveNames = async () => {
    if (isJuryDemo || dirtyStudentCodes.length === 0) return;
    setBulkSaving(true);
    setErrorBanner('');
    let savedCount = 0;
    try {
      for (const code of dirtyStudentCodes) {
        const nextName = String(draftNames[code] ?? '').trim();
        const updated = await updateAdminStudentManualName(
          {
            username: adminCreds.username,
            password: adminCreds.password,
            studentCode: code,
            manualName: nextName,
          },
          { role }
        );
        setRoster((prev) =>
          prev.map((row) =>
            row.student_code === code
              ? { ...row, ...(updated || {}), manual_name: updated?.manual_name ?? nextName }
              : row
          )
        );
        setDraftNames((prev) => ({ ...prev, [code]: updated?.manual_name ?? nextName }));
        setSavedCodeMap((prev) => ({ ...prev, [code]: true }));
        savedCount += 1;
      }
      setNotice(`${savedCount} öğrenci için manuel isim değişikliği kalıcı olarak kaydedildi.`);
    } catch (err) {
      setErrorBanner(err.message || 'Toplu kayıt sırasında hata oluştu.');
    } finally {
      setBulkSaving(false);
    }
  };

  const deneyStudents = useMemo(() => students.filter((s) => s.group_type === 'deney'), [students]);
  const kontrolStudents = useMemo(() => students.filter((s) => s.group_type === 'kontrol'), [students]);

  const drivingMetrics = useMemo(() => {
    if (drivingLogs.length === 0) {
      return {
        avgCapturePct: 0,
        avgFalseAlarmPct: 0,
        avgEthicsScore: 0,
        avgFilterUsage: 0,
        passRatePct: 0,
      };
    }

    const totalLogs = drivingLogs.length;
    const captureSum = drivingLogs.reduce((sum, l) => {
      const denom = Number(l.feed_total_manipulative ?? 8);
      return sum + (denom > 0 ? (Number(l.feed_true_positive || 0) / denom) * 100 : 0);
    }, 0);
    const falseAlarmSum = drivingLogs.reduce((sum, l) => {
      const denom = Number(l.feed_total_real ?? 2);
      return sum + (denom > 0 ? (Number(l.feed_false_positive || 0) / denom) * 100 : 0);
    }, 0);
    const ethicsSum = drivingLogs.reduce((sum, l) => sum + Number(l.ethics_decision_score || 0), 0);
    const filterSum = drivingLogs.reduce((sum, l) => sum + Number(l.value_filter_usage || 0), 0);
    const passCount = drivingLogs.filter((l) => Boolean(l.passed)).length;

    return {
      avgCapturePct: Math.round(captureSum / totalLogs),
      avgFalseAlarmPct: Math.round(falseAlarmSum / totalLogs),
      avgEthicsScore: Math.round(ethicsSum / totalLogs),
      avgFilterUsage: Number((filterSum / totalLogs).toFixed(1)),
      passRatePct: Math.round((passCount / totalLogs) * 100),
    };
  }, [drivingLogs]);

  const drivingChartData = useMemo(() => {
    return drivingLogs.map((log) => {
      const totalManip = Number(log.feed_total_manipulative ?? 8);
      const totalReal = Number(log.feed_total_real ?? 2);
      return {
        code: log.detective_code,
        DogruTespitYuzde: totalManip > 0 ? Math.round((Number(log.feed_true_positive || 0) / totalManip) * 100) : 0,
        YanlisAlarmYuzde: totalReal > 0 ? Math.round((Number(log.feed_false_positive || 0) / totalReal) * 100) : 0,
        EtikPuan: Number(log.ethics_decision_score || 0),
      };
    });
  }, [drivingLogs]);

  const module23Summary = useMemo(() => {
    const m2Logs = interactions.filter(
      (i) => i.module_id === 'modul-2' && (i.interaction_type === 'modul2_curtain_scenario' || String(i.item_id || '').startsWith('m2_s'))
    );
    const byStudentFm = new Map();
    let initialPolSum = 0;
    let shiftSum = 0;
    m2Logs.forEach((log) => {
      const p = log.payload || {};
      const code = log.detective_code;
      byStudentFm.set(code, (byStudentFm.get(code) || 0) + Number(p.false_memory_errors ?? 0));
      initialPolSum += Number(p.initial_polarized_count ?? 0);
      shiftSum += Number(p.polarized_bias_shift ?? 0);
    });
    const avgFalseMemory =
      byStudentFm.size > 0
        ? Number((Array.from(byStudentFm.values()).reduce((a, b) => a + b, 0) / byStudentFm.size).toFixed(1))
        : 0;
    const polarizedDropPct = initialPolSum > 0 ? Math.round((shiftSum / initialPolSum) * 100) : 0;

    const m3Logs = interactions.filter(
      (i) => i.module_id === 'modul-3' && (i.interaction_type === 'modul3_reel_completed' || String(i.item_id || '').startsWith('m3_v'))
    );
    const avgFreezeMs =
      m3Logs.length > 0
        ? Math.round(m3Logs.reduce((s, l) => s + Number(l.payload?.freeze_time_ms ?? 0), 0) / m3Logs.length)
        : 0;
    const fallacyAccuracyPct =
      m3Logs.length > 0
        ? Math.round((m3Logs.filter((l) => Boolean(l.payload?.fallacy_type_correct)).length / m3Logs.length) * 100)
        : 0;

    const m4Logs = interactions.filter(
      (i) =>
        i.module_id === 'modul-4' &&
        (i.interaction_type === 'modul4_scratch_scene' ||
          i.interaction_type === 'scratch_reality_completed' ||
          String(i.item_id || '').startsWith('m4_k'))
    );
    const avgDeprivationDrop =
      m4Logs.length > 0
        ? Number(
            (
              m4Logs.reduce((s, l) => s + Number(l.payload?.deprivation_drop ?? l.payload?.envy_delta ?? 0), 0) /
              m4Logs.length
            ).toFixed(2)
          )
        : 0;
    const m4WithTricks = m4Logs.filter((l) => l.payload?.tricks_correct_count !== undefined);
    const tricksAccuracyPct =
      m4WithTricks.length > 0
        ? Math.round(
            (m4WithTricks.reduce((s, l) => s + Number(l.payload?.tricks_correct_count ?? 0), 0) /
              (m4WithTricks.length * 2)) *
              100
          )
        : 0;

    return {
      m2Count: m2Logs.length,
      avgFalseMemory,
      polarizedDropPct,
      m3Count: m3Logs.length,
      avgFreezeMs,
      fallacyAccuracyPct,
      m4Count: m4Logs.length,
      avgDeprivationDrop,
      tricksAccuracyPct,
    };
  }, [interactions]);

  const phase7Comparison = useMemo(() => {
    const calcGroup = (group) => {
      const pre = phase7Assessments.filter((a) => a.group_name === group && a.assessment_type === 'pre');
      const post = phase7Assessments.filter((a) => a.group_name === group && a.assessment_type === 'post');
      const avgField = (arr, field) =>
        arr.length > 0 ? Number((arr.reduce((s, r) => s + Number(r[field] ?? 0), 0) / arr.length).toFixed(2)) : null;

      return {
        preCount: pre.length,
        postCount: post.length,
        cogPre: avgField(pre, 'total_cognitive_score'),
        cogPost: avgField(post, 'total_cognitive_score'),
        depPre: avgField(pre, 'deprivation_total'),
        depPost: avgField(post, 'deprivation_total'),
      };
    };
    return {
      deney: calcGroup('deney'),
      kontrol: calcGroup('kontrol'),
    };
  }, [phase7Assessments]);

  const m5ExamSummary = useMemo(() => {
    if (m5Results.length === 0) {
      return { count: 0, passRatePct: 0, avgFinalScore: 0, avgImpulseTraps: 0, avgFreezeMs: 0 };
    }
    const passCount = m5Results.filter((r) => Boolean(r.passed)).length;
    const avgScore = Number(
      (m5Results.reduce((s, r) => s + Number(r.final_score || 0), 0) / m5Results.length).toFixed(1)
    );
    const avgTraps = Number(
      (m5Results.reduce((s, r) => s + Number(r.impulse_trap_clicks || 0), 0) / m5Results.length).toFixed(2)
    );
    const withFreeze = m5Results.filter((r) => Number(r.avg_video_freeze_ms || 0) > 0);
    const avgFreeze =
      withFreeze.length > 0
        ? Math.round(withFreeze.reduce((s, r) => s + Number(r.avg_video_freeze_ms || 0), 0) / withFreeze.length)
        : 0;

    return {
      count: m5Results.length,
      passRatePct: Math.round((passCount / m5Results.length) * 100),
      avgFinalScore: avgScore,
      avgImpulseTraps: avgTraps,
      avgFreezeMs: avgFreeze,
    };
  }, [m5Results]);

  const groupChartData = useMemo(() => {
    const avgGroup = (groupType, testType) => {
      const codes = new Set(students.filter((s) => s.group_type === groupType).map((s) => s.detective_code));
      const matched = assessments.filter((a) => codes.has(a.detective_code) && a.test_type === testType);
      if (matched.length === 0) return 0;
      return Math.round(matched.reduce((sum, a) => sum + Number(a.total_score || 0), 0) / matched.length);
    };

    return [
      {
        grup: 'Deney Grubu',
        OnTest: avgGroup('deney', 'on_test'),
        SonTest: avgGroup('deney', 'son_test'),
      },
      {
        grup: 'Kontrol Grubu',
        OnTest: avgGroup('kontrol', 'on_test'),
        SonTest: avgGroup('kontrol', 'son_test'),
      },
    ];
  }, [students, assessments]);

  const handleSaveSettings = (nextPatch) => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; portal ayarları ve kilitler değiştirilemez.');
      return;
    }
    try {
      const updated = updatePortalSettings(nextPatch, { role });
      setSettings(updated);
      refreshPortalSettings();
      setNotice('Portal kilit ve davet kodu ayarları güncellendi.');
    } catch (err) {
      setNotice(err.message || 'Ayarlar güncellenemedi.');
    }
  };

  const handleRunCsvExport = (fn) => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; gerçek CSV dışa aktarımı engellenmiştir.');
      return;
    }
    try {
      fn();
    } catch (err) {
      setNotice(err.message || 'CSV dışa aktarma engellendi.');
    }
  };

  const handleExportJsonBackup = () => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; JSON yedek dışa aktarımı engellenmiştir.');
      return;
    }
    const data = exportAllLocalDataJson({ role });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dijital-ehliyet-101-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonBackup = (file) => {
    if (isJuryDemo) {
      setNotice('Jüri Demo modu salt-okunurdur; JSON yedek yükleme engellenmiştir.');
      return;
    }
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        importAllLocalDataJson(parsed, { role });
        refreshPortalSettings();
        await loadAll();
        setNotice('Yerel JSON yedeği başarıyla geri yüklendi.');
      } catch (err) {
        setNotice(err.message || 'JSON yedeği okunamadı.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Üst Başlık */}
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <BarChart3 className="w-4 h-4" />
            Gizli Araştırmacı & Yönetici Kontrol Merkezi
          </span>
          <h1 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl">
            45 Öğrenci Yönetimi, Bilimsel Analiz ve SPSS/CSV Merkezi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Kapalı Beta Aktif • Öğrenci şifreleri ve manuel isim eşleştirmeleri yalnızca bu gizli panelde görüntülenir;
            bilimsel CSV çıktıları ve öğrenci ekranları anonim kalır.
          </p>
        </div>

        <button
          type="button"
          onClick={() => logout('manual')}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-500/20 border border-rose-300/40 text-rose-100 px-4 py-2.5 min-h-[44px] text-xs font-bold hover:bg-rose-500/30 transition"
        >
          <LogOut className="w-4 h-4" />
          Yönetici Çıkışı
        </button>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {errorBanner && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorBanner}</span>
        </div>
      )}

      {/* Özet İstatistik Kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-shield-blue" /> Standart Öğrenciler
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-slate-900 block">
            {rosterStats.total} <span className="text-sm font-normal text-slate-400">/ 45 hesap</span>
          </span>
          <span className="text-xs text-slate-500">
            İsimli: {rosterStats.namedCount} • Karakter: {rosterStats.characterReadyCount}
          </span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-slate-600" /> Deney / Kontrol
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-slate-900 block">
            {deneyStudents.length} / {kontrolStudents.length}
          </span>
          <span className="text-xs text-slate-500">Veri setindeki aktif dedektif dağılımı</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Database className="w-4 h-4 text-immune-teal" /> Etkileşim Logu
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-immune-teal block">{interactions.length}</span>
          <span className="text-xs text-slate-500">Kaydedilen otopsi eylemi</span>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <Car className="w-4 h-4 text-glare-amber" /> Direksiyon Sınavı
          </span>
          <span className="mt-2 font-mono text-3xl font-extrabold text-glare-amber block">
            {drivingLogs.length} (%{drivingMetrics.passRatePct})
          </span>
          <span className="text-xs text-slate-500">Tamamlanan sınav ve geçme oranı</span>
        </div>
      </div>

      {/* 45 Standart Öğrenci (ogrenci1–ogrenci45) Şifre ve Manuel İsim Yönetimi */}
      <section className="rounded-3xl bg-white border-2 border-shield-blue/25 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <KeyRound className="w-4 h-4" />
              Kapalı Beta Öğrenci Listesi • ogrenci1–ogrenci45
            </span>
            <h2 className="mt-1 font-display font-extrabold text-xl sm:text-2xl text-slate-900">
              45 Standart Öğrenci Şifre ve Manuel İsim Yönetimi
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Her öğrencinin benzersiz 4 haneli şifresini görüntüleyebilir ve karşısına yalnızca yönetici
              ekranında görünecek manuel isim (ör. Ahmet, Mehmet) yazıp kalıcı olarak kaydedebilirsiniz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={loadAll}
              disabled={rosterLoading}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${rosterLoading ? 'animate-spin' : ''}`} />
              Listeyi Yenile
            </button>
            <button
              type="button"
              onClick={handleBulkSaveNames}
              disabled={bulkSaving || dirtyStudentCodes.length === 0}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-immune-teal text-white px-4 py-2 text-xs font-bold hover:bg-teal-700 transition disabled:opacity-40"
            >
              <Save className="w-4 h-4" />
              {bulkSaving
                ? 'Kaydediliyor...'
                : `Değişen İsimleri Kaydet (${dirtyStudentCodes.length})`}
            </button>
          </div>
        </div>

        {/* Arama ve Filtre Çubuğu */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="roster-search"
              type="text"
              value={rosterFilter}
              onChange={(e) => setRosterFilter(e.target.value)}
              placeholder="Kod (ogrenci12), PIN veya manuel isim ile ara..."
              className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-shield-blue outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: `Tümü (${roster.length})` },
              { id: 'named', label: `İsimli (${rosterStats.namedCount})` },
              { id: 'unnamed', label: `İsimsiz (${roster.length - rosterStats.namedCount})` },
              { id: 'character_ready', label: `Karakteri Hazır (${rosterStats.characterReadyCount})` },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setRosterStatusFilter(chip.id)}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  rosterStatusFilter === chip.id
                    ? 'bg-lab-navy text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {rosterLoading ? (
          <div className="py-10 text-center text-sm text-slate-500">
            45 standart öğrenci listesi yükleniyor...
          </div>
        ) : filteredRoster.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
            Arama kriterine uyan öğrenci kaydı bulunamadı.
          </div>
        ) : (
          <>
            {/* Mobil Kart Görünümü */}
            <div className="md:hidden space-y-3">
              {filteredRoster.map((row) => {
                const draft = draftNames[row.student_code] ?? '';
                const isDirty = draft !== (row.manual_name || '');
                const completedCount = Array.isArray(row.completed_modules) ? row.completed_modules.length : 0;

                return (
                  <div
                    key={row.student_code}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-extrabold text-shield-blue">
                        {row.student_code}
                      </span>
                      <span className="font-mono text-xs font-bold bg-slate-900 text-amber-300 px-2.5 py-1 rounded-lg">
                        PIN: {row.access_pin}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span
                        className={`rounded-full px-2.5 py-0.5 ${
                          row.character_created
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {row.character_created
                          ? row.avatar_gender === 'erkek'
                            ? 'Erkek Karakter'
                            : 'Kız Karakter'
                          : 'İlk Giriş Bekliyor'}
                      </span>
                      <span className="font-mono text-slate-700">{row.xp || 0} XP</span>
                      <span className="text-slate-500">Modül: {completedCount}/6</span>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        aria-label={`${row.student_code} manuel isim`}
                        maxLength={80}
                        value={draft}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftNames((prev) => ({ ...prev, [row.student_code]: val }));
                          setSavedCodeMap((prev) => ({ ...prev, [row.student_code]: false }));
                        }}
                        placeholder="Örn. Ahmet"
                        className="flex-1 min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-shield-blue outline-none"
                      />
                      <button
                        type="button"
                        disabled={savingCode === row.student_code}
                        onClick={() => handleSaveManualName(row.student_code)}
                        className={`min-h-[44px] inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold transition disabled:opacity-50 ${
                          isDirty
                            ? 'bg-shield-blue text-white hover:bg-blue-800'
                            : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                        }`}
                      >
                        <Save className="w-3.5 h-3.5" />
                        {savingCode === row.student_code ? '...' : 'Kaydet'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Masaüstü Tablo Görünümü */}
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                    <th className="py-3 px-4 font-bold">Öğrenci Kodu</th>
                    <th className="py-3 px-4 font-bold">4 Haneli Şifre</th>
                    <th className="py-3 px-4 font-bold">Karakter & Gelişim</th>
                    <th className="py-3 px-4 font-bold">Manuel İsim (Yalnızca Admin)</th>
                    <th className="py-3 px-4 font-bold text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredRoster.map((row) => {
                    const draft = draftNames[row.student_code] ?? '';
                    const isDirty = draft !== (row.manual_name || '');
                    const justSaved = Boolean(savedCodeMap[row.student_code]) && !isDirty;
                    const completedCount = Array.isArray(row.completed_modules)
                      ? row.completed_modules.length
                      : 0;

                    return (
                      <tr key={row.student_code} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-4 font-mono font-extrabold text-shield-blue whitespace-nowrap">
                          {row.student_code}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap">
                          <span className="inline-block font-mono font-bold text-xs bg-slate-900 text-amber-300 px-2.5 py-1 rounded-lg tracking-wider">
                            {row.access_pin}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-xs">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 font-bold ${
                                row.character_created
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {row.character_created
                                ? row.avatar_gender === 'erkek'
                                  ? 'Erkek'
                                  : 'Kız'
                                : 'Bekliyor'}
                            </span>
                            <span className="font-mono font-semibold text-slate-700">
                              {row.xp || 0} XP
                            </span>
                            <span className="text-slate-500">({completedCount} modül)</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-4 min-w-[240px]">
                          <input
                            type="text"
                            aria-label={`${row.student_code} manuel isim`}
                            maxLength={80}
                            value={draft}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDraftNames((prev) => ({ ...prev, [row.student_code]: val }));
                              setSavedCodeMap((prev) => ({ ...prev, [row.student_code]: false }));
                            }}
                            placeholder="Örn. Ahmet, Mehmet"
                            className="w-full min-h-[38px] rounded-xl border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-shield-blue focus:ring-2 focus:ring-blue-100 outline-none"
                          />
                        </td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            {justSaved && (
                              <span className="text-xs font-bold text-emerald-700">Kaydedildi</span>
                            )}
                            <button
                              type="button"
                              disabled={savingCode === row.student_code}
                              onClick={() => handleSaveManualName(row.student_code)}
                              className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
                                isDirty
                                  ? 'bg-shield-blue text-white hover:bg-blue-800 shadow-sm'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              <Save className="w-3.5 h-3.5" />
                              {savingCode === row.student_code ? 'Kaydediliyor' : 'Kaydet'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* Grafik + Davet Kodu ve Modül Kilit Yönetimi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow">
          <h2 className="font-display font-bold text-lg text-slate-900 mb-3">
            Deney vs. Kontrol Grubu Ön/Son Test Ortalamaları
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={groupChartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="grup" tick={{ fontSize: 12, fontWeight: 600 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="OnTest" name="Ön Test Ort." fill="#94a3b8" radius={[8, 8, 0, 0]} />
                <Bar dataKey="SonTest" name="Son Test Ort." fill="#1d4ed8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-5">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900">
            <KeyRound className="w-5 h-5 text-shield-blue" />
            Davet Kodları ve Modül Kilit Anahtarları
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Deney Grubu Davet Kodu</label>
              <input
                type="text"
                disabled={isJuryDemo}
                value={settings.inviteCodeDeney}
                onChange={(e) =>
                  handleSaveSettings({ inviteCodeDeney: e.target.value.toUpperCase() })
                }
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kontrol Grubu Davet Kodu</label>
              <input
                type="text"
                disabled={isJuryDemo}
                value={settings.inviteCodeKontrol}
                onChange={(e) =>
                  handleSaveSettings({ inviteCodeKontrol: e.target.value.toUpperCase() })
                }
                className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> Modül Erişim Anahtarları
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LOCK_LABELS.map((item) => {
                const isOpen =
                  item.key === 'son-test'
                    ? settings.moduleLocks?.[item.key] === true
                    : settings.moduleLocks?.[item.key] !== false;
                return (
                  <button
                    key={item.key}
                    type="button"
                    disabled={isJuryDemo}
                    onClick={() =>
                      handleSaveSettings({
                        moduleLocks: { [item.key]: !isOpen },
                      })
                    }
                    className={`min-h-[44px] flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition disabled:opacity-60 disabled:cursor-not-allowed ${
                      isOpen
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-rose-300 bg-rose-50 text-rose-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span>{isOpen ? 'AÇIK' : 'KİLİTLİ'}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={isJuryDemo}
              onClick={() =>
                handleSaveSettings({
                  unlockControlAfterPostTest: !settings.unlockControlAfterPostTest,
                })
              }
              className={`w-full min-h-[44px] mt-2 flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs font-bold transition disabled:opacity-60 disabled:cursor-not-allowed ${
                settings.unlockControlAfterPostTest
                  ? 'border-teal-400 bg-teal-50 text-teal-950'
                  : 'border-slate-300 bg-slate-50 text-slate-700'
              }`}
            >
              <span>Kontrol Grubu Son Test Sonrası Eğitim Modüllerini Aç (Etik Adalet)</span>
              <span>{settings.unlockControlAfterPostTest ? 'AKTİF' : 'BEKLEMEDE'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Faz 7: Bilimsel Karşılaştırma Özeti (Ön Test vs. Son Test) & Modül 5 Direksiyon Sınavı Özeti */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">
              Faz 7 • 12 Madde (0–12) & 8 Likert (8–40)
            </span>
            <h2 className="font-display font-extrabold text-lg text-slate-900">
              Bilimsel Karşılaştırma Özeti (Ön Test vs. Son Test)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {[
              { key: 'deney', title: 'Deney Grubu', cls: 'bg-blue-50 border-blue-200', data: phase7Comparison.deney },
              { key: 'kontrol', title: 'Kontrol Grubu', cls: 'bg-slate-50 border-slate-200', data: phase7Comparison.kontrol },
            ].map((grp) => {
              const cogDelta =
                grp.data.cogPre !== null && grp.data.cogPost !== null
                  ? Number((grp.data.cogPost - grp.data.cogPre).toFixed(2))
                  : null;
              const depDelta =
                grp.data.depPre !== null && grp.data.depPost !== null
                  ? Number((grp.data.depPost - grp.data.depPre).toFixed(2))
                  : null;

              return (
                <div key={grp.key} className={`rounded-2xl border p-4 space-y-2 ${grp.cls}`}>
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{grp.title}</span>
                    <span className="font-mono text-[11px] text-slate-600">
                      Ön:{grp.data.preCount} / Son:{grp.data.postCount}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-600 block">Bilişsel Kalkan (0–12)</span>
                    <span className="font-mono font-bold text-slate-900 block">
                      Ön: {grp.data.cogPre ?? '-'} → Son: {grp.data.cogPost ?? '-'}{' '}
                      {cogDelta !== null && (
                        <strong className="text-emerald-700">({cogDelta >= 0 ? `+${cogDelta}` : cogDelta})</strong>
                      )}
                    </span>
                  </div>
                  <div className="space-y-1 pt-1 border-t border-slate-200/70">
                    <span className="text-slate-600 block">Göreli Yoksunluk (8–40)</span>
                    <span className="font-mono font-bold text-slate-900 block">
                      Ön: {grp.data.depPre ?? '-'} → Son: {grp.data.depPost ?? '-'}{' '}
                      {depDelta !== null && (
                        <strong className={depDelta < 0 ? 'text-emerald-700' : 'text-slate-700'}>
                          ({depDelta > 0 ? `+${depDelta}` : depDelta})
                        </strong>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Faz 7 • 10 Durak (100 Puan, ≥ 70 Ehliyet)
              </span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                Modül 5 Direksiyon Sınavı Özeti ({m5ExamSummary.count} Kayıt)
              </h2>
            </div>
            <Car className="w-6 h-6 text-emerald-700" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
              <span className="font-bold text-emerald-900 block">Geçme Oranı</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                %{m5ExamSummary.passRatePct}
              </span>
            </div>
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-3">
              <span className="font-bold text-shield-blue block">Ortalama Puan</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                {m5ExamSummary.avgFinalScore}
              </span>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3">
              <span className="font-bold text-amber-900 block">Dürtü Tuzağı Ort.</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                {m5ExamSummary.avgImpulseTraps}
              </span>
            </div>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3">
              <span className="font-bold text-immune-teal block">Video Fren Ort.</span>
              <span className="mt-1 font-mono text-xl font-extrabold text-slate-900 block">
                {m5ExamSummary.avgFreezeMs} ms
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Modül 2, Modül 3 & Modül 4 Özet Kartları */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-shield-blue">Modül 2 Özeti (40 Öğrenci Hedefi)</span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                Üçlü Bağlam Perdesi & Sahte Bellek ({module23Summary.m2Count} Kayıt)
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <span className="text-xs font-bold text-amber-900 block">Ortalama Sahte Bellek Hatası (0–10)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {module23Summary.avgFalseMemory}
              </span>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <span className="text-xs font-bold text-emerald-900 block">Perde Sonrası Kutuplu Sıfat Düşüşü (%)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                %{module23Summary.polarizedDropPct}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">Modül 3 Özeti (40 Öğrenci Hedefi)</span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                İlk 3 Saniye Freni & Safsata Avı ({module23Summary.m3Count} Kayıt)
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-4">
              <span className="text-xs font-bold text-shield-blue block">Ortalama 3S Fren Süresi (ms)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {module23Summary.avgFreezeMs} ms
              </span>
            </div>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4">
              <span className="text-xs font-bold text-immune-teal block">Safsata Tespit Doğruluğu (%)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                %{module23Summary.fallacyAccuracyPct}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Modül 4 Özeti (40 Öğrenci Hedefi)</span>
              <h2 className="font-display font-extrabold text-lg text-slate-900">
                Kazı-Kazan & Göreli Yoksunluk ({module23Summary.m4Count} Kayıt)
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <span className="text-xs font-bold text-rose-900 block">Ortalama Göreli Yoksunluk Düşüşü</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                {module23Summary.avgDeprivationDrop} puan
              </span>
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
              <span className="text-xs font-bold text-emerald-900 block">Mutfak Hilesi Tespit Doğruluğu (%)</span>
              <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
                %{module23Summary.tricksAccuracyPct}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Modül 5: Dijital Direksiyon & Etik Karar Analizi */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-immune-teal">
              Model 2C Performans Analizi
            </span>
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Modül 5: Dijital Direksiyon & Etik Karar Analizi ({drivingLogs.length} Kayıt)
            </h2>
          </div>
          <Car className="w-6 h-6 text-immune-teal" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-4">
            <span className="text-xs font-bold text-shield-blue block">Ortalama Manipülasyon Yakalama</span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              %{drivingMetrics.avgCapturePct}
            </span>
            <span className="text-[11px] text-slate-600">Manipülatif duraklardaki doğru fren oranı</span>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4">
            <span className="text-xs font-bold text-glare-amber block">
              Ortalama Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm)
            </span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              %{drivingMetrics.avgFalseAlarmPct}
            </span>
            <span className="text-[11px] text-slate-600">2 gerçek kontrol kartına haksız fren oranı</span>
          </div>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4">
            <span className="text-xs font-bold text-emerald-800 block">Ortalama Etik Karar Puanı</span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              {drivingMetrics.avgEthicsScore} / 100
            </span>
            <span className="text-[11px] text-slate-600">4 etik ikilem ortalama puanı</span>
          </div>

          <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-4">
            <span className="text-xs font-bold text-immune-teal block">3 Değer Filtresi Kullanım Ort.</span>
            <span className="mt-1 font-mono text-2xl font-extrabold text-slate-900 block">
              {drivingMetrics.avgFilterUsage}
            </span>
            <span className="text-[11px] text-slate-600">Sınav başına ortalama filtre tıklaması</span>
          </div>
        </div>

        {drivingChartData.length > 0 && (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
            <h3 className="font-display font-bold text-sm text-slate-900 mb-3">
              Öğrenci Bazlı Doğru Tespit (%), Yanlış Alarm (%) ve Etik Puan Grafiği
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={drivingChartData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="code" tick={{ fontSize: 11, fontWeight: 600 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="DogruTespitYuzde" name="Doğru Tespit (%)" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="YanlisAlarmYuzde" name="Yanlış Alarm (%)" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="EtikPuan" name="Etik Karar Puanı" fill="#0d9488" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="md:hidden space-y-3">
          {drivingLogs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 py-6 px-4 text-center text-slate-500 text-xs">
              Henüz Modül 5 Dijital Direksiyon kaydı bulunmuyor.
            </div>
          ) : (
            drivingLogs.map((log) => (
              <div key={log.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-slate-900">{log.detective_code}</span>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      log.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {log.passed ? 'Geçti' : 'Tekrar'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Doğru Tespit</span>
                    <span className="font-mono text-shield-blue font-bold whitespace-nowrap">
                      {log.feed_true_positive ?? 0} / {log.feed_total_manipulative ?? 8}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Yanlış Alarm</span>
                    <span className="font-mono text-amber-700 font-bold whitespace-nowrap">
                      {log.feed_false_positive ?? 0} / {log.feed_total_real ?? 2}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Etik Puan</span>
                    <span className="font-mono text-slate-900 font-bold whitespace-nowrap">
                      {log.ethics_decision_score ?? 0} / 100
                    </span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                    <span className="text-[11px] text-slate-500 block">Tepki Süresi</span>
                    <span className="font-mono text-slate-700 font-bold whitespace-nowrap">
                      {log.feed_reaction_time_ms ?? 0} ms
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 bg-slate-50 text-xs uppercase text-slate-600">
                <th className="py-3 px-4 font-bold">Dedektif Kodu</th>
                <th className="py-3 px-4 font-bold">Doğru Tespit</th>
                <th className="py-3 px-4 font-bold">Yanlış Alarm</th>
                <th className="py-3 px-4 font-bold">Etik Puan</th>
                <th className="py-3 px-4 font-bold">Ortalama Tepki Süresi</th>
                <th className="py-3 px-4 font-bold">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {drivingLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500 text-xs">
                    Henüz Modül 5 Dijital Direksiyon kaydı bulunmuyor.
                  </td>
                </tr>
              ) : (
                drivingLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{log.detective_code}</td>
                    <td className="py-3 px-4 font-mono text-shield-blue font-semibold">
                      {log.feed_true_positive ?? 0} / {log.feed_total_manipulative ?? 8}
                    </td>
                    <td className="py-3 px-4 font-mono text-amber-700 font-semibold">
                      {log.feed_false_positive ?? 0} / {log.feed_total_real ?? 2}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">
                      {log.ethics_decision_score ?? 0} / 100
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {log.feed_reaction_time_ms ?? 0} ms
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          log.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {log.passed ? 'Geçti' : 'Tekrar'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8 Ayrı UTF-8 BOM CSV Dışa Aktarım + Yerel JSON Yedek */}
      <section className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 lab-card-shadow space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-shield-blue">
              <FileSpreadsheet className="w-4 h-4" />
              SPSS / Jamovi / Excel Uyumlu UTF-8 BOM Dışa Aktarım
            </span>
            <h2 className="mt-1 font-display font-extrabold text-xl text-slate-900">
              8 Ayrı Bilimsel Veri Seti (SPSS Hazır) ve Tam JSON Yedekleme
            </h2>
          </div>

          <label className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 ${isJuryDemo ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-100'}`}>
            <input
              type="checkbox"
              disabled={isJuryDemo}
              checked={includeDemoInCsv}
              onChange={(e) => setIncludeDemoInCsv(e.target.checked)}
              className="rounded border-slate-400 text-shield-blue focus:ring-shield-blue"
            />
            Örnek / Demo verileri (seed) CSV&apos;ye dâhil et
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportPrePostSpssCsv(students, phase7Assessments, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border-2 border-shield-blue bg-blue-50/50 hover:bg-blue-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-shield-blue" />
            <span className="font-mono text-xs font-bold text-slate-900 block">on_son_test_ve_yoksunluk_spss.csv</span>
            <span className="text-xs text-slate-600 block">Faz 7 SPSS: 4 Boyut (0–12) + Y1–Y8 (8–40) + Süre</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportModul5ExamCsv(students, m5Results, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border-2 border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-emerald-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul5_direksiyon_sinavi.csv</span>
            <span className="text-xs text-slate-600 block">Faz 7 SPSS: 10 Durak, Yanlış Alarm, 3 Değer Filtresi, Video Fren (ms)</span>
          </button>
          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportPrePostCsv(students, assessments, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-shield-blue hover:bg-blue-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-shield-blue" />
            <span className="font-mono text-xs font-bold text-slate-900 block">on_son_test_verileri.csv</span>
            <span className="text-xs text-slate-600 block">12+12 madde, 100 puan, 4 boyut ve tepki süresi (ms)</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportLikertCsv(students, assessments, interactions, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-rose-600" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreceli_yoksunluk_likert.csv</span>
            <span className="text-xs text-slate-600 block">8 madde (Y6, Y8 ters çevrilmiş) ve 8–40 toplam puan</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportInteractionsCsv(interactions, students, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-immune-teal hover:bg-teal-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-immune-teal" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul_1_4_etkilesim_loglari.csv</span>
            <span className="text-xs text-slate-600 block">Büyüteç, Üçlü Perde, 3S ve Kazı-Kazan envy_delta</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportPixelMemoryCsv(students, interactions, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-glare-amber" />
            <span className="font-mono text-xs font-bold text-slate-900 block">piksel_sifat_ve_sahte_bellek.csv</span>
            <span className="text-xs text-slate-600 block">Modül 2 ışık çerçevesi, önyargılı sıfat ve sahte bellek</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportDeprivationScratchCsv(students, interactions, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-rose-300 bg-rose-50/40 hover:border-rose-500 hover:bg-rose-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-rose-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">goreli_yoksunluk_kazi_kazan.csv</span>
            <span className="text-xs text-slate-600 block">Modül 4 kazıma öncesi/sonrası yoksunluk düşüşü ve mutfak hilesi</span>
          </button>

          <button
            type="button"
            disabled={isJuryDemo}
            onClick={() =>
              handleRunCsvExport(() =>
                exportDrivingEthicsCsv(students, drivingLogs, { includeDemo: includeDemoInCsv, role })
              )
            }
            className="text-left rounded-2xl border border-emerald-300 bg-emerald-50/40 hover:border-emerald-500 hover:bg-emerald-50 p-4 transition space-y-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-5 h-5 text-emerald-700" />
            <span className="font-mono text-xs font-bold text-slate-900 block">modul5_direksiyon_ve_etik.csv</span>
            <span className="text-xs text-slate-600 block">Doğru tespit, yanlış alarm, etik puan ve filtre kullanımı</span>
          </button>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={isJuryDemo}
            onClick={handleExportJsonBackup}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-lab-navy text-white px-4 py-2.5 text-xs font-bold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Yerel JSON Yedek İndir
          </button>

          <label className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition ${isJuryDemo ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-slate-50'}`}>
            <Upload className="w-4 h-4" />
            Yerel JSON Yedek Yükle
            <input
              type="file"
              disabled={isJuryDemo}
              accept="application/json"
              className="hidden"
              onChange={(e) => handleImportJsonBackup(e.target.files?.[0])}
            />
          </label>
        </div>
      </section>
    </div>
  );
}

export default function AdminPage() {
  const { loading, isAdmin, role, loginAdmin, logout, refreshPortalSettings } = useAuth();
  const adminCreds = readAdminSessionCredentials();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-full border-4 border-shield-blue border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-slate-600 font-medium">Yönetici oturumu kontrol ediliyor...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin || !adminCreds) {
    return <AdminLoginScreen onLogin={loginAdmin} currentRole={role} />;
  }

  return (
    <AdminContent
      adminCreds={adminCreds}
      role={role}
      logout={logout}
      refreshPortalSettings={refreshPortalSettings}
    />
  );
}
