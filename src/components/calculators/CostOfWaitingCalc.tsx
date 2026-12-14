import React, { useRef } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Baby,
  CalendarClock,
  HeartPulse,
  PiggyBank,
} from 'lucide-react';
import { Language, PlanMode, WaitingCalcState } from '../../types';
import { getTerm } from '../../data/translations';
import { formatRM, formatShortRM } from '../../utils/formatters';
import { ActionBar } from '../ActionBar';

interface Props {
  state: WaitingCalcState;
  onChange: (next: WaitingCalcState) => void;
  planMode: PlanMode;
  lang: Language;
  isClientView: boolean;
  advisorName: string;
  advisorWhatsapp: string;
  onCopyClientLink: () => void;
}

const AGE_PRESETS = [
  { age: 0, labelEn: 'Age 0 (Baby)', labelBm: 'Umur 0 (Bayi)' },
  { age: 25, labelEn: '25', labelBm: '25' },
  { age: 35, labelEn: '35', labelBm: '35' },
  { age: 50, labelEn: '50', labelBm: '50' },
  { age: 65, labelEn: '65', labelBm: '65' },
];

const COVERAGE_PRESETS = [15000, 100000, 500000, 1000000, 2000000, 4000000];

const WAITING_SCENARIOS = [
  {
    emoji: '🍼',
    labelEn: 'Newborn Starter',
    labelBm: 'Asas Bayi Baru',
    subEn: 'Age 0 • RM 100k',
    subBm: 'Umur 0 • RM 100k',
    age: 0,
    delay: 5,
    coverage: 100000,
  },
  {
    emoji: '🚗',
    labelEn: 'Clear Personal Debt',
    labelBm: 'Lindungi Hutang & Diri',
    subEn: 'Age 26 • RM 200k',
    subBm: 'Umur 26 • RM 200k',
    age: 26,
    delay: 5,
    coverage: 200000,
  },
  {
    emoji: '🏠',
    labelEn: 'Home & Mortgage',
    labelBm: 'Rumah & Pinjaman',
    subEn: 'Age 32 • RM 500k',
    subBm: 'Umur 32 • RM 500k',
    age: 32,
    delay: 5,
    coverage: 500000,
  },
  {
    emoji: '👨‍👩‍👧‍👦',
    labelEn: 'Family Income Shield',
    labelBm: 'Perisai Gaji Keluarga',
    subEn: 'Age 38 • RM 1M',
    subBm: 'Umur 38 • RM 1J',
    age: 38,
    delay: 5,
    coverage: 1000000,
  },
];

/**
 * Realistic Malaysian illustrative protection/Hibah ballpark (monthly RM per RM 100k).
 * Purely educational — actual Great Eastern MPOS rates depend on plan type, gender,
 * occupation class, smoker status & health underwriting.
 */
const AGE_RATE_ANCHORS: [number, number][] = [
  [0, 15],
  [20, 18],
  [25, 22],
  [30, 28],
  [35, 38],
  [40, 55],
  [45, 82],
  [50, 125],
  [55, 190],
  [60, 290],
  [65, 430],
  [75, 720],
];

function illustrativeMonthlyCost(age: number, coverage: number): number {
  const safeAge = Math.max(0, Math.min(75, age));
  let ratePer100k = AGE_RATE_ANCHORS[AGE_RATE_ANCHORS.length - 1][1];

  for (let i = 0; i < AGE_RATE_ANCHORS.length - 1; i++) {
    const [a1, r1] = AGE_RATE_ANCHORS[i];
    const [a2, r2] = AGE_RATE_ANCHORS[i + 1];
    if (safeAge >= a1 && safeAge <= a2) {
      const t = (safeAge - a1) / (a2 - a1);
      ratePer100k = r1 + t * (r2 - r1);
      break;
    }
  }

  return Math.max(50, Math.round((coverage / 100000) * ratePer100k));
}

