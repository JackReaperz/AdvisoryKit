import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Clock,
  Columns2,
  Globe,
  KeyRound,
  Lock,
  LogOut,
  MessageSquareText,
  Moon,
  Palette,
  Presentation,
  Settings,
  ShieldCheck,
  Sun,
  Wallet,
} from 'lucide-react';
import {
  AgentProfile,
  CalculatorId,
  ColorScheme,
  DecisionCardState,
  IncomeCalcState,
  Language,
  MainSection,
  MedicalCalcState,
  PlanMode,
  ThemeAppearance,
  WaitingCalcState,
} from './types';
import { UI_TEXT } from './data/translations';
import { COLOR_SCHEMES } from './utils/theme';
import {
  buildShareableClientUrl,
  parseSharedClientUrl,
} from './utils/shareLink';
import { buildWhatsAppUrl } from './utils/formatters';
import { IncomeHibahCalc } from './components/calculators/IncomeHibahCalc';
import { MedicalInflationCalc } from './components/calculators/MedicalInflationCalc';
import { CostOfWaitingCalc } from './components/calculators/CostOfWaitingCalc';
import { VisualStories } from './components/VisualStories';
import { ScriptsHub } from './components/ScriptsHub';
import { ProfileModal } from './components/ProfileModal';
import { ProtectionCheckup } from './components/ProtectionCheckup';
import { DecisionCard } from './components/DecisionCard';

const STORAGE_KEY = 'advisorkit_my_profile_v1';
const THEME_KEY = 'advisorkit_my_theme_v2';
const AGENT_UNLOCK_KEY = 'advisorkit_my_agent_unlocked_v1';
const ADVISOR_PASSCODE = '2026';

function checkAgentUnlocked(): boolean {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get('client') === '1') return false;
    return localStorage.getItem(AGENT_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

function hasAgentQueryParam(): boolean {
  try {
    const q = new URLSearchParams(window.location.search);
    return q.get('agent') === '1' && q.get('client') !== '1';
  } catch {
    return false;
  }
}

const DEFAULT_PROFILE: AgentProfile = {
  name: '',
  whatsapp: '',
  agency: '',
  licenseType: 'dual',
  defaultLang: 'en',
  onboarded: false,
};

function loadProfile(): AgentProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadTheme(): { appearance: ThemeAppearance; scheme: ColorScheme } {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (!raw) return { appearance: 'dark', scheme: 'royal' };
    const parsed = JSON.parse(raw);
    return {
      appearance: parsed.appearance === 'light' ? 'light' : 'dark',
      scheme:
        parsed.scheme in COLOR_SCHEMES
          ? (parsed.scheme as ColorScheme)
          : 'royal',
    };
  } catch {
    return { appearance: 'dark', scheme: 'royal' };
  }
}

