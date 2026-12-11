import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Check,
  Copy,
  MessageCircle,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import {
  CalculatorId,
  Language,
  PlanMode,
  ScriptCategory,
  ScriptTone,
} from '../types';
import { WHATSAPP_SCRIPTS } from '../data/scripts';
import { buildWhatsAppUrl } from '../utils/formatters';

interface Props {
  lang: Language;
  planMode: PlanMode;
  agentName: string;
  onShowVisualProof: (calc: CalculatorId) => void;
}

export const ScriptsHub: React.FC<Props> = ({
  lang,
  planMode,
  agentName,
  onShowVisualProof,
}) => {
  const [category, setCategory] = useState<'all' | ScriptCategory>('all');
  const [tone, setTone] = useState<ScriptTone>('casual');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isTakaful = planMode === 'takaful';

  const filtered = useMemo(() => {
    return WHATSAPP_SCRIPTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const titleMatch = item.title[lang].toLowerCase().includes(q);
        const sitMatch = item.situation[lang].toLowerCase().includes(q);
        const bodyMatch = item.body[planMode][lang][tone]
          .toLowerCase()
          .includes(q);
        return titleMatch || sitMatch || bodyMatch;
      }
      return true;
    });
  }, [category, search, lang, planMode, tone]);

  const fillTemplate = (raw: string) => {
    const safeClient =
      clientName.trim() || (lang === 'bm' ? 'cik/encik' : 'there');
    const safeAgent = agentName.trim() || (lang === 'bm' ? 'Perunding Anda' : 'Your Advisor');
    return raw
      .replace(/\[Client Name\]/g, safeClient)
      .replace(/\[Agent Name\]/g, safeAgent);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const categories: { id: 'all' | ScriptCategory; en: string; bm: string }[] = [
    { id: 'all', en: 'All Scripts', bm: 'Semua Skrip' },
    { id: 'icebreakers', en: 'Icebreakers & Outreach', bm: 'Sapaan & Prospek Baru' },
    { id: 'objections', en: 'Objection Handlers', bm: 'Tepis Bantahan' },
    { id: 'followup', en: 'Follow-Up & Closing', bm: 'Susulan & Penutup' },
  ];

  const calcLabel = (id: CalculatorId) => {
    if (id === 'income') {
      return lang === 'bm'
        ? isTakaful
          ? 'Buka Visual Hibah & Gaji'
          : 'Buka Visual Jurang Gaji'
        : isTakaful
        ? 'Show Hibah & Income Chart'
        : 'Show Income Gap Chart';
    }
    if (id === 'medical') {
      return lang === 'bm'
        ? 'Buka Visual Inflasi Perubatan'
        : 'Show Medical Inflation Chart';
    }
    return lang === 'bm'
      ? 'Buka Visual Kos Menunggu'
      : 'Show Cost of Waiting Chart';
  };

  return (
    <div className="space-y-5">
      {/* Personalization & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent-token" />
              {lang === 'bm'
                ? 'Playbook Skrip WhatsApp & Tepis Bantahan'
                : 'WhatsApp Outreach & Objection Playbook'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {lang === 'bm'
                ? 'Masukkan nama prospek, pilih nada (Santai / Formal), dan hantar terus ke WhatsApp dengan 1 klik.'
                : 'Enter a prospect name, pick your tone (Casual / Formal), and launch straight into WhatsApp in 1 tap.'}
            </p>
          </div>

          {/* Tone Toggle */}
          <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start">
            <button
              type="button"
              onClick={() => setTone('casual')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                tone === 'casual'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'bm' ? 'Santai / Mesra' : 'Casual / Warm'}
            </button>
            <button
              type="button"
              onClick={() => setTone('formal')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                tone === 'formal'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'bm' ? 'Profesional / Formal' : 'Professional / Formal'}
            </button>
          </div>
        </div>

        {/* Inputs Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder={
                lang === 'bm'
                  ? 'Nama Prospek (cth. Amirul)'
                  : 'Prospect Name (e.g. Daniel)'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-400 focus:outline-none"
            />
          </div>

          <div className="relative">
            <MessageCircle className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder={
                lang === 'bm'
                  ? 'No. WhatsApp Prospek (pilihan)'
                  : 'Prospect WhatsApp (optional)'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-400 focus:outline-none"
            />
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'bm'
                  ? 'Cari skrip atau bantahan...'
                  : 'Search scripts or objections...'
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                  active
                    ? 'btn-primary shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {lang === 'bm' ? cat.bm : cat.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Script Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const message = fillTemplate(item.body[planMode][lang][tone]);
          const waHref = buildWhatsAppUrl(clientPhone, message);
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex flex-col justify-between space-y-4 hover:border-slate-300 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title[lang]}
                  </h3>
                  <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{item.situation[lang]}</p>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {message}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  {lang === 'bm' ? 'Buka WhatsApp' : 'Open WhatsApp'}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(item.id, message)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {isCopied
                    ? lang === 'bm'
                      ? 'Disalin!'
                      : 'Copied!'
                    : lang === 'bm'
                    ? 'Salin'
                    : 'Copy'}
                </button>

                {item.linkedCalc && (
                  <button
                    type="button"
                    onClick={() => onShowVisualProof(item.linkedCalc!)}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold badge-accent hover:opacity-90 transition ml-auto"
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    {calcLabel(item.linkedCalc)}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
