import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Home,
  Lock,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { IncomeCalcState, Language, PlanMode } from '../../types';
import { getTerm } from '../../data/translations';
import { formatRM } from '../../utils/formatters';
import { ActionBar } from '../ActionBar';

interface Props {
  state: IncomeCalcState;
  onChange: (next: IncomeCalcState) => void;
  planMode: PlanMode;
  lang: Language;
  isClientView: boolean;
  advisorName: string;
  advisorWhatsapp: string;
  onCopyClientLink: () => void;
}

const HOUSEHOLD_SCENARIOS = [
  {
    labelEn: 'Young Working Adult',
    labelBm: 'Dewasa Bekerja',
    monthlyIncome: 4000,
    monthlyExpenses: 2500,
    yearsToProtect: 5,
    existingCoverage: 50000,
    liquidSavings: 10000,
  },
  {
    labelEn: 'Supporting Parents',
    labelBm: 'Bantu Ibu Bapa',
    monthlyIncome: 6000,
    monthlyExpenses: 4000,
    yearsToProtect: 10,
    existingCoverage: 100000,
    liquidSavings: 20000,
  },
  {
    labelEn: 'Young Family + Home',
    labelBm: 'Keluarga + Rumah',
    monthlyIncome: 8500,
    monthlyExpenses: 6000,
    yearsToProtect: 10,
    existingCoverage: 150000,
    liquidSavings: 30000,
  },
  {
    labelEn: 'Main Breadwinner',
    labelBm: 'Ketua Keluarga',
    monthlyIncome: 15000,
    monthlyExpenses: 10000,
    yearsToProtect: 12,
    existingCoverage: 250000,
    liquidSavings: 60000,
  },
];

