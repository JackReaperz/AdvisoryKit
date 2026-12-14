import React, { useRef } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Building2, CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { Language, MedicalCalcState, PlanMode } from '../../types';
import { getTerm } from '../../data/translations';
import { formatRM, formatShortRM } from '../../utils/formatters';
import { ActionBar } from '../ActionBar';

interface Props {
  state: MedicalCalcState;
  onChange: (next: MedicalCalcState) => void;
  planMode: PlanMode;
  lang: Language;
  isClientView: boolean;
  advisorName: string;
  advisorWhatsapp: string;
  onCopyClientLink: () => void;
}

const PROCEDURE_PRESETS = [
  { emoji: '🦴', labelEn: 'Appendicitis / Minor', labelBm: 'Apendiks / Kecil', cost: 25000 },
  { emoji: '🏥', labelEn: 'Slipped Disc / Ortho', labelBm: 'Tulang / Slipped Disc', cost: 55000 },
  { emoji: '❤️', labelEn: 'Heart Bypass', labelBm: 'Pembedahan Jantung', cost: 90000 },
  { emoji: '🧠', labelEn: 'Stroke + Rehab', labelBm: 'Strok + Pemulihan', cost: 120000 },
  { emoji: '🎗️', labelEn: 'Cancer Treatment', labelBm: 'Rawatan Kanser', cost: 180000 },
  { emoji: '🧬', labelEn: 'Major ICU / Organ', labelBm: 'ICU / Rawatan Kritikal', cost: 250000 },
];

