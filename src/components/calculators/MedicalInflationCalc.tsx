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
import { Building2, ShieldCheck } from 'lucide-react';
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
    <div className="space-y-8">
      {/* Visual Hero Output — Open Editorial Canvas (No Heavy Outer Box) */}
      <div ref={captureRef} className="space-y-7">
        {/* Top Row: Solution Toggle + Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full glass-nav-pill p-1">
            <button
              type="button"
              onClick={() => setWithPersonalShield(false)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                !withPersonalShield
                  ? 'btn-editorial-cta'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              {lang === 'bm' ? 'Kad Syarikat Sahaja' : 'Company Card Only'}
            </button>
            <button
              type="button"
              onClick={() => setWithPersonalShield(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition ${
                withPersonalShield
                  ? 'btn-editorial-cta'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? `Perisai ${term.productLabel} (RM 1J+)`
                : `${term.productLabel} Shield (RM 1M+)`}
            </button>
          </div>

          {/* Minimal Hairline Legend */}
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-rose-400" />
              {lang === 'bm' ? 'Kos Hospital' : 'Hospital Cost'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-emerald-400" />
              {withPersonalShield
                ? lang === 'bm'
                  ? 'Perisai RM 1J'
                  : 'Shield RM 1M'
                : lang === 'bm'
                ? `Had ${formatShortRM(state.companyLimit)}`
                : `Cap ${formatShortRM(state.companyLimit)}`}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-amber-400" />
              {lang === 'bm' ? 'Bank Sendiri' : 'Personal Bank'}
            </span>
          </div>
        </div>

        {/* Big Clay-Style Editorial KPI Row (Separated by Hairlines, Zero Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-slate-200/80">
          <div className="space-y-1">
            <div className="editorial-kicker">
              {lang === 'bm' ? `ANGGARAN BIL ${targetYear}` : `PROJECTED BILL (${targetYear})`}
            </div>
            <div className="font-editorial text-4xl sm:text-5xl text-slate-900 leading-none">
              {formatRM(futureCost)}
            </div>
            <div className="text-xs text-slate-500">
              {lang === 'bm' ? 'Tanpa kad: 100% simpanan sendiri' : 'Without cover: 100% out of pocket'}
            </div>
          </div>

          <div className="space-y-1">
            <div className="editorial-kicker">
              {lang === 'bm' ? 'DARI AKAUN BANK ANDA' : 'PERSONAL BANK SPENT'}
            </div>
            <div
              className={`font-editorial text-4xl sm:text-5xl leading-none ${
                withPersonalShield ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {formatRM(activePersonalSpent)}
            </div>
            <div className="text-xs text-slate-500">
              {withPersonalShield
                ? lang === 'bm'
                  ? 'Simpanan anda kekal selamat'
                  : 'Your personal savings stay intact'
                : lang === 'bm'
                ? 'Melebihi had kad syarikat'
                : 'Above company card annual limit'}
            </div>
          </div>

          <div className="space-y-1">
            <div className="editorial-kicker">
              {lang === 'bm' ? 'PERISAI PERIBADI' : 'PERSONAL SHIELD'}
            </div>
            <div className="font-editorial text-4xl sm:text-5xl text-emerald-400 leading-none">
              RM 1M+
            </div>
            <div className="text-xs text-slate-500">
              {lang === 'bm' ? 'Milik anda seumur hidup' : 'Stays with you for life'}
            </div>
          </div>
        </div>

        {/* 3-Line Comparison Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 12, right: 16, left: 4, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="2 6"
                stroke="rgba(148,179,214,0.16)"
                vertical={false}
              />
              <XAxis
                dataKey="year"
                tick={{ fill: '#7f97b8', fontSize: 11, fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis
                tickFormatter={(v) => formatShortRM(v)}
                tick={{ fill: '#7f97b8', fontSize: 11 }}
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
                  border: '1px solid rgba(148,179,214,0.22)',
                  backgroundColor: '#050c1d',
                  color: '#f8fafc',
                }}
                labelStyle={{ color: '#94a3b8', fontWeight: 600 }}
              />
              <Line
                type="monotone"
                dataKey="coveredCap"
                stroke="#34d399"
                strokeWidth={2.5}
                strokeDasharray="6 4"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="hospitalCost"
                stroke="#fb7185"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#fb7185' }}
              />
              <Line
                type="monotone"
                dataKey="personalSpent"
                stroke="#fbbf24"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#fbbf24' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Minimal Borderless Scenario Controls Below Chart */}
      <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scenario Picker */}
        <div className="space-y-2.5">
          <div className="editorial-kicker">
            {lang === 'bm' ? 'PILIH RAWATAN HOSPITAL' : 'HOSPITAL SCENARIO'}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {PROCEDURE_PRESETS.map((p) => {
              const active = state.currentProcedureCost === p.cost;
              return (
                <button
                  key={p.cost}
                  type="button"
                  onClick={() =>
                    onChange({ ...state, currentProcedureCost: p.cost })
                  }
                  className={`text-xs pb-1 transition border-b ${
                    active
                      ? 'text-slate-900 font-semibold border-primary-token'
                      : 'text-slate-500 border-transparent hover:text-slate-900'
                  }`}
                >
                  {lang === 'bm' ? p.labelBm : p.labelEn} · {formatShortRM(p.cost)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inflation & Lookahead Controls */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="editorial-kicker">
                {lang === 'bm' ? 'INFLASI PERUBATAN MY' : 'MY MEDICAL TREND'}
              </div>
              <div className="flex items-center gap-3">
                {INFLATION_PRESETS.map((p) => (
                  <button
                    key={p.rate}
                    type="button"
                    onClick={() => onChange({ ...state, inflationRate: p.rate })}
                    className={`text-xs pb-0.5 transition border-b ${
                      effectiveRate === p.rate
                        ? 'text-slate-900 font-semibold border-primary-token'
                        : 'text-slate-500 border-transparent hover:text-slate-900'
                    }`}
                  >
                    {p.rate}%
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="editorial-kicker">
                {lang === 'bm' ? 'LIHAT KE HADAPAN' : 'LOOK AHEAD'}
              </div>
              <div className="flex items-center gap-3">
                {LOOKAHEAD_PRESETS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => onChange({ ...state, yearsHorizon: yr })}
                    className={`text-xs pb-0.5 transition border-b ${
                      state.yearsHorizon === yr
                        ? 'text-slate-900 font-semibold border-primary-token'
                        : 'text-slate-500 border-transparent hover:text-slate-900'
                    }`}
                  >
                    +{yr}y
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="editorial-kicker">
                {lang === 'bm' ? 'HAD KAD SYARIKAT' : 'COMPANY CARD LIMIT'}
              </span>
              <span className="font-semibold text-slate-900">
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
        </div>
      </div>

      {!isClientView && (
        <ActionBar
          lang={lang}
          summaryText={summaryText}
          captureRef={captureRef}
          pngFilename={`ProtectionGuide-${planMode}-Medical.png`}
          isClientView={isClientView}
          advisorWhatsapp={advisorWhatsapp}
          onCopyClientLink={onCopyClientLink}
        />
      )}
    </div>
  );
};
