import React, { useRef, useState } from 'react';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Link2,
  MessageCircle,
  Printer,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import { DecisionCardState, Language, PlanMode } from '../types';
import { getTerm } from '../data/translations';
import {
  buildWhatsAppUrl,
  downloadNodeAsPng,
  formatRM,
} from '../utils/formatters';

interface Props {
  state: DecisionCardState;
  onChange: (next: DecisionCardState) => void;
  lang: Language;
  planMode: PlanMode;
  isClientView: boolean;
  advisorName: string;
  advisorWhatsapp: string;
  advisorAgency: string;
  onCopyDecisionLink: () => void;
}

export const DecisionCard: React.FC<Props> = ({
  state,
  onChange,
  lang,
  planMode,
  isClientView,
  advisorName,
  advisorWhatsapp,
  advisorAgency,
  onCopyDecisionLink,
}) => {
  const term = getTerm(planMode, lang);
  const captureRef = useRef<HTMLDivElement>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [exporting, setExporting] = useState(false);

  const dailyA = (state.optionA.monthlyRM / 30).toFixed(2);
  const dailyB = (state.optionB.monthlyRM / 30).toFixed(2);

  const updateOption = (
    key: 'optionA' | 'optionB',
    patch: Partial<DecisionCardState['optionA']>
  ) => {
    onChange({
      ...state,
      [key]: { ...state[key], ...patch },
    });
  };

  const updateHighlight = (
    key: 'optionA' | 'optionB',
    idx: 0 | 1 | 2,
    value: string
  ) => {
    const nextHighlights: [string, string, string] = [
      state[key].highlights[0],
      state[key].highlights[1],
      state[key].highlights[2],
    ];
    nextHighlights[idx] = value;
    updateOption(key, { highlights: nextHighlights });
  };

  const displayName =
    state.clientName.trim() || (lang === 'bm' ? 'Anda' : 'You');

  const summaryText =
    lang === 'bm'
      ? `Ringkasan 2 Pilihan ${term.protection} untuk ${displayName}\nMatlamat: ${state.clientGoal}\n\nPilihan A — ${state.optionA.label}: ${formatRM(state.optionA.monthlyRM)}/bln (~RM ${dailyA}/hari)\n• ${state.optionA.highlights.filter(Boolean).join('\n• ')}\n\nPilihan B — ${state.optionB.label}: ${formatRM(state.optionB.monthlyRM)}/bln (~RM ${dailyB}/hari)\n• ${state.optionB.highlights.filter(Boolean).join('\n• ')}\n${state.deadlineNote ? `\nNota: ${state.deadlineNote}\n` : ''}\nMana satu yang rasa lebih selesa—Pilihan A, Pilihan B, atau nak laras bajet sikit?`
      : `2 Simple ${term.productLabel} Options for ${displayName}\nGoal: ${state.clientGoal}\n\nOption A — ${state.optionA.label}: ${formatRM(state.optionA.monthlyRM)}/mo (~RM ${dailyA}/day)\n• ${state.optionA.highlights.filter(Boolean).join('\n• ')}\n\nOption B — ${state.optionB.label}: ${formatRM(state.optionB.monthlyRM)}/mo (~RM ${dailyB}/day)\n• ${state.optionB.highlights.filter(Boolean).join('\n• ')}\n${state.deadlineNote ? `\nNote: ${state.deadlineNote}\n` : ''}\nWhich feels more comfortable—Option A, Option B, or should we tweak the budget?`;

  const clientChoiceMsg = (choice: 'A' | 'B' | 'tweak') => {
    if (choice === 'A') {
      return lang === 'bm'
        ? `Hai ${advisorName}, saya lebih minat Pilihan A (${state.optionA.label} - anggaran ${formatRM(state.optionA.monthlyRM)}/bln). Hubungi saya untuk jana sebut harga sebenar yang tepat untuk saya.`
        : `Hi ${advisorName}, I prefer Option A (${state.optionA.label} - est. ${formatRM(state.optionA.monthlyRM)}/mo). Contacting you to generate the specific actual price quote for me.`;
    }
    if (choice === 'B') {
      return lang === 'bm'
        ? `Hai ${advisorName}, saya lebih minat Pilihan B (${state.optionB.label} - anggaran ${formatRM(state.optionB.monthlyRM)}/bln). Hubungi saya untuk jana sebut harga sebenar yang tepat untuk saya.`
        : `Hi ${advisorName}, I prefer Option B (${state.optionB.label} - est. ${formatRM(state.optionB.monthlyRM)}/mo). Contacting you to generate the specific actual price quote for me.`;
    }
    return lang === 'bm'
      ? `Hai ${advisorName}, terima kasih sebab ringkaskan pilihan ni! Boleh kita laras sikit anggaran bajet bulanannya?`
      : `Hi ${advisorName}, thanks for keeping this simple! Could we adjust the estimated monthly budget slightly?`;
  };

  const handleCopyLink = () => {
    onCopyDecisionLink();
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadPng = async () => {
    setExporting(true);
    await downloadNodeAsPng(
      captureRef.current,
      `2-option-plan-${displayName.toLowerCase().replace(/\s+/g, '-')}.png`
    );
    setExporting(false);
  };

  const deadlinePresets =
    lang === 'bm'
      ? [
          'Kunci kadar umur & tahun semasa sebelum 31 Disember.',
          'Boleh kunci kelayakan hari ini, tarikh mula ikut keselesaan anda.',
          '',
        ]
      : [
          'Lock in current age-next-birthday & year-end rate before 31 Dec.',
          'Lock in health eligibility today—start date can fit your pay cycle.',
          '',
        ];

  return (
    <div className="space-y-6">
      {/* Agent-Only Quick Builder */}
      {!isClientView && (
        <div className="no-print rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full badge-accent">
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'bm'
                  ? 'Ganti PDF Sebut Harga 12 Muka Surat'
                  : 'Replaces Confusing 12-Page Quotation PDFs'}
              </div>
              <h2 className="text-lg font-bold text-slate-900 mt-1">
                {lang === 'bm'
                  ? 'Pembina Kad Keputusan 2 Pilihan'
                  : '1-Screen 2-Option Decision Card Builder'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                {lang === 'bm'
                  ? 'Isi angka daripada sistem rasmi Great Eastern anda ke dalam 2 pilihan mudah, kemudian hantar pautan klien atau gambar PNG.'
                  : 'Plug the key numbers from your Great Eastern quote into 2 crystal-clear options, then send the Client Link or PNG card.'}
              </p>
            </div>
          </div>

          {/* Client Context Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === 'bm' ? 'Nama Prospek' : 'Prospect Name'}
              </label>
              <input
                type="text"
                value={state.clientName}
                onChange={(e) =>
                  onChange({ ...state, clientName: e.target.value })
                }
                placeholder={lang === 'bm' ? 'cth. Aiman' : 'e.g. Aiman'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {lang === 'bm'
                  ? 'Matlamat Utama Mereka (Dalam Ayat Mereka Sendiri)'
                  : 'Their #1 Goal (In Their Own Words)'}
              </label>
              <input
                type="text"
                value={state.clientGoal}
                onChange={(e) =>
                  onChange({ ...state, clientGoal: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
            </div>
          </div>

          {/* Option A & Option B Editors */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {(['optionA', 'optionB'] as const).map((key) => {
              const isOptA = key === 'optionA';
              const opt = state[key];
              const isRec =
                (isOptA && state.recommended === 'A') ||
                (!isOptA && state.recommended === 'B');
              return (
                <div
                  key={key}
                  className={`rounded-2xl border p-4 space-y-3 ${
                    isRec
                      ? 'border-accent-token bg-slate-50/70'
                      : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary-token">
                      {isOptA
                        ? lang === 'bm'
                          ? 'Pilihan A (Asas / Bajet)'
                          : 'Option A (Essential / Budget)'
                        : lang === 'bm'
                        ? 'Pilihan B (Lengkap / Disyorkan)'
                        : 'Option B (Full Shield)'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...state,
                          recommended: isOptA ? 'A' : 'B',
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        isRec
                          ? 'btn-accent'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Star className="w-3 h-3" />
                      {isRec
                        ? lang === 'bm'
                          ? 'Disyorkan'
                          : 'Recommended'
                        : lang === 'bm'
                        ? 'Tanda Disyorkan'
                        : 'Mark Recommended'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        {lang === 'bm' ? 'Nama Pelan' : 'Option Name'}
                      </label>
                      <input
                        type="text"
                        value={opt.label}
                        onChange={(e) =>
                          updateOption(key, { label: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        {lang === 'bm'
                          ? `${term.contribution} Bulanan (RM)`
                          : `Monthly ${term.contribution} (RM)`}
                      </label>
                      <input
                        type="number"
                        min={50}
                        step={10}
                        value={opt.monthlyRM}
                        onChange={(e) =>
                          updateOption(key, {
                            monthlyRM: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-bold text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-semibold text-slate-600">
                      {lang === 'bm'
                        ? '3 Manfaat Utama (Ringkas & Mudah Faham)'
                        : '3 Key Highlights (Plain Language)'}
                    </label>
                    {([0, 1, 2] as const).map((idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={opt.highlights[idx]}
                        onChange={(e) =>
                          updateHighlight(key, idx, e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800"
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Deadline / Year-End Note */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              {lang === 'bm'
                ? 'Nota Masa / Akhir Tahun (Pilihan)'
                : 'Timing / Year-End Note (Optional)'}
            </label>
            <input
              type="text"
              value={state.deadlineNote}
              onChange={(e) =>
                onChange({ ...state, deadlineNote: e.target.value })
              }
              placeholder={
                lang === 'bm'
                  ? 'cth. Kunci kadar umur semasa sebelum 31 Disember'
                  : 'e.g. Lock in current rate before 31 December'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:bg-white"
            />
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() =>
                  onChange({ ...state, deadlineNote: deadlinePresets[0] })
                }
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                {lang === 'bm' ? 'Preset: Akhir Tahun (31 Dis)' : 'Preset: Dec 31 Year-End'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onChange({ ...state, deadlineNote: deadlinePresets[1] })
                }
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                {lang === 'bm' ? 'Preset: Tarikh Mula Fleksibel' : 'Preset: Flexible Start Date'}
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...state, deadlineNote: '' })}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition"
              >
                {lang === 'bm' ? 'Kosongkan' : 'Clear'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIVE 1-SCREEN DECISION CARD (Captured as PNG & Shown in Client View) */}
      <div
        ref={captureRef}
        className="max-w-4xl mx-auto rounded-3xl border border-slate-200/90 bg-white shadow-sm overflow-hidden"
      >
        {/* Card Header */}
        <div className="surface-hero text-white px-6 py-6 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15">
              {term.badge}
            </span>
            <span className="text-xs opacity-85 font-medium">
              {advisorName}
              {advisorAgency ? ` • ${advisorAgency}` : ''}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold mt-2.5 leading-tight">
            {lang === 'bm'
              ? `2 Pilihan Ringkas untuk ${displayName}`
              : `2 Simple Protection Options for ${displayName}`}
          </h2>
          {state.clientGoal && (
            <p className="text-xs sm:text-sm opacity-90 mt-1.5 leading-relaxed">
              <span className="font-bold">
                {lang === 'bm' ? 'Fokus utama: ' : 'Built around your goal: '}
              </span>
              {state.clientGoal}
            </p>
          )}
          {isClientView && (
            <p className="text-xs opacity-85 mt-1.5 leading-relaxed">
              {lang === 'bm'
                ? 'Ambil masa anda membandingkan 2 pilihan ini. Jika ada apa-apa yang kurang jelas atau ingin ubah bajet, kami sedia bantu langkah demi langkah.'
                : 'Take your time comparing these two options. If anything feels unclear or you’d like to explore a different balance, we’re here to help step by step—no rush at all.'}
            </p>
          )}
        </div>

        {/* Two Side-by-Side Option Cards */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {(
              [
                {
                  id: 'A' as const,
                  opt: state.optionA,
                  daily: dailyA,
                  tag: lang === 'bm' ? 'Pilihan A' : 'Option A',
                },
                {
                  id: 'B' as const,
                  opt: state.optionB,
                  daily: dailyB,
                  tag: lang === 'bm' ? 'Pilihan B' : 'Option B',
                },
              ] as const
            ).map(({ id, opt, daily, tag }) => {
              const isRec = state.recommended === id;
              return (
                <div
                  key={id}
                  className={`rounded-2xl p-5 flex flex-col justify-between gap-4 border-2 transition ${
                    isRec
                      ? 'border-accent-token bg-slate-50/70 shadow-sm'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        {tag}
                      </span>
                      {isRec && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full badge-accent">
                          <Star className="w-3 h-3" />
                          {lang === 'bm' ? 'Disyorkan' : 'Recommended'}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {opt.label}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-1.5">
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                          {lang === 'bm' ? 'Anggaran' : 'Est.'}
                        </span>
                        <span className="text-3xl font-extrabold text-primary-token">
                          {formatRM(opt.monthlyRM)}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          / {lang === 'bm' ? 'bulan' : 'month'}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-accent-token mt-0.5">
                        ≈ RM {daily} / {lang === 'bm' ? 'hari' : 'day'}
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-200/80">
                      {opt.highlights.filter(Boolean).map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-slate-700 leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct 1-Tap Choice Button in Client View */}
                  {isClientView && (
                    <a
                      href={buildWhatsAppUrl(
                        advisorWhatsapp,
                        clientChoiceMsg(id)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`no-print w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition ${
                        isRec ? 'btn-primary' : 'btn-accent'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span className="text-center leading-snug">
                        {lang === 'bm'
                          ? `Saya Pilih ${tag} — Hubungi Ejen untuk Sebut Harga Sebenar`
                          : `I Prefer ${tag} — Contact Agent for Actual Price Quote`}
                      </span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Optional Deadline / Year-End Banner */}
          {state.deadlineNote.trim() && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900">
              <CalendarClock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span className="font-medium">{state.deadlineNote}</span>
            </div>
          )}

          {/* Non-Guaranteed Estimate / Official MPOS Disclaimer (Included in PNG & Client View) */}
          <p className="text-[11px] text-slate-500 leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
            {lang === 'bm'
              ? 'Nota: Angka di atas ialah anggaran ilustrasi sahaja dan bukan kadar terjamin. Sumbangan/premium, manfaat & kelayakan muktamad bergantung kepada umur, jantina, kelas pekerjaan, status merokok, pengunderaitan kesihatan, dan sebut harga rasmi MPOS Great Eastern.'
              : 'Note: Figures above are illustrative estimates only and not guaranteed rates. Final contribution/premium, benefits, and eligibility depend on age, gender, occupation class, smoker status, health underwriting, and the official Great Eastern MPOS quotation.'}
          </p>

          {/* Client View "Adjust Budget" Escape Hatch (prevents ghosting!) */}
          {isClientView && (
            <div className="no-print text-center pt-1">
              <a
                href={buildWhatsAppUrl(
                  advisorWhatsapp,
                  clientChoiceMsg('tweak')
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition"
              >
                <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                {lang === 'bm'
                  ? 'Bajet agak ketat? Tekan sini untuk laras ikut keselesaan anda'
                  : 'Want to adjust the monthly budget? Tap here—zero pressure'}
              </a>
            </div>
          )}

          {/* Agent View Export / Share Action Bar */}
          {!isClientView && (
            <div className="no-print flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/80">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-xl btn-primary px-4 py-2.5 text-sm font-bold shadow-sm transition"
              >
                {copiedLink ? (
                  <Check className="w-4 h-4 text-emerald-300" />
                ) : (
                  <Link2 className="w-4 h-4" />
                )}
                {copiedLink
                  ? lang === 'bm'
                    ? 'Pautan Kad Disalin!'
                    : 'Decision Link Copied!'
                  : lang === 'bm'
                  ? 'Kongsi Pautan Interaktif Klien'
                  : 'Copy Interactive Client Link'}
              </button>

              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={exporting}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                {exporting
                  ? '...'
                  : lang === 'bm'
                  ? 'Simpan Kad PNG'
                  : 'Save PNG Card'}
              </button>

              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                {copiedText ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copiedText
                  ? lang === 'bm'
                    ? 'Disalin!'
                    : 'Copied!'
                  : lang === 'bm'
                  ? 'Salin Ringkasan WhatsApp'
                  : 'Copy WhatsApp Text'}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <Printer className="w-4 h-4" />
                {lang === 'bm' ? 'Cetak / PDF' : 'Print / PDF'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