export const MedicalInflationCalc: React.FC<Props> = ({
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

  const rate = state.inflationRate / 100;
  const chartData = Array.from({ length: state.yearsHorizon + 1 }, (_, i) => {
    const projected = Math.round(state.currentProcedureCost * Math.pow(1 + rate, i));
    return {
      year: i === 0 ? (lang === 'bm' ? 'Kini' : 'Now') : `+${i}y`,
      age: state.currentAge + i,
      cost: projected,
      companyLimit: state.companyLimit,
    };
  });

  const futureCost = chartData[chartData.length - 1].cost;
  const outOfPocketGap = Math.max(0, futureCost - state.companyLimit);
  const yearExceeded = chartData.findIndex((d) => d.cost > state.companyLimit);

  const summaryText =
    lang === 'bm'
      ? `*Ringkasan Inflasi Perubatan & Realiti Kad Syarikat*\n` +
        `• Kos Rawatan Hari Ini: ${formatRM(state.currentProcedureCost)}\n` +
        `• Kadar Inflasi Perubatan Malaysia: ${state.inflationRate}% setahun\n` +
        `• Anggaran Kos Dalam ${state.yearsHorizon} Tahun (Umur ${state.currentAge + state.yearsHorizon}): *${formatRM(futureCost)}*\n` +
        `• Had Tahunan Kad Syarikat: ${formatRM(state.companyLimit)}\n` +
        `• *Kekurangan (Bayar Sendiri): ${formatRM(outOfPocketGap)}*\n` +
        `• Ingatan Penting: Kad syarikat tamat apabila berhenti kerja atau bersara.\n\n` +
        `_Ilustrasi pendidikan (${term.productLabel}) oleh ${advisorName || 'Perunding Anda'}._`
      : `*Medical Inflation & Company Card Reality Check*\n` +
        `• Today's Procedure Cost: ${formatRM(state.currentProcedureCost)}\n` +
        `• Malaysia Medical Inflation Rate: ${state.inflationRate}% p.a.\n` +
        `• Projected Cost in ${state.yearsHorizon} Years (Age ${state.currentAge + state.yearsHorizon}): *${formatRM(futureCost)}*\n` +
        `• Company Medical Card Annual Limit: ${formatRM(state.companyLimit)}\n` +
        `• *Potential Out-of-Pocket Shortfall: ${formatRM(outOfPocketGap)}*\n` +
        `• Key Risk: Company coverage ends upon resignation or retirement.\n\n` +
        `_Educational illustration (${term.productLabel}) prepared by ${advisorName || 'Your Advisor'}._`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {lang === 'bm'
                ? 'Inflasi Perubatan & Kad Syarikat'
                : 'Medical Inflation & Company Card Reality'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {lang === 'bm'
                ? 'Tunjukkan bagaimana inflasi kos hospital 12–15% di Malaysia mengatasi had kad syarikat.'
                : 'Visualize how Malaysia’s 12–15% medical inflation outgrows typical company card limits.'}
            </p>
          </div>

          {/* Quick Cost Presets */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
              {lang === 'bm'
                ? 'Pilih Situasi Kos Hospital Swasta Malaysia'
                : 'Pick a Real Malaysia Private Hospital Scenario'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PROCEDURE_PRESETS.map((p) => {
                const active = state.currentProcedureCost === p.cost;
                return (
                  <button
                    key={p.cost}
                    type="button"
                    onClick={() =>
                      onChange({ ...state, currentProcedureCost: p.cost })
                    }
                    className={`rounded-xl border px-2.5 py-2 text-left transition ${
                      active
                        ? 'btn-primary border-primary-token shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-[11px] font-semibold leading-tight flex items-center gap-1">
                      <span>{p.emoji}</span>
                      <span>{lang === 'bm' ? p.labelBm : p.labelEn}</span>
                    </div>
                    <div
                      className={`text-xs font-bold mt-0.5 ${
                        active ? 'opacity-90' : 'text-accent-token'
                      }`}
                    >
                      {formatShortRM(p.cost)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {/* Procedure Cost */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm' ? 'Kos Rawatan Hari Ini' : "Today's Hospital Bill"}
                </label>
                <span className="font-bold text-slate-900">
                  {formatRM(state.currentProcedureCost)}
                </span>
              </div>
              <input
                type="range"
                min={20000}
                max={300000}
                step={10000}
                value={state.currentProcedureCost}
                onChange={(e) =>
                  onChange({
                    ...state,
                    currentProcedureCost: Number(e.target.value),
                  })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>

            {/* Inflation Rate */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Inflasi Perubatan Tahunan (MY: 12–15%)'
                    : 'Annual Medical Inflation (MY: 12–15%)'}
                </label>
                <span className="font-bold text-rose-600">
                  {state.inflationRate}% / {lang === 'bm' ? 'thn' : 'yr'}
                </span>
              </div>
              <input
                type="range"
                min={8}
                max={18}
                step={1}
                value={state.inflationRate}
                onChange={(e) =>
                  onChange({ ...state, inflationRate: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>

            {/* Company Medical Card Limit */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm'
                    ? 'Had Tahunan Kad Syarikat'
                    : 'Company Card Annual Limit'}
                </label>
                <span className="font-bold text-slate-900">
                  {formatRM(state.companyLimit)}
                </span>
              </div>
              <input
                type="range"
                min={20000}
                max={300000}
                step={10000}
                value={state.companyLimit}
                onChange={(e) =>
                  onChange({ ...state, companyLimit: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>

            {/* Horizon */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="font-medium text-slate-700">
                  {lang === 'bm' ? 'Tempoh Unjuran' : 'Projection Horizon'}
                </label>
                <span className="font-bold text-slate-900">
                  {state.yearsHorizon} {lang === 'bm' ? 'tahun' : 'years'} (
                  {lang === 'bm' ? 'Umur' : 'Age'}{' '}
                  {state.currentAge + state.yearsHorizon})
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={20}
                step={1}
                value={state.yearsHorizon}
                onChange={(e) =>
                  onChange({ ...state, yearsHorizon: Number(e.target.value) })
                }
                className={`w-full ${sliderClass}`}
              />
            </div>
          </div>
        </div>

        {/* Right Visual Output */}
        <div
          ref={captureRef}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-5"
        >
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-rose-50/80 border border-rose-200/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                {lang === 'bm'
                  ? `Anggaran Kos (+${state.yearsHorizon} Thn)`
                  : `Projected Bill (+${state.yearsHorizon} Yrs)`}
              </div>
              <div className="text-2xl font-extrabold text-rose-700 mt-1">
                {formatRM(futureCost)}
              </div>
              <div className="text-xs text-rose-600/90 mt-1">
                {(futureCost / state.currentProcedureCost).toFixed(1)}×{' '}
                {lang === 'bm' ? 'kos hari ini' : "today's cost"}
              </div>
            </div>

            <div className="rounded-xl bg-amber-50/80 border border-amber-200/70 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                {lang === 'bm' ? 'Perlu Bayar Sendiri' : 'Out-of-Pocket Gap'}
              </div>
              <div className="text-2xl font-extrabold text-amber-900 mt-1">
                {formatRM(outOfPocketGap)}
              </div>
              <div className="text-xs text-amber-800/90 mt-1">
                {yearExceeded >= 0
                  ? lang === 'bm'
                    ? `Melebihi had pada tahun ke-${yearExceeded}`
                    : `Exceeds limit in year ${yearExceeded}`
                  : lang === 'bm'
                  ? 'Dalam had buat masa ini'
                  : 'Within current limit'}
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {lang === 'bm' ? 'Had Kad Syarikat' : 'Company Card Limit'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {formatRM(state.companyLimit)}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {lang === 'bm' ? 'Tamat bila bersara/berhenti' : 'Ends at retirement/exit'}
              </div>
            </div>
          </div>

          {/* Area Chart */}
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 12, right: 16, left: 4, bottom: 4 }}
              >
                <defs>
                  <linearGradient id="medCostGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e11d48" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#e11d48" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#475569', fontSize: 11 }}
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
                  formatter={(value) => [formatRM(Number(value)), lang === 'bm' ? 'Anggaran Kos Hospital' : 'Projected Hospital Bill']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                />
                <ReferenceLine
                  y={state.companyLimit}
                  stroke="#0f172a"
                  strokeDasharray="5 5"
                  label={{
                    value:
                      lang === 'bm'
                        ? `Had Syarikat (${formatShortRM(state.companyLimit)})`
                        : `Company Limit (${formatShortRM(state.companyLimit)})`,
                    position: 'insideTopLeft',
                    fill: '#0f172a',
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="cost"
                  stroke="#e11d48"
                  strokeWidth={3}
                  fill="url(#medCostGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Company Card vs Personal Plan Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-rose-800">
                <Building2 className="w-4 h-4" />
                {lang === 'bm'
                  ? 'Risiko Kad Perubatan Syarikat'
                  : 'Company Medical Card Risks'}
              </div>
              <ul className="space-y-1.5 text-slate-700">
                <li className="flex items-start gap-1.5">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bm'
                      ? 'Tamat serta-merta bila berhenti kerja, dibuang kerja, atau bersara.'
                      : 'Stops immediately upon resignation, retrenchment, or retirement.'}
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bm'
                      ? 'Jika ada penyakit kronik sebelum bersara, sukar lulus pelan peribadi.'
                      : 'If a chronic illness develops first, getting personal cover later may be declined or excluded.'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <ShieldAlert className="w-4 h-4" />
                {lang === 'bm'
                  ? `Kelebihan Pelan Perubatan ${term.productLabel} Peribadi`
                  : `Personal ${term.productLabel} Medical Plan`}
              </div>
              <ul className="space-y-1.5 text-slate-700">
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bm'
                      ? 'Milik anda selamanya — ikut anda walaupun bertukar kerjaya atau bersara.'
                      : 'Yours for life — stays with you across job changes, business, and retirement.'}
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bm'
                      ? 'Had tahunan tinggi (RM1J+) & pilihan deduktibel rendah jika ada kad syarikat.'
                      : 'High annual limits (RM1M+) & deductible options to pair affordably with a company card.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <ActionBar
            lang={lang}
            summaryText={summaryText}
            captureRef={captureRef}
            pngFilename={`AdvisorKit-${planMode}-MedicalInflation.png`}
            isClientView={isClientView}
            advisorWhatsapp={advisorWhatsapp}
            onCopyClientLink={onCopyClientLink}
          />
        </div>
      </div>
    </div>
  );
};