export const IncomeHibahCalc: React.FC<Props> = ({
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
  const [withHibahShield, setWithHibahShield] = useState(false);
  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const sliderClass = isTakaful ? 'takaful-slider' : 'life-slider';

  const totalNeed = state.monthlyExpenses * 12 * state.yearsToProtect;
  const totalResources = state.existingCoverage + state.liquidSavings;
  const protectionGap = Math.max(0, totalNeed - totalResources);
  const effectiveResources = withHibahShield ? totalNeed : totalResources;
  const effectiveGap = withHibahShield ? 0 : protectionGap;
  const runwayMonths =
    state.monthlyExpenses > 0
      ? Math.floor(effectiveResources / state.monthlyExpenses)
      : 0;
  const runwayYears = withHibahShield
    ? state.yearsToProtect.toFixed(1)
    : (runwayMonths / 12).toFixed(1);
  const coveredPct = withHibahShield
    ? 100
    : totalNeed > 0
    ? Math.min(100, Math.round((totalResources / totalNeed) * 100))
    : 100;
  const uncoveredMonths = withHibahShield
    ? 0
    : Math.max(0, state.yearsToProtect * 12 - runwayMonths);
  const uncoveredYears = (uncoveredMonths / 12).toFixed(1);

  const billHome = Math.round(state.monthlyExpenses * 0.45);
  const billLiving = Math.round(state.monthlyExpenses * 0.35);
  const billFamily = Math.max(0, state.monthlyExpenses - billHome - billLiving);

  const summaryText =
    lang === 'bm'
      ? `*Ringkasan ${term.estateAction} & Aliran Tunai Keluarga*\n` +
        `• Komitmen Bulanan: ${formatRM(state.monthlyExpenses)} × ${state.yearsToProtect} tahun = ${formatRM(totalNeed)}\n` +
        `• Dana Sedia Ada: ${formatRM(totalResources)} (bertahan ~${(Math.floor(totalResources / Math.max(1, state.monthlyExpenses)) / 12).toFixed(1)} thn)\n` +
        `• *Jurang Perlindungan: ${formatRM(protectionGap)}*\n\n` +
        `_Ilustrasi visual oleh ${advisorName || 'Perunding Anda'}._`
      : `*${term.estateAction} & Family Cashflow Summary*\n` +
        `• Monthly Expenses: ${formatRM(state.monthlyExpenses)} × ${state.yearsToProtect} yrs = ${formatRM(totalNeed)}\n` +
        `• Current Cover + Savings: ${formatRM(totalResources)}\n` +
        `• *Protection Gap: ${formatRM(protectionGap)}*\n\n` +
        `_Visual guide prepared by ${advisorName || 'Your Advisor'}._`;

  return (
    <div className="space-y-8">
      {/* Visual Hero Output — Exact Same Open Editorial Canvas as Medical Shield */}
      <div ref={captureRef} className="space-y-7">
        {/* Top Row: Interactive Before vs After Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full glass-nav-pill p-1">
            <button
              type="button"
              onClick={() => setWithHibahShield(false)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                !withHibahShield
                  ? 'btn-editorial-cta'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              {lang === 'bm' ? 'Keadaan Semasa' : 'Current Setup'}
            </button>
            <button
              type="button"
              onClick={() => setWithHibahShield(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                withHibahShield
                  ? 'btn-editorial-cta'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? `Dengan ${term.estateAction}`
                : `With ${term.estateAction}`}
            </button>
          </div>

          <span className="editorial-kicker">
            {coveredPct}% {lang === 'bm' ? 'TERLINDUNG' : 'COVERED'}
          </span>
        </div>

        {/* Big Clay-Style Editorial KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-slate-200/80">
          <div className="space-y-1">
            <div className="editorial-kicker">
              {lang === 'bm' ? 'JURANG PERLINDUNGAN' : 'PROTECTION GAP'}
            </div>
            <div
              className={`font-editorial text-4xl sm:text-5xl leading-none ${
                effectiveGap === 0 ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {formatRM(effectiveGap)}
            </div>
            <div className="text-xs text-slate-500">
              {effectiveGap === 0
                ? lang === 'bm'
                  ? '100% dilindungi'
                  : '100% protected'
                : lang === 'bm'
                ? `Cadangan ${term.estateAction}`
                : `Suggested ${term.estateAction}`}
            </div>
          </div>

          <div className="space-y-1">
            <div className="editorial-kicker">
              {lang === 'bm' ? 'TEMPOH BERTAHAN' : 'FAMILY RUNWAY'}
            </div>
            <div className="font-editorial text-4xl sm:text-5xl text-slate-900 leading-none">
              {runwayYears}{' '}
              <span className="font-sans text-xs font-semibold text-slate-500">
                {lang === 'bm' ? 'thn' : 'yrs'}
              </span>
            </div>
            <div className="text-xs text-slate-500">
              {runwayMonths} {lang === 'bm' ? 'bulan komitmen' : 'months of bills'}
            </div>
          </div>

          <div className="space-y-1">
            <div className="editorial-kicker">
              {lang === 'bm' ? 'SASARAN KELUARGA' : 'TOTAL FAMILY NEED'}
            </div>
            <div className="font-editorial text-4xl sm:text-5xl text-slate-900 leading-none">
              {formatRM(totalNeed)}
            </div>
            <div className="text-xs text-slate-500">
              {formatRM(state.monthlyExpenses)} × {state.yearsToProtect}{' '}
              {lang === 'bm' ? 'thn' : 'yrs'}
            </div>
          </div>
        </div>

        {/* Open-Canvas Runway Bar (No Heavy Box) */}
        <div className="space-y-2.5">
          <div className="flex justify-between items-baseline text-xs">
            <span className="font-medium text-slate-700">
              {effectiveGap === 0
                ? lang === 'bm'
                  ? `Semua ${state.yearsToProtect} tahun bil keluarga terjamin penuh`
                  : `All ${state.yearsToProtect} years of household bills stay covered`
                : lang === 'bm'
                ? `${runwayYears} thn tersedia · ${uncoveredYears} thn masih terdedah`
                : `${runwayYears} yrs covered · ${uncoveredYears} yrs left exposed`}
            </span>
            <span className="text-slate-500">
              {formatRM(effectiveResources)} / {formatRM(totalNeed)}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-amber-400/25 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${coveredPct}%` }}
            />
          </div>
        </div>

        {/* Hairline-Separated Monthly Bills Breakdown (Zero Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-t border-b border-slate-200/80">
          {[
            {
              Icon: Home,
              title: lang === 'bm' ? 'Rumah & Utiliti' : 'Home & Utilities',
              amt: billHome,
              sub: lang === 'bm' ? 'Ansuran, sewa, bil' : 'Mortgage, rent, utilities',
            },
            {
              Icon: ShoppingBag,
              title: lang === 'bm' ? 'Makan & Harian' : 'Groceries & Living',
              amt: billLiving,
              sub: lang === 'bm' ? 'Dapur, petrol, harian' : 'Food, transport, daily',
            },
            {
              Icon: GraduationCap,
              title: lang === 'bm' ? 'Keluarga & Pinjaman' : 'Family & Loans',
              amt: billFamily,
              sub: lang === 'bm' ? 'Ibu bapa, anak, kereta' : 'Parents, kids, loans',
            },
          ].map(({ Icon, title, amt, sub }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon
                className={`w-4 h-4 shrink-0 mt-1 ${
                  effectiveGap === 0 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              />
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-900">{title}</div>
                <div
                  className={`font-editorial text-2xl leading-tight ${
                    effectiveGap === 0 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  ~{formatRM(amt)}
                  <span className="font-sans text-[11px] text-slate-500">
                    /{lang === 'bm' ? 'bln' : 'mo'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  {effectiveGap === 0
                    ? lang === 'bm'
                      ? '✓ Terlindung penuh'
                      : '✓ Fully covered'
                    : sub}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Hairline 2-Column Faraid / Frozen Estate vs Hibah Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-rose-400">
              <Clock className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? isTakaful
                  ? 'Tanpa Hibah · Dibekukan 6–24+ bulan'
                  : 'Tanpa Penamaan · Probet 6–24+ bulan'
                : isTakaful
                ? 'Without Hibah · Frozen 6–24+ months'
                : 'Without Nomination · Probate 6–24+ months'}
            </div>
            <p className="text-slate-500 leading-relaxed">
              {lang === 'bm'
                ? 'Akaun bank & aset dibekukan semasa proses pusaka sedangkan bil bulanan keluarga terus berjalan.'
                : 'Bank accounts & assets freeze during estate settlement while monthly family bills continue.'}
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? `${term.estateAction} · Tunai terus 14–30 hari bekerja`
                : `${term.estateAction} · Direct cash in 14–30 working days`}
            </div>
            <p className="text-slate-500 leading-relaxed">
              {lang === 'bm'
                ? 'Dibayar terus kepada orang tersayang tanpa beku — menjaga aliran tunai keluarga serta-merta.'
                : 'Paid directly to your chosen loved ones without estate freeze delays — immediate cashflow.'}
            </p>
          </div>
        </div>
      </div>

      {/* Minimal Borderless Controls Below Visual — Matching Medical Shield! */}
      <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Household Scenario Chips */}
        <div className="space-y-4">
          <div className="space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
              {lang === 'bm' ? 'Pilih Situasi Isi Rumah' : 'Select Household Scenario'}
            </div>
            <div className="flex flex-wrap gap-2">
              {HOUSEHOLD_SCENARIOS.map((sc) => {
                const active =
                  state.monthlyIncome === sc.monthlyIncome &&
                  state.monthlyExpenses === sc.monthlyExpenses;
                return (
                  <button
                    key={sc.labelEn}
                    type="button"
                    onClick={() =>
                      onChange({
                        monthlyIncome: sc.monthlyIncome,
                        monthlyExpenses: sc.monthlyExpenses,
                        yearsToProtect: sc.yearsToProtect,
                        existingCoverage: sc.existingCoverage,
                        liquidSavings: sc.liquidSavings,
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

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
                {lang === 'bm' ? 'Komitmen Bulanan' : 'Monthly Expenses'}
              </span>
              <span className="font-semibold text-primary-token">
                {formatRM(state.monthlyExpenses)}
              </span>
            </div>
            <input
              type="range"
              min={1000}
              max={25000}
              step={250}
              value={state.monthlyExpenses}
              onChange={(e) =>
                onChange({ ...state, monthlyExpenses: Number(e.target.value) })
              }
              className={`w-full ${sliderClass}`}
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>RM 1k</span>
              <span>RM 25k</span>
            </div>
          </div>
        </div>

        {/* Fine-Tune Sliders */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
                {lang === 'bm' ? 'Tempoh Perlindungan' : 'Years to Protect'}
              </span>
              <span className="font-semibold text-primary-token">
                {state.yearsToProtect} {lang === 'bm' ? 'thn' : 'yrs'}
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={20}
              step={1}
              value={state.yearsToProtect}
              onChange={(e) =>
                onChange({ ...state, yearsToProtect: Number(e.target.value) })
              }
              className={`w-full ${sliderClass}`}
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>3 {lang === 'bm' ? 'thn' : 'yrs'}</span>
              <span>20 {lang === 'bm' ? 'thn' : 'yrs'}</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900">
                {lang === 'bm'
                  ? 'Perlindungan + Simpanan Sedia Ada'
                  : 'Existing Cover + Cash Savings'}
              </span>
              <span className="font-semibold text-primary-token">
                {formatRM(totalResources)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1000000}
              step={25000}
              value={state.existingCoverage}
              onChange={(e) =>
                onChange({ ...state, existingCoverage: Number(e.target.value) })
              }
              className={`w-full ${sliderClass}`}
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>RM 0</span>
              <span>RM 1M</span>
            </div>
          </div>
        </div>
      </div>

      {!isClientView && (
        <ActionBar
          lang={lang}
          summaryText={summaryText}
          captureRef={captureRef}
          pngFilename={`ProtectionGuide-${planMode}-IncomeGap.png`}
          isClientView={isClientView}
          advisorWhatsapp={advisorWhatsapp}
          onCopyClientLink={onCopyClientLink}
        />
      )}
    </div>
  );
};
