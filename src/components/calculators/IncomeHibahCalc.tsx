import React, { useRef } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { IncomeCalcState, Language, PlanMode } from '../../types';
import { getTerm } from '../../data/translations';
import { formatRM, formatShortRM } from '../../utils/formatters';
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
    emoji: '🧑',
    labelEn: 'Young Working Adult',
    labelBm: 'Dewasa Bekerja (Bujang)',
    subEn: 'RM 4k income • RM 2.5k bills',
    subBm: 'Gaji RM 4k • Bil RM 2.5k',
    monthlyIncome: 4000,
    monthlyExpenses: 2500,
    yearsToProtect: 5,
    existingCoverage: 50000,
    liquidSavings: 10000,
  },
  {
    emoji: '🏡',
    labelEn: 'Supporting Parents',
    labelBm: 'Bantu Ibu Bapa',
    subEn: 'RM 6k income • RM 4k bills',
    subBm: 'Gaji RM 6k • Bil RM 4k',
    monthlyIncome: 6000,
    monthlyExpenses: 4000,
    yearsToProtect: 10,
    existingCoverage: 100000,
    liquidSavings: 20000,
  },
  {
    emoji: '👨‍👩‍👧',
    labelEn: 'Young Family + Home',
    labelBm: 'Keluarga Muda + Rumah',
    subEn: 'RM 8.5k income • RM 6k bills',
    subBm: 'Gaji RM 8.5k • Bil RM 6k',
    monthlyIncome: 8500,
    monthlyExpenses: 6000,
    yearsToProtect: 10,
    existingCoverage: 150000,
    liquidSavings: 30000,
  },
  {
    emoji: '💼',
    labelEn: 'Main Breadwinner',
    labelBm: 'Ketua Keluarga Utama',
    subEn: 'RM 15k income • RM 10k bills',
    subBm: 'Gaji RM 15k • Bil RM 10k',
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
  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const sliderClass = isTakaful ? 'takaful-slider' : 'life-slider';

  const totalNeed = state.monthlyExpenses * 12 * state.yearsToProtect;
  const totalResources = state.existingCoverage + state.liquidSavings;
  const protectionGap = Math.max(0, totalNeed - totalResources);
  const runwayMonths =
    state.monthlyExpenses > 0
      ? Math.floor(totalResources / state.monthlyExpenses)
      : 0;
  const runwayYears = (runwayMonths / 12).toFixed(1);
  const recommendedMinBudget = Math.round(state.monthlyIncome * 0.05);
  const recommendedMaxBudget = Math.round(state.monthlyIncome * 0.1);

  const chartData = [
    {
      name: lang === 'bm' ? 'Keperluan Keluarga' : 'Family Need',
      value: totalNeed,
      color: '#0f172a',
    },
    {
      name: lang === 'bm' ? 'Dana Sedia Ada' : 'Current Cover + Savings',
      value: totalResources,
      color: isTakaful ? '#059669' : '#2563eb',
    },
    {
      name: lang === 'bm' ? 'Jurang Perlindungan' : 'Protection Gap',
      value: protectionGap,
      color: '#e11d48',
    },
  ];

  const summaryText =
    lang === 'bm'
      ? `*Ringkasan Analisis ${term.estateAction} & Jurang Pendapatan*\n` +
        `• Pendapatan Bulanan: ${formatRM(state.monthlyIncome)}\n` +
        `• Komitmen Keluarga: ${formatRM(state.monthlyExpenses)} / bulan\n` +
        `• Tempoh Perlindungan: ${state.yearsToProtect} tahun\n` +
        `• Jumlah Keperluan Keluarga: ${formatRM(totalNeed)}\n` +
        `• Perlindungan & Simpanan Sedia Ada: ${formatRM(totalResources)} (bertahan ~${runwayYears} tahun)\n` +
        `• *Jurang Perlindungan Disyorkan: ${formatRM(protectionGap)}*\n` +
        `• Cadangan Bajet Selesa (5–10% gaji): ${formatRM(recommendedMinBudget)} – ${formatRM(recommendedMaxBudget)} / bulan\n\n` +
        `_Ilustrasi pendidikan oleh ${advisorName || 'Perunding Anda'}._`
      : `*${term.estateAction} & Income Protection Gap Summary*\n` +
        `• Monthly Income: ${formatRM(state.monthlyIncome)}\n` +
        `• Monthly Family Expenses: ${formatRM(state.monthlyExpenses)} / mo\n` +
        `• Protection Horizon: ${state.yearsToProtect} years\n` +
        `• Total Family Need: ${formatRM(totalNeed)}\n` +
        `• Current Coverage & Savings: ${formatRM(totalResources)} (lasts ~${runwayYears} yrs)\n` +
        `• *Recommended Protection Gap: ${formatRM(protectionGap)}*\n` +
        `• Comfort Budget Benchmark (5–10% income): ${formatRM(recommendedMinBudget)} – ${formatRM(recommendedMaxBudget)} / mo\n\n` +
        `_Educational illustration prepared by ${advisorName || 'Your Advisor'}._`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Controls */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'bm'
                ? `Kalkulator ${term.estateAction} & Gantian Gaji`
                : `${term.estateAction} & Income Replacement`}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {lang === 'bm'
                ? 'Pilih situasi yang paling dekat dengan anda (atau laras angka sendiri) untuk lihat berapa lama keluarga mampu bertahan.'
                : 'Pick the closest household scenario below (or fine-tune) to see how long monthly bills stay covered if income stops.'}
            </p>
          </div>

          {/* Real-Life Household Scenarios */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
              {lang === 'bm'
                ? 'Pilih Situasi Isi Rumah'
                : 'Pick a Real-Life Household Scenario'}
            </div>
            <div className="grid grid-cols-2 gap-2">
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
            {/* Monthly Income */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm' ? 'Gaji / Pendapatan Bulanan' : 'Monthly Income'}
                </label>
                <span className="font-bold text-slate-900">
                  {formatRM(state.monthlyIncome)}
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={30000}
                step={500}
                value={state.monthlyIncome}
                onChange={(e) =>
                  onChange({ ...state, monthlyIncome: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>

            {/* Monthly Family Expenses */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Perbelanjaan & Komitmen Bulanan'
                    : 'Monthly Household Expenses'}
                </label>
                <span className="font-bold text-slate-900">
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
            </div>

            {/* Years to Protect */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Tempoh Gantian Pendapatan'
                    : 'Years of Income Protection'}
                </label>
                <span className="font-bold text-slate-900">
                  {state.yearsToProtect} {lang === 'bm' ? 'tahun' : 'years'}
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
            </div>

            {/* Existing Coverage */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? `Perlindungan ${term.productLabel} Sedia Ada`
                    : `Existing ${term.productLabel} Coverage`}
                </label>
                <span className="font-bold text-slate-900">
                  {formatRM(state.existingCoverage)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1000000}
                step={25000}
                value={state.existingCoverage}
                onChange={(e) =>
                  onChange({
                    ...state,
                    existingCoverage: Number(e.target.value),
                  })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>

            {/* Liquid Savings */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Simpanan Tunai Mudah Cair (ASB / Bank)'
                    : 'Liquid Cash Savings (Bank / FD)'}
                </label>
                <span className="font-bold text-slate-900">
                  {formatRM(state.liquidSavings)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={500000}
                step={10000}
                value={state.liquidSavings}
                onChange={(e) =>
                  onChange({ ...state, liquidSavings: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>
          </div>

          {/* Comfort Budget Box */}
          <div className="rounded-xl bg-slate-50 border border-accent-token p-3.5 flex items-start gap-3">
            <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-accent-token" />
            <div className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-900">
                {lang === 'bm'
                  ? 'Panduan Bajet Selesa (5%–10% gaji): '
                  : 'Comfort Budget Rule (5%–10% of income): '}
              </span>
              <span className="font-bold text-slate-900">
                {formatRM(recommendedMinBudget)} – {formatRM(recommendedMaxBudget)}
              </span>
              /{lang === 'bm' ? 'bln' : 'mo'}.{' '}
              {lang === 'bm'
                ? 'Perlindungan baik melindungi gaji tanpa membebankan bajet bulanan.'
                : 'Good protection shields 100% of your income without straining cashflow.'}
            </div>
          </div>
        </div>

        {/* Right Visual Output Card (Captured for PNG) */}
        <div
          ref={captureRef}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-5"
        >
          {/* Top KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-rose-50/80 border border-rose-200/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                {lang === 'bm' ? 'Jurang Perlindungan' : 'Protection Gap'}
              </div>
              <div className="text-2xl font-extrabold text-rose-700 mt-1">
                {formatRM(protectionGap)}
              </div>
              <div className="text-xs text-rose-600/90 mt-1">
                {protectionGap === 0
                  ? lang === 'bm'
                    ? 'Sasaran tercapai!'
                    : 'Target fully covered!'
                  : lang === 'bm'
                  ? `Cadangan ${term.estateAction}`
                  : `Suggested ${term.estateAction}`}
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {lang === 'bm' ? 'Tempoh Bertahan Kini' : 'Current Family Runway'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1 flex items-baseline gap-1.5">
                {runwayYears}
                <span className="text-sm font-semibold text-slate-500">
                  {lang === 'bm' ? 'tahun' : 'yrs'}
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                ({runwayMonths} {lang === 'bm' ? 'bulan komitmen' : 'months of expenses'})
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {lang === 'bm' ? 'Sasaran Dana Keluarga' : 'Total Family Need'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {formatRM(totalNeed)}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {formatRM(state.monthlyExpenses)} × {state.yearsToProtect}{' '}
                {lang === 'bm' ? 'thn' : 'yrs'}
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 12, right: 12, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => formatShortRM(v)}
                  tick={{ fill: '#64748b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={68}
                />
                <Tooltip
                  formatter={(value) => [formatRM(Number(value)), '']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 8px 24px rgba(15,23,42,0.08)',
                  }}
                />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} maxBarSize={68}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Hibah vs Frozen Estate / Nomination vs Probate Visual */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                {term.estateTitle}
              </h3>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full badge-accent">
                {term.badge}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-white border border-rose-200/80 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-rose-700">
                  <Lock className="w-3.5 h-3.5" />
                  {lang === 'bm'
                    ? isTakaful
                      ? 'Akaun Bank & Harta Tanpa Hibah'
                      : 'Harta & Akaun Tanpa Penamaan'
                    : isTakaful
                    ? 'Bank Accounts & Assets Without Hibah'
                    : 'Assets & Bank Accounts Without Nomination'}
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {lang === 'bm'
                    ? isTakaful
                      ? 'Dibekukan serta-merta apabila berlaku kematian. Proses tuntutan pusaka & Faraid boleh mengambil masa 6–24+ bulan sementara bil keluarga tetap berjalan.'
                      : 'Dibekukan serta-merta. Proses surat kuasa & probet boleh memakan masa 6–24+ bulan sedangkan komitmen keluarga berjalan setiap bulan.'
                    : isTakaful
                    ? 'Frozen immediately upon passing. Estate administration & Faraid distribution can take 6–24+ months while monthly bills continue.'
                    : 'Frozen immediately upon passing. Probate & Letters of Administration can take 6–24+ months while family bills continue.'}
                </p>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                  <Clock className="w-3 h-3" />
                  {lang === 'bm' ? '6–24+ bulan dibekukan' : '6–24+ months frozen'}
                </div>
              </div>

              <div className="rounded-lg bg-white border border-emerald-200/80 p-3 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {lang === 'bm'
                    ? isTakaful
                      ? 'Pampasan Hibah Takaful (Terus ke Waris)'
                      : 'Penamaan / Amanah Polisi Hayat'
                    : isTakaful
                    ? 'Hibah Takaful Payout (Direct to Loved Ones)'
                    : 'Nominated / Trust Life Payout'}
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {lang === 'bm'
                    ? isTakaful
                      ? 'Tidak dibekukan & tidak melalui Faraid. Dibayar terus kepada penama Hibah (pasangan/anak) sebagai tunai segera untuk sara hidup.'
                      : 'Dibayar terus kepada penama/amanah tanpa menunggu proses probet yang panjang — memberi tunai segera kepada keluarga.'
                    : isTakaful
                    ? 'Bypasses frozen estate & Faraid delays. Paid directly to your named Hibah beneficiary (spouse/children) as immediate cashflow.'
                    : 'Paid directly to nominated beneficiaries / trust without lengthy probate delays — giving immediate liquidity to your family.'}
                </p>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <AlertTriangle className="w-3 h-3" />
                  {lang === 'bm'
                    ? 'Tunai segera (biasanya 14–30 hari bekerja)'
                    : 'Fast cash liquidity (typically 14–30 working days)'}
                </div>
              </div>
            </div>
          </div>

          <ActionBar
            lang={lang}
            summaryText={summaryText}
            captureRef={captureRef}
            pngFilename={`AdvisorKit-${planMode}-IncomeGap.png`}
            isClientView={isClientView}
            advisorWhatsapp={advisorWhatsapp}
            onCopyClientLink={onCopyClientLink}
          />
        </div>
      </div>
    </div>
  );
};
