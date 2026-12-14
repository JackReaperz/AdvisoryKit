import React, { useRef, useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Stethoscope,
  TrendingDown,
  TrendingUp,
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

const WAITING_SCENARIOS = [
  {
    labelEn: 'Newborn · RM 100k',
    labelBm: 'Bayi · RM 100k',
    age: 0,
    delay: 5,
    coverage: 100000,
  },
  {
    labelEn: 'Personal Debt · RM 200k',
    labelBm: 'Hutang Diri · RM 200k',
    age: 26,
    delay: 5,
    coverage: 200000,
  },
  {
    labelEn: 'Home & Mortgage · RM 500k',
    labelBm: 'Rumah & Pinjaman · RM 500k',
    age: 32,
    delay: 5,
    coverage: 500000,
  },
  {
    labelEn: 'Family Shield · RM 1M',
    labelBm: 'Perisai Keluarga · RM 1J',
    age: 38,
    delay: 5,
    coverage: 1000000,
  },
];

const AGE_RATE_ANCHORS: [number, number][] = [
  [0, 15],
  [10, 19],
  [20, 23],
  [25, 28],
  [30, 36],
  [35, 48],
  [40, 68],
  [45, 98],
  [50, 145],
  [55, 215],
  [60, 315],
  [65, 455],
  [75, 740],
];

/**
 * Smooth, strictly increasing illustrative monthly estimate across ALL ages (0-75)
 * and ALL coverage levels (RM 50k - RM 2M+) with no artificial flat floor clamping.
 */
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

  // Realistic base plan fee that scales gently with age + proportional sum covered
  const baseFee = 26 + safeAge * 0.65;
  return Math.round(baseFee + (coverage / 100000) * ratePer100k);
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
  const [viewMode, setViewMode] = useState<'now' | 'wait'>('now');
  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const sliderClass = isTakaful ? 'takaful-slider' : 'life-slider';

  const delayedAge = state.currentAge + state.delayYears;
  const plusLongDelay = Math.max(10, state.delayYears + 3);
  const longDelayedAge = state.currentAge + plusLongDelay;

  const costNow = illustrativeMonthlyCost(state.currentAge, state.targetCoverage);
  const costDelayed = illustrativeMonthlyCost(delayedAge, state.targetCoverage);
  const costPlusLong = illustrativeMonthlyCost(longDelayedAge, state.targetCoverage);

  const total20Now = costNow * 12 * 20;
  const total20Delayed = costDelayed * 12 * 20;
  const total20Long = costPlusLong * 12 * 20;
  const extraMonthly = Math.max(0, costDelayed - costNow);
  const percentHigher =
    costNow > 0 ? Math.round(((costDelayed - costNow) / costNow) * 100) : 0;
  const extraOver20Years = Math.max(0, total20Delayed - total20Now);

  const max20 = Math.max(total20Long, 1);
  const coinsNow = Math.max(3, Math.round((total20Now / max20) * 10));
  const coinsDelayed = Math.max(
    coinsNow + 1,
    Math.min(10, Math.round((total20Delayed / max20) * 10))
  );
  const coinsLong = 10;

  const coinStacks = [
    {
      label: lang === 'bm' ? 'MULA HARI INI' : 'START TODAY',
      ageLabel:
        state.currentAge === 0
          ? lang === 'bm'
            ? 'Umur 0'
            : 'Age 0'
          : `${lang === 'bm' ? 'Umur' : 'Age'} ${state.currentAge}`,
      monthly: costNow,
      total20: total20Now,
      coins: coinsNow,
      accentText: 'text-emerald-400',
      coinColor: 'bg-emerald-400/90 border-emerald-200/60',
    },
    {
      label:
        lang === 'bm'
          ? `TUNGGU ${state.delayYears} THN`
          : `WAIT ${state.delayYears} YRS`,
      ageLabel: `${lang === 'bm' ? 'Umur' : 'Age'} ${delayedAge}`,
      monthly: costDelayed,
      total20: total20Delayed,
      coins: coinsDelayed,
      accentText: 'text-amber-400',
      coinColor: 'bg-amber-400/90 border-amber-200/60',
    },
    {
      label:
        lang === 'bm'
          ? `TUNGGU ${plusLongDelay} THN`
          : `WAIT ${plusLongDelay} YRS`,
      ageLabel: `${lang === 'bm' ? 'Umur' : 'Age'} ${longDelayedAge}`,
      monthly: costPlusLong,
      total20: total20Long,
      coins: coinsLong,
      accentText: 'text-rose-400',
      coinColor: 'bg-rose-400/90 border-rose-200/60',
    },
  ];

  const summaryText =
    lang === 'bm'
      ? `*Ringkasan Kos Menunggu (${term.productLabel})*\n` +
        `• Sasaran Perlindungan: ${formatRM(state.targetCoverage)}\n` +
        `• Mula Umur ${state.currentAge}: ~${formatRM(costNow)}/bln\n` +
        `• Tunggu ${state.delayYears} Thn (Umur ${delayedAge}): ~${formatRM(costDelayed)}/bln\n` +
        `• Anggaran jimat 20 tahun dengan mula awal: ~${formatRM(extraOver20Years)}\n\n` +
        `_Anggaran ilustrasi oleh ${advisorName || 'Perunding Anda'}._`
      : `*Cost of Waiting Summary (${term.productLabel})*\n` +
        `• Target Protection: ${formatRM(state.targetCoverage)}\n` +
        `• Start Age ${state.currentAge}: ~${formatRM(costNow)}/mo\n` +
        `• Wait ${state.delayYears} Yrs (Age ${delayedAge}): ~${formatRM(costDelayed)}/mo\n` +
        `• Estimated 20-year savings by starting today: ~${formatRM(extraOver20Years)}\n\n` +
        `_Illustrative guide prepared by ${advisorName || 'Your Advisor'}._`;

  return (
    <div className="space-y-8">
      {/* Visual Hero Output — Exact Same Open Editorial Canvas as Medical Shield */}
      <div ref={captureRef} className="space-y-7">
        {/* Top Row: Gain vs Loss Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full glass-nav-pill p-1">
            <button
              type="button"
              onClick={() => setViewMode('now')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                viewMode === 'now'
                  ? 'btn-editorial-cta'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? `Mula Kini (Umur ${state.currentAge})`
                : `Start Today (Age ${state.currentAge})`}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('wait')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                viewMode === 'wait'
                  ? 'btn-editorial-cta'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? `Tunggu ${state.delayYears} Thn (Umur ${delayedAge})`
                : `Wait ${state.delayYears} Yrs (Age ${delayedAge})`}
            </button>
          </div>

          <span className="editorial-kicker">
            {formatShortRM(state.targetCoverage)}{' '}
            {lang === 'bm' ? 'PERLINDUNGAN' : 'PROTECTION'}
          </span>
        </div>

        {/* Big Clay-Style Editorial Gain / Loss KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-slate-200/80">
          <div className="space-y-1">
            <div className="editorial-kicker">
              {viewMode === 'now'
                ? lang === 'bm'
                  ? 'DISIMPAN (20 THN)'
                  : 'KEPT IN POCKET (20 YRS)'
                : lang === 'bm'
                ? 'BAYAR LEBIH (20 THN)'
                : 'EXTRA PAID (20 YRS)'}
            </div>
            <div
              className={`font-editorial text-4xl sm:text-5xl leading-none ${
                viewMode === 'now' ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {viewMode === 'now' ? '+' : '-'}
              {formatRM(extraOver20Years)}
            </div>
            <div className="text-xs text-slate-500">
              {lang === 'bm' ? 'Untuk pelan yang sama' : 'For the exact same plan'}
            </div>
          </div>

          <div className="space-y-1">
            <div className="editorial-kicker">
              {viewMode === 'now'
                ? lang === 'bm'
                  ? 'JIMAT BULANAN'
                  : 'MONTHLY SAVINGS'
                : lang === 'bm'
                ? 'TAMBAHAN BULANAN'
                : 'EXTRA MONTHLY COST'}
            </div>
            <div
              className={`font-editorial text-4xl sm:text-5xl leading-none ${
                viewMode === 'now' ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {viewMode === 'now' ? '-' : '+'}
              {formatRM(extraMonthly)}
              <span className="font-sans text-xs font-semibold text-slate-500">
                /{lang === 'bm' ? 'bln' : 'mo'}
              </span>
            </div>
            <div className="text-xs text-slate-500">
              {viewMode === 'now'
                ? lang === 'bm'
                  ? `${percentHigher}% lebih rendah setiap bulan`
                  : `${percentHigher}% lower every month`
                : lang === 'bm'
                ? `+${percentHigher}% lebih mahal setiap bulan`
                : `+${percentHigher}% higher every month`}
            </div>
          </div>

          <div className="space-y-1">
            <div className="editorial-kicker">
              {viewMode === 'now'
                ? lang === 'bm'
                  ? 'DILINDUNGI AWAL'
                  : 'PROTECTED IMMEDIATELY'
                : lang === 'bm'
                ? 'TAHUN TANPA PERISAI'
                : 'YEARS UNPROTECTED'}
            </div>
            <div
              className={`font-editorial text-4xl sm:text-5xl leading-none ${
                viewMode === 'now' ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {viewMode === 'now' ? '+' : ''}
              {state.delayYears}{' '}
              <span className="font-sans text-xs font-semibold text-slate-500">
                {lang === 'bm' ? 'thn' : 'yrs'}
              </span>
            </div>
            <div className="text-xs text-slate-500">
              {viewMode === 'now'
                ? lang === 'bm'
                  ? 'Kunci kesihatan hari ini'
                  : 'Healthy rate locked in'
                : lang === 'bm'
                ? 'Risiko perubahan kesihatan'
                : 'Health may change first'}
            </div>
          </div>
        </div>

        {/* Open-Canvas Glowing Coin Stacks (Zero Heavy Boxes!) */}
        <div className="grid grid-cols-3 gap-6 py-4 border-b border-slate-200/80">
          {coinStacks.map((m, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-3">
              <div className="space-y-0.5">
                <div className={`editorial-kicker ${m.accentText}`}>{m.label}</div>
                <div className="text-xs text-slate-500">{m.ageLabel}</div>
              </div>

              <div className="h-32 flex flex-col justify-end items-center">
                <div className="w-16 sm:w-20 flex flex-col-reverse items-center gap-1">
                  {Array.from({ length: m.coins }).map((_, cIdx) => (
                    <div
                      key={cIdx}
                      className={`w-full h-2 rounded-full border coin-orb-glow ${m.coinColor}`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-0.5">
                <div className="font-editorial text-2xl sm:text-3xl text-slate-900 leading-none">
                  ~{formatShortRM(m.total20)}
                </div>
                <div className="text-[11px] text-slate-500">
                  ~{formatRM(m.monthly)}/{lang === 'bm' ? 'bln' : 'mo'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Minimalist 3-Icon Health Gate (No Boxes) */}
        <div className="grid grid-cols-3 gap-4 text-center text-xs">
          <div className="space-y-1">
            <ShieldCheck className="w-5 h-5 text-emerald-400 mx-auto" />
            <div className="font-semibold text-slate-900">
              {lang === 'bm' ? 'Sihat' : 'Healthy'}
            </div>
            <div className="text-[11px] text-slate-500">
              {lang === 'bm' ? 'Kadar terendah' : 'Lowest rate'}
            </div>
          </div>
          <div className="space-y-1">
            <Stethoscope className="w-5 h-5 text-amber-400 mx-auto" />
            <div className="font-semibold text-slate-900">
              {lang === 'bm' ? 'Rekod Klinik' : 'Minor Record'}
            </div>
            <div className="text-[11px] text-slate-500">
              {lang === 'bm' ? 'Semakan tambahan' : 'Extra checks'}
            </div>
          </div>
          <div className="space-y-1">
            <Lock className="w-5 h-5 text-rose-400 mx-auto" />
            <div className="font-semibold text-slate-900">
              {lang === 'bm' ? 'Diagnosis' : 'Diagnosed'}
            </div>
            <div className="text-[11px] text-slate-500">
              {lang === 'bm' ? 'Pilihan terhad' : 'Limited options'}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Borderless Controls Below Visual — Matching Medical Shield! */}
      <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
              {lang === 'bm' ? 'Pilih Matlamat Perlindungan' : 'Select Protection Goal'}
            </div>
            <div className="flex flex-wrap gap-2">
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
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      active ? 'editorial-chip editorial-chip-active' : 'editorial-chip'
                    }`}
                  >
                    {lang === 'bm' ? sc.labelBm : sc.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
              {lang === 'bm' ? 'Jika Tunggu Sebelum Mula' : 'If You Wait Before Starting'}
            </div>
            <div className="flex flex-wrap gap-2">
              {[2, 5, 10].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onChange({ ...state, delayYears: d })}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    state.delayYears === d
                      ? 'editorial-chip editorial-chip-active'
                      : 'editorial-chip'
                  }`}
                >
                  {lang === 'bm' ? `Tunggu ${d} thn` : `Wait ${d} yrs`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
                {lang === 'bm' ? 'Umur Hari Ini' : 'Age Today'}
              </span>
              <span className="font-semibold text-primary-token">
                {state.currentAge === 0
                  ? lang === 'bm'
                    ? '0 (Bayi)'
                    : '0 (Newborn)'
                  : `${state.currentAge} ${lang === 'bm' ? 'thn' : 'yrs'}`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={65}
              step={1}
              value={state.currentAge}
              onChange={(e) =>
                onChange({ ...state, currentAge: Number(e.target.value) })
              }
              className={`w-full ${sliderClass}`}
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>0</span>
              <span>65</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
                {lang === 'bm' ? 'Jumlah Perlindungan' : 'Protection Amount'}
              </span>
              <span className="font-semibold text-primary-token">
                {formatRM(state.targetCoverage)}
              </span>
            </div>
            <input
              type="range"
              min={50000}
              max={2000000}
              step={50000}
              value={Math.min(2000000, Math.max(50000, state.targetCoverage))}
              onChange={(e) =>
                onChange({ ...state, targetCoverage: Number(e.target.value) })
              }
              className={`w-full ${sliderClass}`}
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>RM 50k</span>
              <span>RM 2M</span>
            </div>
          </div>
        </div>
      </div>

      {!isClientView && (
        <ActionBar
          lang={lang}
          summaryText={summaryText}
          captureRef={captureRef}
          pngFilename={`ProtectionGuide-${planMode}-CostOfWaiting.png`}
          isClientView={isClientView}
          advisorWhatsapp={advisorWhatsapp}
          onCopyClientLink={onCopyClientLink}
        />
      )}
    </div>
  );
};
