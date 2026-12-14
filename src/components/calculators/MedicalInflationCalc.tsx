import React, { useRef, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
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
  { emoji: '🦴', labelEn: 'Minor Surgery', labelBm: 'Pembedahan Kecil', cost: 25000 },
  { emoji: '🏥', labelEn: 'Slipped Disc', labelBm: 'Slipped Disc', cost: 55000 },
  { emoji: '❤️', labelEn: 'Heart Bypass', labelBm: 'Jantung', cost: 90000 },
  { emoji: '🧠', labelEn: 'Stroke + Rehab', labelBm: 'Strok + Rehab', cost: 120000 },
  { emoji: '🎗️', labelEn: 'Cancer Care', labelBm: 'Rawatan Kanser', cost: 180000 },
  { emoji: '🧬', labelEn: 'Major ICU', labelBm: 'ICU Kritikal', cost: 250000 },
];

const INFLATION_PRESETS = [
  {
    rate: 12,
    labelEn: '12% — LIAM Claims Trend',
    labelBm: '12% — Tren Tuntutan LIAM',
    subEn: 'MY insurance claims (2025: 12.3%)',
    subBm: 'Tuntutan insurans MY (2025: 12.3%)',
  },
  {
    rate: 14,
    labelEn: '14% — Malaysia Avg',
    labelBm: '14% — Purata Malaysia',
    subEn: 'Private specialist & hospital average',
    subBm: 'Purata hospital & pakar swasta',
  },
  {
    rate: 15,
    labelEn: '15% — WTW / Mercer MY',
    labelBm: '15% — WTW / Mercer MY',
    subEn: 'High private medical trend (2025–26)',
    subBm: 'Tren hospital swasta tinggi (2025–26)',
  },
];