export default function App() {
  const sharedPayload = useMemo(() => parseSharedClientUrl(), []);
  const isSharedClientLink = Boolean(sharedPayload);
  const [isAgentUnlocked, setIsAgentUnlocked] = useState<boolean>(() =>
    checkAgentUnlocked()
  );
  const [showAgentLogin, setShowAgentLogin] = useState<boolean>(
    () => !isSharedClientLink && !checkAgentUnlocked() && hasAgentQueryParam()
  );
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  const isLockedCustomerView = isSharedClientLink || !isAgentUnlocked;

  const [profile, setProfile] = useState<AgentProfile>(() => loadProfile());
  const [showProfileModal, setShowProfileModal] = useState<boolean>(
    () => !isLockedCustomerView && !loadProfile().onboarded
  );

  const handleAgentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginInput.trim() === ADVISOR_PASSCODE) {
      try {
        localStorage.setItem(AGENT_UNLOCK_KEY, '1');
      } catch {
        // ignore
      }
      setIsAgentUnlocked(true);
      setShowAgentLogin(false);
      setLoginInput('');
      setLoginError(false);
      if (!profile.onboarded) {
        setShowProfileModal(true);
      }
    } else {
      setLoginError(true);
    }
  };

  const handleAgentLogout = () => {
    try {
      localStorage.removeItem(AGENT_UNLOCK_KEY);
    } catch {
      // ignore
    }
    setIsAgentUnlocked(false);
    setPresentMode(false);
    setSection('checkup');
  };

  const initialTheme = useMemo(() => loadTheme(), []);
  const [appearance, setAppearance] = useState<ThemeAppearance>(
    initialTheme.appearance
  );
  const [colorScheme, setColorScheme] = useState<ColorScheme>(
    initialTheme.scheme
  );
  const [showSchemeMenu, setShowSchemeMenu] = useState<boolean>(false);

  const [lang, setLang] = useState<Language>(
    () => sharedPayload?.lang || loadProfile().defaultLang || 'en'
  );
  const [planMode, setPlanMode] = useState<PlanMode>(() => {
    if (sharedPayload) return sharedPayload.planMode;
    return 'takaful';
  });

  const [section, setSection] = useState<MainSection>(
    () => sharedPayload?.section || 'checkup'
  );
  const [activeCalc, setActiveCalc] = useState<CalculatorId>(
    () => sharedPayload?.calc || 'income'
  );
  const [presentMode, setPresentMode] = useState<boolean>(false);

  const [decisionState, setDecisionState] = useState<DecisionCardState>(() => {
    if (sharedPayload?.decision) return sharedPayload.decision;
    return {
      clientName: '',
      clientGoal:
        'Protect savings from sudden hospital bills & keep monthly cashflow safe',
      deadlineNote:
        'Lock in current age-next-birthday & year-end rate before 31 Dec.',
      recommended: 'B',
      optionA: {
        label: 'Essential Shield',
        monthlyRM: 160,
        highlights: [
          'Personal Medical Card (RM 1M+ Annual Limit)',
          'Covers Private Hospitalization & Surgery',
          'Fits comfortably under RM 6/day',
        ],
      },
      optionB: {
        label: 'Full Family Shield',
        monthlyRM: 260,
        highlights: [
          'High-Limit Medical Card (RM 1.5M+ Annual)',
          'Critical Illness + Income Replacement Cash',
          'Hibah / Family Cashflow Protection',
        ],
      },
    };
  });

  const [incomeState, setIncomeState] = useState<IncomeCalcState>({
    monthlyIncome: sharedPayload?.income?.monthlyIncome ?? 6000,
    monthlyExpenses: sharedPayload?.income?.monthlyExpenses ?? 4000,
    yearsToProtect: sharedPayload?.income?.yearsToProtect ?? 10,
    existingCoverage: sharedPayload?.income?.existingCoverage ?? 100000,
    liquidSavings: sharedPayload?.income?.liquidSavings ?? 20000,
  });

  const [medicalState, setMedicalState] = useState<MedicalCalcState>({
    currentAge: sharedPayload?.medical?.currentAge ?? 30,
    currentProcedureCost: sharedPayload?.medical?.currentProcedureCost ?? 90000,
    inflationRate: sharedPayload?.medical?.inflationRate ?? 12,
    companyLimit: sharedPayload?.medical?.companyLimit ?? 100000,
    yearsHorizon: sharedPayload?.medical?.yearsHorizon ?? 12,
  });

  const [waitingState, setWaitingState] = useState<WaitingCalcState>({
    currentAge: sharedPayload?.waiting?.currentAge ?? 28,
    delayYears: sharedPayload?.waiting?.delayYears ?? 5,
    targetCoverage: sharedPayload?.waiting?.targetCoverage ?? 500000,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (appearance === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-scheme', colorScheme);
    try {
      localStorage.setItem(
        THEME_KEY,
        JSON.stringify({ appearance, scheme: colorScheme })
      );
    } catch {
      // ignore
    }
  }, [appearance, colorScheme]);

  useEffect(() => {
    if (!isSharedClientLink && profile.licenseType === 'takaful-only') {
      setPlanMode('takaful');
    }
  }, [profile.licenseType, isSharedClientLink]);

  const effectiveClientView = isLockedCustomerView || presentMode;
  const isTakaful = planMode === 'takaful';
  const t = UI_TEXT[lang];
  const schemeCfg = COLOR_SCHEMES[colorScheme];

  useEffect(() => {
    document.title = effectiveClientView
      ? `${t.clientAppName} — ${t.clientTagline}`
      : `${t.appName} — ${t.tagline}`;
  }, [effectiveClientView, t.appName, t.clientAppName, t.clientTagline, t.tagline]);

  const advisorName = isSharedClientLink
    ? sharedPayload!.agentName
    : profile.name || 'Your Advisor';
  const advisorWhatsapp = isSharedClientLink
    ? sharedPayload!.agentWhatsapp
    : profile.whatsapp;
  const advisorAgency = isSharedClientLink
    ? sharedPayload!.agentAgency
    : profile.agency;

  const handleSaveProfile = (next: AgentProfile) => {
    setProfile(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setLang(next.defaultLang);
    if (next.licenseType === 'takaful-only') {
      setPlanMode('takaful');
    }
    setShowProfileModal(false);
  };

  const handleCopyClientLink = () => {
    const url = buildShareableClientUrl({
      profile,
      planMode,
      lang,
      section: 'calculators',
      calc: activeCalc,
      income: incomeState,
      medical: medicalState,
      waiting: waitingState,
    });
    navigator.clipboard.writeText(url).catch(() => {});
  };

  const handleCopyDecisionLink = () => {
    const url = buildShareableClientUrl({
      profile,
      planMode,
      lang,
      section: 'decision',
      decision: decisionState,
    });
    navigator.clipboard.writeText(url).catch(() => {});
  };

  const checkupShareUrl = useMemo(
    () =>
      buildShareableClientUrl({
        profile,
        planMode,
        lang,
        section: 'checkup',
      }),
    [profile, planMode, lang]
  );

  const handleJumpToDecisionWithBudget = (
    monthlyBudget: number,
    goalText: string
  ) => {
    const optA = Math.max(100, Math.round((monthlyBudget * 0.8) / 10) * 10);
    const optB = Math.max(optA + 50, Math.round((monthlyBudget * 1.15) / 10) * 10);
    setDecisionState((prev) => ({
      ...prev,
      clientGoal: goalText,
      optionA: { ...prev.optionA, monthlyRM: optA },
      optionB: { ...prev.optionB, monthlyRM: optB },
    }));
    setSection('decision');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShowVisualProof = (calc: CalculatorId) => {
    setActiveCalc(calc);
    setSection('calculators');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 transition-colors">
      {/* Shared Client View Banner (Primary + Accent CTA) */}
      {isSharedClientLink && (
        <div className="no-print px-4 py-3 surface-hero text-white">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm">
              <span className="opacity-85">{t.clientViewBanner} </span>
              <span className="font-bold">{advisorName}</span>
              {advisorAgency ? (
                <span className="opacity-85"> • {advisorAgency}</span>
              ) : null}
            </div>
            {advisorWhatsapp && (
              <a
                href={buildWhatsAppUrl(
                  advisorWhatsapp,
                  lang === 'bm'
                    ? `Hai ${advisorName}, saya baru cuba kalkulator perlindungan anda dan ingin tahu lebih lanjut.`
                    : `Hi ${advisorName}, I just tried your protection calculator and would like to discuss my options.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full btn-accent px-3.5 py-1.5 text-xs font-bold shadow-sm transition"
              >
                {t.chatWithAdvisor} →
              </a>
            )}
          </div>
        </div>
      )}

      {/* Top Navigation Bar (60-30-10: Neutral Card + Primary Icon + Accent Top Trim) */}
      <header
        className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/90"
        style={{ borderTop: '3px solid var(--accent)' }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm btn-primary relative"
              style={{ boxShadow: '0 0 0 2px var(--accent)' }}
            >
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-slate-900 text-base leading-none flex items-center gap-1.5">
                {effectiveClientView ? t.clientAppName : t.appName}
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full badge-accent">
                  {isTakaful ? 'Takaful' : 'Life'}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {effectiveClientView ? t.clientTagline : t.tagline}
              </div>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* License / Plan Mode Switcher */}
            {!isLockedCustomerView && profile.licenseType === 'dual' ? (
              <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setPlanMode('takaful')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    isTakaful
                      ? 'btn-primary shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Takaful
                </button>
                <button
                  type="button"
                  onClick={() => setPlanMode('life')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    !isTakaful
                      ? 'btn-accent shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Life
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold badge-primary">
                <Lock className="w-3 h-3" />
                {isTakaful ? 'Takaful Only' : 'Life Insurance'}
              </span>
            )}

            {/* EN / BM Toggle */}
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'bm' : 'en')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-accent-token" />
              {lang === 'en' ? 'EN' : 'BM'}
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={() =>
                setAppearance(appearance === 'dark' ? 'light' : 'dark')
              }
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 transition"
              title={
                appearance === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
            >
              {appearance === 'dark' ? (
                <Sun className="w-4 h-4 text-accent-token" />
              ) : (
                <Moon className="w-4 h-4 text-primary-token" />
              )}
            </button>

            {/* Color Scheme Selector (Shows BOTH Primary + Accent swatches) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSchemeMenu((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                title={lang === 'bm' ? 'Pilih Tema Warna' : 'Color Scheme'}
              >
                <Palette className="w-3.5 h-3.5 text-primary-token" />
                <span className="flex items-center -space-x-1">
                  <span
                    className="w-3 h-3 rounded-full ring-1 ring-white"
                    style={{
                      backgroundColor:
                        appearance === 'dark'
                          ? schemeCfg.primaryDarkSwatch
                          : schemeCfg.primarySwatch,
                    }}
                  />
                  <span
                    className="w-3 h-3 rounded-full ring-1 ring-white"
                    style={{
                      backgroundColor:
                        appearance === 'dark'
                          ? schemeCfg.accentDarkSwatch
                          : schemeCfg.accentSwatch,
                    }}
                  />
                </span>
              </button>

              {showSchemeMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowSchemeMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 z-50 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {lang === 'bm' ? 'Tema Warna (60-30-10)' : 'Color Scheme (60-30-10)'}
                    </div>
                    {(Object.keys(COLOR_SCHEMES) as ColorScheme[]).map((id) => {
                      const cfg = COLOR_SCHEMES[id];
                      const active = colorScheme === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setColorScheme(id);
                            setShowSchemeMenu(false);
                          }}
                          className={`w-full flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                            active
                              ? 'btn-primary shadow-sm'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span>{lang === 'bm' ? cfg.labelBm : cfg.labelEn}</span>
                          <span className="flex items-center gap-1">
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white/70"
                              style={{
                                backgroundColor:
                                  appearance === 'dark'
                                    ? cfg.primaryDarkSwatch
                                    : cfg.primarySwatch,
                              }}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded-full border border-white/70"
                              style={{
                                backgroundColor:
                                  appearance === 'dark'
                                    ? cfg.accentDarkSwatch
                                    : cfg.accentSwatch,
                              }}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Presentation Mode Toggle (Agent only) */}
            {!isLockedCustomerView && (
              <button
                type="button"
                onClick={() => {
                  const next = !presentMode;
                  setPresentMode(next);
                  if (next && section === 'scripts') setSection('calculators');
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  presentMode
                    ? 'btn-accent shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Presentation className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {presentMode ? t.exitPresent : t.presentMode}
                </span>
              </button>
            )}

            {/* Agent Profile Settings */}
            {!isLockedCustomerView && !presentMode && (
              <button
                type="button"
                onClick={() => setShowProfileModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition"
                title={t.profileSettings}
              >
                <Settings className="w-4 h-4" />
              </button>
            )}

            {/* Lock / Logout Agent Mode */}
            {!isLockedCustomerView && !presentMode && (
              <button
                type="button"
                onClick={handleAgentLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition"
                title={lang === 'bm' ? 'Kunci Mod Ejen' : 'Lock / Log Out Agent Mode'}
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Main Section Switcher — Floating Glass Pill Nav (Clay-inspired) */}
        {!isLockedCustomerView && (
          <div className="max-w-6xl mx-auto px-4 pb-3 flex justify-center sm:justify-start">
            <div className="glass-nav-pill rounded-full p-1 inline-flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setSection('checkup')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                  section === 'checkup'
                    ? 'btn-primary shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                {t.navCheckup}
              </button>

              <button
                type="button"
                onClick={() => setSection('decision')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                  section === 'decision'
                    ? 'btn-primary shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                {t.navDecision}
              </button>

              <button
                type="button"
                onClick={() => setSection('calculators')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                  section === 'calculators'
                    ? 'btn-primary shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                {t.navCalculators}
              </button>

              <button
                type="button"
                onClick={() => setSection('stories')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                  section === 'stories'
                    ? 'btn-primary shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                {t.navStories}
              </button>

              {!effectiveClientView && (
                <button
                  type="button"
                  onClick={() => setSection('scripts')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
                    section === 'scripts'
                      ? 'btn-primary shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <MessageSquareText className="w-3.5 h-3.5" />
                  {t.navScripts}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-5">
        {isLockedCustomerView &&
          (sharedPayload?.section === 'checkup' || !isSharedClientLink) &&
          section === 'calculators' && (
            <button
              type="button"
              onClick={() => setSection('checkup')}
              className="no-print inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              ← {lang === 'bm' ? 'Kembali ke Semakan 60-Saat' : 'Back to 60s Checkup'}
            </button>
          )}

        {section === 'checkup' && (
          <ProtectionCheckup
            lang={lang}
            planMode={planMode}
            isClientView={effectiveClientView}
            advisorName={advisorName}
            advisorWhatsapp={advisorWhatsapp}
            checkupShareUrl={checkupShareUrl}
            onJumpToCalculator={handleShowVisualProof}
            onJumpToDecisionWithBudget={handleJumpToDecisionWithBudget}
            renderRecommendedVisual={(calcId) => {
              if (calcId === 'medical') {
                return (
                  <MedicalInflationCalc
                    state={medicalState}
                    onChange={setMedicalState}
                    planMode={planMode}
                    lang={lang}
                    isClientView={effectiveClientView}
                    advisorName={advisorName}
                    advisorWhatsapp={advisorWhatsapp}
                    onCopyClientLink={handleCopyClientLink}
                  />
                );
              }
              if (calcId === 'waiting') {
                return (
                  <CostOfWaitingCalc
                    state={waitingState}
                    onChange={setWaitingState}
                    planMode={planMode}
                    lang={lang}
                    isClientView={effectiveClientView}
                    advisorName={advisorName}
                    advisorWhatsapp={advisorWhatsapp}
                    onCopyClientLink={handleCopyClientLink}
                  />
                );
              }
              return (
                <IncomeHibahCalc
                  state={incomeState}
                  onChange={setIncomeState}
                  planMode={planMode}
                  lang={lang}
                  isClientView={effectiveClientView}
                  advisorName={advisorName}
                  advisorWhatsapp={advisorWhatsapp}
                  onCopyClientLink={handleCopyClientLink}
                />
              );
            }}
          />
        )}

        {section === 'decision' && (
          <DecisionCard
            state={decisionState}
            onChange={setDecisionState}
            lang={lang}
            planMode={planMode}
            isClientView={effectiveClientView}
            advisorName={advisorName}
            advisorWhatsapp={advisorWhatsapp}
            advisorAgency={advisorAgency}
            onCopyDecisionLink={handleCopyDecisionLink}
          />
        )}

        {section === 'calculators' && (
          <>
            {/* Calculator Sub-Tabs (Active uses Companion Accent so Primary + Accent always pair!) */}
            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCalc('income')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
                  activeCalc === 'income'
                    ? 'btn-accent border-accent-token shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Wallet className="w-4 h-4" />
                {isTakaful ? t.calcTabs.income : t.calcTabs.incomeLife}
              </button>

              <button
                type="button"
                onClick={() => setActiveCalc('medical')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
                  activeCalc === 'medical'
                    ? 'btn-accent border-accent-token shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Activity className="w-4 h-4" />
                {t.calcTabs.medical}
              </button>

              <button
                type="button"
                onClick={() => setActiveCalc('waiting')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold border transition ${
                  activeCalc === 'waiting'
                    ? 'btn-accent border-accent-token shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-4 h-4" />
                {t.calcTabs.waiting}
              </button>
            </div>

            {activeCalc === 'income' && (
              <IncomeHibahCalc
                state={incomeState}
                onChange={setIncomeState}
                planMode={planMode}
                lang={lang}
                isClientView={effectiveClientView}
                advisorName={advisorName}
                advisorWhatsapp={advisorWhatsapp}
                onCopyClientLink={handleCopyClientLink}
              />
            )}

            {activeCalc === 'medical' && (
              <MedicalInflationCalc
                state={medicalState}
                onChange={setMedicalState}
                planMode={planMode}
                lang={lang}
                isClientView={effectiveClientView}
                advisorName={advisorName}
                advisorWhatsapp={advisorWhatsapp}
                onCopyClientLink={handleCopyClientLink}
              />
            )}

            {activeCalc === 'waiting' && (
              <CostOfWaitingCalc
                state={waitingState}
                onChange={setWaitingState}
                planMode={planMode}
                lang={lang}
                isClientView={effectiveClientView}
                advisorName={advisorName}
                advisorWhatsapp={advisorWhatsapp}
                onCopyClientLink={handleCopyClientLink}
              />
            )}
          </>
        )}

        {section === 'stories' && (
          <VisualStories
            lang={lang}
            planMode={planMode}
            advisorName={advisorName}
            advisorWhatsapp={advisorWhatsapp}
            isClientView={effectiveClientView}
            onJumpToCalculator={handleShowVisualProof}
          />
        )}

        {section === 'scripts' && !effectiveClientView && (
          <ScriptsHub
            lang={lang}
            planMode={planMode}
            agentName={advisorName}
            onShowVisualProof={handleShowVisualProof}
          />
        )}
      </main>

      {/* Compliance Footer */}
      <footer
        className="border-t border-slate-200 bg-white mt-8"
        style={{ borderBottom: '4px solid var(--primary)' }}
      >
        <div className="max-w-6xl mx-auto px-4 py-4 text-[11px] text-slate-500 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>{t.disclaimer}</p>
          {profile.name && !isLockedCustomerView && (
            <span className="shrink-0 font-bold text-primary-token">
              {profile.name}
              {profile.agency ? ` • ${profile.agency}` : ''}
            </span>
          )}
          {!isSharedClientLink && !isAgentUnlocked && (
            <button
              type="button"
              onClick={() => {
                setShowAgentLogin(true);
                setLoginError(false);
              }}
              className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-primary-token transition"
            >
              <KeyRound className="w-3 h-3" />
              {lang === 'bm' ? 'Log Masuk Ejen' : 'Advisor Login'}
            </button>
          )}
        </div>
      </footer>

      {/* Advisor Login Modal */}
      {showAgentLogin && !isSharedClientLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div className="surface-hero text-white px-5 py-4 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold leading-tight">
                  {lang === 'bm' ? 'Log Masuk Mod Ejen' : 'Advisor Mode Login'}
                </h3>
                <p className="text-[11px] opacity-85">
                  {lang === 'bm'
                    ? 'Masukkan kod akses ejen anda'
                    : 'Enter your advisor access passcode'}
                </p>
              </div>
            </div>

            <form onSubmit={handleAgentLogin} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {lang === 'bm' ? 'Kod Akses (PIN)' : 'Advisor Passcode'}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  autoFocus
                  value={loginInput}
                  onChange={(e) => {
                    setLoginInput(e.target.value);
                    setLoginError(false);
                  }}
                  placeholder="••••"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-base font-bold tracking-widest text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
                />
                {loginError && (
                  <p className="text-xs font-semibold text-rose-600 mt-1.5">
                    {lang === 'bm'
                      ? 'Kod akses tidak tepat. Cuba lagi.'
                      : 'Incorrect passcode. Please try again.'}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAgentLogin(false);
                    setLoginInput('');
                    setLoginError(false);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                >
                  {lang === 'bm' ? 'Batal' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="rounded-xl btn-primary px-5 py-2 text-xs font-bold shadow-sm transition"
                >
                  {lang === 'bm' ? 'Buka Mod Ejen' : 'Unlock Agent Mode'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Onboarding / Profile Modal */}
      {showProfileModal && !isLockedCustomerView && (
        <ProfileModal
          profile={profile}
          lang={lang}
          canClose={profile.onboarded}
          onSave={handleSaveProfile}
          onClose={() => setShowProfileModal(false)}
        />
      )}
    </div>
  );
}