export const CostOfWaitingCalc: React.FC<Props> = ({
  state,
  onChange,
  planMode,
  lang,
  isClientView,
  advisorName,
  advisorWhatsapp,
  onCopyClientLink,
}) => {
  const captureRef = useRef<HTMLDivElement>(null);
  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const sliderClass = isTakaful ? 'takaful-slider' : 'life-slider';

  const delayedAge = state.currentAge + state.delayYears;
  const plusLongDelay = Math.max(10, state.delayYears + 3);
  const longDelayedAge = state.currentAge + plusLongDelay;

  const costNow = illustrativeMonthlyCost(state.currentAge, state.targetCoverage);
  const costDelayed = illustrativeMonthlyCost(delayedAge, state.targetCoverage);
  const costPlusLong = illustrativeMonthlyCost(longDelayedAge, state.targetCoverage);

  const percentIncrease = Math.round(((costDelayed - costNow) / costNow) * 100);
  const extraMonthly = Math.max(0, costDelayed - costNow);
  const extraOver20Years = extraMonthly * 12 * 20;
  const coveragePer100Now = Math.round((100 / costNow) * state.targetCoverage);
  const coveragePer100Delayed = Math.round(
    (100 / costDelayed) * state.targetCoverage
  );
  const coveragePer100Long = Math.round(
    (100 / costPlusLong) * state.targetCoverage
  );

  const milestones = [
    {
      badge: lang === 'bm' ? 'Mula Hari Ini' : 'Start Today',
      ageLabel:
        state.currentAge === 0
          ? lang === 'bm'
            ? 'Umur 0 (Bayi)'
            : 'Age 0 (Baby)'
          : `${lang === 'bm' ? 'Umur' : 'Age'} ${state.currentAge}`,
      monthly: costNow,
      daily: (costNow / 30).toFixed(2),
      power100: coveragePer100Now,
      powerPct: 100,
      cardStyle: 'border-emerald-300 bg-emerald-50/60',
      badgeStyle: 'bg-emerald-600 text-white',
      barStyle: 'bg-emerald-500',
    },
    {
      badge:
        lang === 'bm'
          ? `Tunggu ${state.delayYears} Thn`
          : `Wait ${state.delayYears} Yrs`,
      ageLabel: `${lang === 'bm' ? 'Umur' : 'Age'} ${delayedAge}`,
      monthly: costDelayed,
      daily: (costDelayed / 30).toFixed(2),
      power100: coveragePer100Delayed,
      powerPct: Math.max(
        18,
        Math.round((coveragePer100Delayed / coveragePer100Now) * 100)
      ),
      cardStyle: 'border-amber-200 bg-amber-50/40',
      badgeStyle: 'bg-amber-500 text-white',
      barStyle: 'bg-amber-500',
    },
    {
      badge:
        lang === 'bm'
          ? `Tunggu ${plusLongDelay} Thn`
          : `Wait ${plusLongDelay} Yrs`,
      ageLabel: `${lang === 'bm' ? 'Umur' : 'Age'} ${longDelayedAge}`,
      monthly: costPlusLong,
      daily: (costPlusLong / 30).toFixed(2),
      power100: coveragePer100Long,
      powerPct: Math.max(
        12,
        Math.round((coveragePer100Long / coveragePer100Now) * 100)
      ),
      cardStyle: 'border-slate-200 bg-slate-50/70',
      badgeStyle: 'bg-slate-600 text-white',
      barStyle: 'bg-slate-500',
    },
  ];

  const handleDirectCoverageInput = (raw: string) => {
    const digits = Number(raw.replace(/\D/g, ''));
    if (!Number.isFinite(digits)) return;
    const clamped = Math.min(4000000, Math.max(15000, digits));
    onChange({ ...state, targetCoverage: clamped });
  };

  const summaryText =
    lang === 'bm'
      ? `*Ringkasan Kos Menunggu (${term.productLabel})*\n` +
        `• Sasaran Perlindungan: ${formatRM(state.targetCoverage)}\n` +
        `• Indeks ${term.contribution} Mula Umur ${state.currentAge}: ~${formatRM(costNow)}/bln\n` +
        `• Indeks ${term.contribution} Jika Tangguh ${state.delayYears} Tahun (Umur ${delayedAge}): ~${formatRM(costDelayed)}/bln (+${percentIncrease}%)\n` +
        `• Kuasa RM100/bln: Kini ~${formatRM(coveragePer100Now)} vs Tangguh ~${formatRM(coveragePer100Delayed)}\n` +
        `• Risiko Terbesar: Perlindungan diluluskan berdasarkan *kesihatan*, bukan duit semata-mata.\n\n` +
        `_Indeks ilustrasi pendidikan sahaja oleh ${advisorName || 'Perunding Anda'}._`
      : `*Cost of Waiting Illustration (${term.productLabel})*\n` +
        `• Target Protection: ${formatRM(state.targetCoverage)}\n` +
        `• Illustrative ${term.contribution} at Age ${state.currentAge}: ~${formatRM(costNow)}/mo\n` +
        `• Illustrative ${term.contribution} if Waiting ${state.delayYears} Years (Age ${delayedAge}): ~${formatRM(costDelayed)}/mo (+${percentIncrease}%)\n` +
        `• Power of RM100/mo: Now ~${formatRM(coveragePer100Now)} vs Delayed ~${formatRM(coveragePer100Delayed)}\n` +
        `• Biggest Risk: Eligibility is approved with *health*, not just money.\n\n` +
        `_Educational illustrative index only, prepared by ${advisorName || 'Your Advisor'}._`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'bm'
                ? 'Kos Menunggu (Umur 0 – 70)'
                : 'Cost of Waiting (Age 0 – 70)'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {lang === 'bm'
                ? `Pilih senario kehidupan di bawah atau laras sendiri untuk melihat anggaran bagaimana menangguhkan ${term.productLabel} menaikkan ${term.contributionLower}.`
                : `Pick a real-life goal below (or fine-tune) to see how waiting affects estimated ${term.productLabel} ${term.contributionLower}s.`}
            </p>
          </div>

          {/* Real-Life Goal Scenarios */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
              {lang === 'bm'
                ? 'Pilih Senario Matlamat Sebenar'
                : 'Pick a Real-Life Protection Goal'}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {WAITING_SCENARIOS.map((sc) => {
                const active =
                  state.currentAge === sc.age &&
                  state.targetCoverage === sc.coverage;
                return (
                  <button
                    key={sc.labelEn}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...state,
                        currentAge: sc.age,
                        delayYears: sc.delay,
                        targetCoverage: sc.coverage,
                      })
                    }
                    className={`rounded-xl border px-3 py-2 text-left transition ${
                      active
                        ? 'btn-primary border-primary-token shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight flex items-center gap-1.5">
                      <span>{sc.emoji}</span>
                      <span>{lang === 'bm' ? sc.labelBm : sc.labelEn}</span>
                    </div>
                    <div
                      className={`text-[11px] font-semibold mt-0.5 ${
                        active ? 'opacity-90' : 'text-slate-500'
                      }`}
                    >
                      {lang === 'bm' ? sc.subBm : sc.subEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {/* Current Age (0 - 70) */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Berapakah umur anda (atau anak) hari ini?'
                    : 'How old are you (or your child) today?'}
                </label>
                <span className="font-bold text-slate-900">
                  {state.currentAge === 0
                    ? lang === 'bm'
                      ? '0 tahun (Bayi)'
                      : 'Age 0 (Newborn)'
                    : `${state.currentAge} ${lang === 'bm' ? 'tahun' : 'years old'}`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={70}
                step={1}
                value={state.currentAge}
                onChange={(e) =>
                  onChange({ ...state, currentAge: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {AGE_PRESETS.map((p) => (
                  <button
                    key={p.age}
                    type="button"
                    onClick={() => onChange({ ...state, currentAge: p.age })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                      state.currentAge === p.age
                        ? 'btn-primary border-primary-token shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {lang === 'bm' ? p.labelBm : p.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Delay Years */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Bagaimana jika tunggu beberapa tahun sebelum mula?'
                    : 'What if you wait before starting?'}
                </label>
                <span className="font-bold text-amber-600">
                  +{state.delayYears} {lang === 'bm' ? 'thn' : 'yrs'} (
                  {lang === 'bm' ? 'Umur' : 'Age'} {delayedAge})
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {[2, 5, 10].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onChange({ ...state, delayYears: d })}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold border transition ${
                      state.delayYears === d
                        ? 'btn-accent border-accent-token shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {lang === 'bm' ? `Tunggu ${d} tahun` : `Wait ${d} years`}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={1}
                value={state.delayYears}
                onChange={(e) =>
                  onChange({ ...state, delayYears: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>

            {/* Target Coverage (RM 15,000 - RM 4,000,000) */}
            <div>
              <div className="flex justify-between items-center text-sm mb-1.5 gap-2">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Berapa jumlah perlindungan untuk keluarga anda?'
                    : 'How much protection do you want for your family?'}
                </label>
                <span className="font-bold text-slate-900">
                  {formatRM(state.targetCoverage)}
                </span>
              </div>
              <input
                type="range"
                min={15000}
                max={4000000}
                step={5000}
                value={state.targetCoverage}
                onChange={(e) =>
                  onChange({ ...state, targetCoverage: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
              {/* Quick-Jump Coverage Presets */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {COVERAGE_PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => onChange({ ...state, targetCoverage: amt })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                      state.targetCoverage === amt
                        ? 'btn-accent border-accent-token shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {formatShortRM(amt)}
                  </button>
                ))}
              </div>
              {/* Exact Amount Input */}
              <div className="mt-2.5 flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  {lang === 'bm' ? 'Jumlah Tepat (RM):' : 'Exact Amount (RM):'}
                </span>
                <input
                  type="number"
                  min={15000}
                  max={4000000}
                  step={5000}
                  value={state.targetCoverage}
                  onChange={(e) => handleDirectCoverageInput(e.target.value)}
                  className="w-36 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Newborn / Junior Context Tip */}
          {state.currentAge <= 12 && (
            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/80 p-3.5 text-xs text-emerald-900 leading-relaxed flex items-start gap-2.5">
              <Baby className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
              <span>
                {lang === 'bm'
                  ? 'Tip Ibu Bapa (Umur 0–12): Mengunci pelan sejak bayi bukan sahaja memberi kadar terendah, malah melindungi anak sebelum sebarang rekod asma, pneumonia, atau kemasukan hospital berlaku.'
                  : 'Parent Tip (Age 0–12): Locking in coverage at infancy secures the lowest rate AND protects insurability before childhood asthma, pneumonia, or hospital admissions occur.'}
              </span>
            </div>
          )}

          <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3.5 text-xs text-amber-900 leading-relaxed flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <span>
              {lang === 'bm'
                ? 'Angka di sebelah ialah indeks ilustrasi pendidikan untuk tujuan penerangan visual. Sebut harga rasmi dijana dalam sistem rasmi Great Eastern.'
                : 'Figures shown are an educational illustrative index for visual explanation. Exact official quotations are generated via Great Eastern’s quotation system.'}
            </span>
          </div>
        </div>

        {/* Visual Output */}
        <div
          ref={captureRef}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-5"
        >
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                {lang === 'bm'
                  ? `Mula Sekarang (Umur ${state.currentAge})`
                  : `Start Today (Age ${state.currentAge})`}
              </div>
              <div className="text-2xl font-extrabold text-emerald-800 mt-1">
                ~{formatRM(costNow)}
                <span className="text-xs font-semibold">/mo</span>
              </div>
              <div className="text-xs text-emerald-700 mt-1">
                {lang === 'bm' ? 'Kadar terendah & sihat' : 'Lowest rate locked in'}
              </div>
            </div>

            <div className="rounded-xl bg-rose-50/80 border border-rose-200/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                {lang === 'bm'
                  ? `Tunggu ${state.delayYears} Tahun`
                  : `Wait ${state.delayYears} Years`}
              </div>
              <div className="text-2xl font-extrabold text-rose-700 mt-1">
                ~{formatRM(costDelayed)}
                <span className="text-xs font-semibold">/mo</span>
              </div>
              <div className="text-xs text-rose-600 font-semibold mt-1">
                +{percentIncrease}%{' '}
                {lang === 'bm' ? 'lebih mahal setiap bulan' : 'higher every month'}
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {lang === 'bm' ? 'Kuasa RM100 / bln' : 'Power of RM100 / mo'}
              </div>
              <div className="text-lg font-extrabold text-slate-900 mt-1">
                {formatRM(coveragePer100Now)}
              </div>
              <div className="text-xs text-rose-600 mt-1">
                {lang === 'bm' ? 'Susut ke ' : 'Drops to '}
                <span className="font-bold">{formatRM(coveragePer100Delayed)}</span>
              </div>
            </div>
          </div>

          {/* Visual 3-Step Stepping Timeline (Replaces Confusing Bar Chart) */}
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang === 'bm'
                ? `Perbandingan Pelan Sama (${formatRM(state.targetCoverage)}) Mengikut Masa Mula`
                : `Same ${formatRM(state.targetCoverage)} Protection — Comparing When You Start`}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 ${m.cardStyle}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${m.badgeStyle}`}
                      >
                        {m.badge}
                      </span>
                      <span className="text-xs font-bold text-slate-600">
                        {m.ageLabel}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="text-[11px] text-slate-500 font-semibold">
                        {lang === 'bm' ? 'Anggaran Bulanan' : 'Est. Monthly'}
                      </div>
                      <div className="text-2xl font-extrabold text-slate-900 leading-tight">
                        ~{formatRM(m.monthly)}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        ≈ RM {m.daily} / {lang === 'bm' ? 'hari' : 'day'}
                      </div>
                    </div>
                  </div>

                  {/* Shrinking RM100 Purchasing Power Bar */}
                  <div className="pt-2.5 border-t border-slate-200/80 space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                      <span>{lang === 'bm' ? 'Kuasa RM100/bln:' : 'RM100/mo buys:'}</span>
                      <span className="font-extrabold text-slate-900">
                        {formatShortRM(m.power100)}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${m.barStyle}`}
                        style={{ width: `${m.powerPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear 20-Year Savings Summary */}
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 flex items-start gap-3">
              <PiggyBank className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-emerald-900">
                  {lang === 'bm'
                    ? `Mula awal jimat anggaran ~${formatRM(extraMonthly)}/bln `
                    : `Starting today saves roughly ~${formatRM(extraMonthly)}/mo `}
                </span>
                <ArrowRight className="w-3.5 h-3.5 inline mx-0.5 text-emerald-700" />
                <span className="font-extrabold text-emerald-800">
                  ~{formatRM(extraOver20Years)}{' '}
                  {lang === 'bm' ? 'dalam 20 tahun' : 'over 20 years'}
                </span>{' '}
                {lang === 'bm'
                  ? `untuk jumlah perlindungan yang sama (${formatRM(state.targetCoverage)}), sambil mengunci kelayakan kesihatan anda hari ini.`
                  : `for the exact same ${formatRM(state.targetCoverage)} protection—while locking in your healthy status today.`}
              </div>
            </div>
          </div>

          {/* Health Insurability Risk Visual */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-rose-600" />
              {lang === 'bm'
                ? 'Realiti Sebenar: Kita Mohon Dengan Kesihatan, Bukan Duit Sahaja'
                : 'The Hidden Risk: You Qualify With Health, Not Just Money'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-lg bg-white border border-emerald-200 p-3">
                <div className="font-bold text-emerald-700 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" />
                  {lang === 'bm' ? '1. Sihat & Awal' : '1. Early & Healthy'}
                </div>
                <p className="text-slate-600 mt-1">
                  {lang === 'bm'
                    ? 'Kelulusan penuh, kadar standard, tiada pengecualian penyakit.'
                    : 'Standard approval, lowest rate, zero medical exclusions.'}
                </p>
              </div>
              <div className="rounded-lg bg-white border border-amber-200 p-3">
                <div className="font-bold text-amber-700 flex items-center gap-1">
                  <CalendarClock className="w-3.5 h-3.5" />
                  {lang === 'bm' ? '2. Ada Rekod Klinik' : '2. Minor Health Record'}
                </div>
                <p className="text-slate-600 mt-1">
                  {lang === 'bm'
                    ? 'Darah tinggi / kolesterol / BMI tinggi → risiko loading atau pengecualian.'
                    : 'High BP / cholesterol / BMI → risk of extra loading or exclusions.'}
                </p>
              </div>
              <div className="rounded-lg bg-white border border-rose-200 p-3">
                <div className="font-bold text-rose-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {lang === 'bm' ? '3. Sudah Didiagnosis' : '3. After Diagnosis'}
                </div>
                <p className="text-slate-600 mt-1">
                  {lang === 'bm'
                    ? 'Permohonan mungkin ditangguh atau ditolak walaupun bajet besar.'
                    : 'Application may be postponed or declined regardless of budget.'}
                </p>
              </div>
            </div>
          </div>

          <ActionBar
            lang={lang}
            summaryText={summaryText}
            captureRef={captureRef}
            pngFilename={`AdvisorKit-${planMode}-CostOfWaiting.png`}
            isClientView={isClientView}
            advisorWhatsapp={advisorWhatsapp}
            onCopyClientLink={onCopyClientLink}
          />
        </div>
      </div>
    </div>
  );
};