const LOOKAHEAD_PRESETS = [5, 10, 15, 20];
const PERSONAL_SHIELD_LIMIT = 1_000_000;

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
  const [withPersonalShield, setWithPersonalShield] = useState(false);

  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const sliderClass = isTakaful ? 'takaful-slider' : 'life-slider';

  const effectiveRate = state.inflationRate < 12 ? 12 : state.inflationRate;
  const rate = effectiveRate / 100;
  const activeCoverageLimit = withPersonalShield
    ? PERSONAL_SHIELD_LIMIT
    : state.companyLimit;

  const chartData = Array.from({ length: state.yearsHorizon + 1 }, (_, i) => {
    const hospitalCost = Math.round(
      state.currentProcedureCost * Math.pow(1 + rate, i)
    );
    const coveredCap = activeCoverageLimit;
    const personalSpent = Math.max(0, hospitalCost - coveredCap);
    return {
      year: i === 0 ? (lang === 'bm' ? 'Kini' : 'Now') : `+${i}y`,
      hospitalCost,
      coveredCap,
      personalSpent,
    };
  });

  const futureCost = chartData[chartData.length - 1].hospitalCost;
  const companyGap = Math.max(0, futureCost - state.companyLimit);
  const activePersonalSpent = Math.max(0, futureCost - activeCoverageLimit);
  const targetYear = new Date().getFullYear() + state.yearsHorizon;

  const summaryText =
    lang === 'bm'
      ? `*Ringkasan Kos Hospital & Pelan Perubatan (${term.productLabel})*\n` +
        `• Kos Rawatan Hari Ini: ${formatRM(state.currentProcedureCost)}\n` +
        `• Kenaikan Kos Hospital Malaysia: ${effectiveRate}% / tahun\n` +
        `• Anggaran Bil Tahun ${targetYear} (+${state.yearsHorizon} Thn): *${formatRM(futureCost)}*\n` +
        `• Had Kad Syarikat (${formatRM(state.companyLimit)}) → Perlu bayar sendiri: *${formatRM(companyGap)}*\n` +
        `• Dengan Pelan Peribadi (RM 1J+): *RM 0 kejutan bil hospital* — simpanan peribadi kekal selamat.\n\n` +
        `_Ilustrasi visual oleh ${advisorName || 'Perunding Anda'}._`
      : `*Hospital Cost & Medical Shield Summary (${term.productLabel})*\n` +
        `• Today's Hospital Bill: ${formatRM(state.currentProcedureCost)}\n` +
        `• Malaysia Medical Trend: ${effectiveRate}% / yr\n` +
        `• Estimated Bill in ${targetYear} (+${state.yearsHorizon} Yrs): *${formatRM(futureCost)}*\n` +
        `• Company Card Only (${formatRM(state.companyLimit)}) → Personal Bank Spent: *${formatRM(companyGap)}*\n` +
        `• With Personal Shield (RM 1M+): *RM 0 major bill shock* — personal savings stay untouched.\n\n` +
        `_Visual guide prepared by ${advisorName || 'Your Advisor'}._`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls (Second on mobile so visual payoff hits first) */}
        <div className="order-2 lg:order-1 lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent-token" />
              {lang === 'bm'
                ? 'Kos Hospital & Perisai Perubatan'
                : 'Hospital Cost vs. Medical Shield'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {lang === 'bm'
                ? 'Pilih rawatan & lihat bagaimana pelan peribadi melindungi akaun bank anda.'
                : 'Pick a real hospital scenario and watch how a personal shield protects your bank account.'}
            </p>
          </div>

          {/* 6 Real-Life Private Hospital Presets */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
              {lang === 'bm'
                ? '1. Pilih Rawatan Hospital Swasta'
                : '1. Pick a Private Hospital Scenario'}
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
                    <div className="text-[11px] font-bold leading-tight flex items-center gap-1">
                      <span>{p.emoji}</span>
                      <span>{lang === 'bm' ? p.labelBm : p.labelEn}</span>
                    </div>
                    <div className="text-xs font-extrabold mt-0.5 opacity-90">
                      {formatShortRM(p.cost)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 12% - 15% Malaysia Medical Inflation Presets */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
              {lang === 'bm'
                ? '2. Kadar Kenaikan Kos Hospital (MY: 12–15%)'
                : '2. Malaysia Medical Inflation (12–15%)'}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {INFLATION_PRESETS.map((p) => {
                const active = effectiveRate === p.rate;
                return (
                  <button
                    key={p.rate}
                    type="button"
                    onClick={() => onChange({ ...state, inflationRate: p.rate })}
                    className={`rounded-xl border px-2.5 py-2 text-left transition ${
                      active
                        ? 'btn-primary border-primary-token shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-base font-extrabold leading-none">
                      {p.rate}%
                    </div>
                    <div className="text-[10px] font-semibold mt-1 leading-tight opacity-85">
                      {lang === 'bm' ? p.subBm : p.subEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Company Limit Slider */}
          <div>
            <div className="flex justify-between text-xs sm:text-sm mb-1.5">
              <label className="font-semibold text-slate-700">
                {lang === 'bm'
                  ? '3. Had Tahunan Kad Syarikat'
                  : '3. Company Card Annual Limit'}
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

          {/* Look Ahead Buttons */}
          <div>
            <div className="flex justify-between text-xs sm:text-sm mb-2">
              <label className="font-semibold text-slate-700">
                {lang === 'bm'
                  ? '4. Lihat berapa tahun ke hadapan?'
                  : '4. Look how many years ahead?'}
              </label>
              <span className="font-bold text-slate-900">
                {targetYear} (+{state.yearsHorizon} {lang === 'bm' ? 'thn' : 'yrs'})
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {LOOKAHEAD_PRESETS.map((yr) => {
                const active = state.yearsHorizon === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => onChange({ ...state, yearsHorizon: yr })}
                    className={`rounded-xl border py-2 text-center transition ${
                      active
                        ? 'btn-accent border-accent-token shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-xs font-extrabold">
                      +{yr} {lang === 'bm' ? 'thn' : 'yrs'}
                    </div>
                    <div className="text-[10px] opacity-85">
                      {new Date().getFullYear() + yr}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Visual Output (First on mobile!) */}
        <div
          ref={captureRef}
          className="order-1 lg:order-2 lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-5"
        >
          {/* Interactive Solution Toggle */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary-token" />
              {lang === 'bm'
                ? 'Uji Kesan Penyelesaian Anda:'
                : 'Test How Coverage Protects You:'}
            </div>
            <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setWithPersonalShield(false)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  !withPersonalShield
                    ? 'btn-accent shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                {lang === 'bm' ? 'Kad Syarikat Sahaja' : 'Company Card Only'}
              </button>
              <button
                type="button"
                onClick={() => setWithPersonalShield(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  withPersonalShield
                    ? 'btn-primary shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                {lang === 'bm'
                  ? `Perisai ${term.productLabel} (RM 1J+)`
                  : `${term.productLabel} Shield (RM 1M+)`}
              </button>
            </div>
          </div>

          {/* 3-Line Visual Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700">
              <span className="w-3 h-1 rounded-full bg-rose-500" />
              {lang === 'bm' ? 'Anggaran Kos Hospital' : 'Projected Hospital Cost'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
              <span className="w-3 h-1 rounded-full bg-emerald-500" />
              {withPersonalShield
                ? lang === 'bm'
                  ? 'Perlindungan Peribadi (RM 1J)'
                  : 'Personal Shield Coverage (RM 1M)'
                : lang === 'bm'
                ? `Had Kad Syarikat (${formatShortRM(state.companyLimit)})`
                : `Company Card Coverage (${formatShortRM(state.companyLimit)})`}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
              <span className="w-3 h-1 rounded-full bg-amber-500" />
              {lang === 'bm' ? 'Duit Akaun Bank Sendiri' : 'Personal Bank Spent'}
            </span>
          </div>

          {/* 3-Line Comparison Chart */}
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 12, right: 16, left: 4, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(148,163,184,0.28)"
                  vertical={false}
                />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => formatShortRM(v)}
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={68}
                />
                <Tooltip
                  formatter={(value, name) => {
                    const label =
                      name === 'hospitalCost'
                        ? lang === 'bm'
                          ? 'Kos Hospital'
                          : 'Hospital Cost'
                        : name === 'coveredCap'
                        ? lang === 'bm'
                          ? 'Had Perlindungan'
                          : 'Coverage Limit'
                        : lang === 'bm'
                        ? 'Bayar dari Bank Sendiri'
                        : 'Personal Bank Spent';
                    return [formatRM(Number(value)), label];
                  }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(148,163,184,0.35)',
                    backgroundColor: '#0f172a',
                    color: '#f8fafc',
                  }}
                  labelStyle={{ color: '#cbd5e1', fontWeight: 700 }}
                />
                <Line
                  type="monotone"
                  dataKey="coveredCap"
                  stroke="#10b981"
                  strokeWidth={3}
                  strokeDasharray="6 4"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="hospitalCost"
                  stroke="#f43f5e"
                  strokeWidth={3}
                  dot={{ r: 3, fill: '#f43f5e' }}
                />
                <Line
                  type="monotone"
                  dataKey="personalSpent"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ r: 3, fill: '#f59e0b' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Compact Visual Bank-Account Impact Cards (Icon-First, Low Text) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-rose-50/80 border border-rose-200 p-3.5 space-y-1">
              <div className="font-bold text-rose-700 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" />
                {lang === 'bm' ? `Bil Tahun ${targetYear}` : `Bill in ${targetYear}`}
              </div>
              <div className="text-xl font-extrabold text-rose-700">
                {formatRM(futureCost)}
              </div>
              <div className="text-[11px] text-slate-600">
                {lang === 'bm' ? 'Tanpa kad: 100% duit sendiri' : 'No card: 100% own bank'}
              </div>
            </div>

            <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-3.5 space-y-1">
              <div className="font-bold text-amber-800 flex items-center gap-1.5">
                <Wallet className="w-4 h-4" />
                {lang === 'bm' ? 'Dari Akaun Bank' : 'From Your Bank'}
              </div>
              <div className="text-xl font-extrabold text-amber-900">
                {formatRM(activePersonalSpent)}
              </div>
              <div className="text-[11px] text-slate-600">
                {withPersonalShield
                  ? lang === 'bm'
                    ? 'Simpanan anda selamat!'
                    : 'Your savings stay intact!'
                  : lang === 'bm'
                  ? 'Selepas had kad syarikat'
                  : 'Above company card limit'}
              </div>
            </div>

            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3.5 space-y-1">
              <div className="font-bold text-emerald-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {lang === 'bm' ? 'Perisai Peribadi' : 'Personal Shield'}
              </div>
              <div className="text-xl font-extrabold text-emerald-700">
                RM 1M+
              </div>
              <div className="text-[11px] text-slate-600">
                {lang === 'bm' ? 'Milik anda seumur hidup' : 'Stays with you for life'}
              </div>
            </div>
          </div>

          <ActionBar
            lang={lang}
            summaryText={summaryText}
            captureRef={captureRef}
            pngFilename={`ProtectionGuide-${planMode}-Medical.png`}
            isClientView={isClientView}
            advisorWhatsapp={advisorWhatsapp}
            onCopyClientLink={onCopyClientLink}
          />
        </div>
      </div>
    </div>
  );
};
