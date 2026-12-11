import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns2,
  HeartHandshake,
  MessageCircle,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CalculatorId, Language, PlanMode } from '../types';
import { PathOutcome, STORY_SCENARIOS } from '../data/stories';
import { getTerm } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/formatters';
import { SketchScene } from './SketchScene';

export type PathViewMode = 'both' | 'pathA' | 'pathB';

interface Props {
  lang: Language;
  planMode: PlanMode;
  advisorName: string;
  advisorWhatsapp: string;
  isClientView: boolean;
  onJumpToCalculator: (calc: CalculatorId) => void;
}

export const VisualStories: React.FC<Props> = ({
  lang,
  planMode,
  advisorName,
  advisorWhatsapp,
  isClientView,
  onJumpToCalculator,
}) => {
  const [selectedId, setSelectedId] = useState<string>(STORY_SCENARIOS[0].id);
  const [actIdx, setActIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [pathView, setPathView] = useState<PathViewMode>('both');

  const term = getTerm(planMode, lang);
  const activeStory =
    STORY_SCENARIOS.find((s) => s.id === selectedId) || STORY_SCENARIOS[0];
  const currentAct = activeStory.acts[actIdx] || activeStory.acts[0];
  const isBranchedAct = Boolean(currentAct.pathA && currentAct.pathB);
  const isLastAct = actIdx === activeStory.acts.length - 1;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActIdx((prev) => {
        if (prev < activeStory.acts.length - 1) return prev + 1;
        setIsPlaying(false);
        return prev;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeStory.acts.length]);

  const handleSelectStory = (id: string) => {
    setSelectedId(id);
    setActIdx(0);
    setIsPlaying(false);
  };

  const finalAct = activeStory.acts[activeStory.acts.length - 1];
  const whatsappShareText =
    lang === 'bm'
      ? `*Kisah 5-Babak: ${activeStory.title.bm}*\n` +
        `${activeStory.hook.bm}\n\n` +
        `❌ Laluan A (Tanpa Pelan): ${finalAct.pathA?.title.bm} (${finalAct.pathA?.badge.bm})\n` +
        `🛡️ Laluan B (Dengan ${term.productLabel}): ${finalAct.pathB?.title.bm} (${finalAct.pathB?.badge.bm})\n\n` +
        `_${activeStory.closingQuestion.bm}_\n— ${advisorName}`
      : `*5-Act Story: ${activeStory.title.en}*\n` +
        `${activeStory.hook.en}\n\n` +
        `❌ Path A (Unprotected): ${finalAct.pathA?.title.en} (${finalAct.pathA?.badge.en})\n` +
        `🛡️ Path B (With ${term.productLabel}): ${finalAct.pathB?.title.en} (${finalAct.pathB?.badge.en})\n\n` +
        `_${activeStory.closingQuestion.en}_\n— ${advisorName}`;

  const renderPathCard = (
    side: 'A' | 'B',
    outcome: PathOutcome,
    expanded: boolean
  ) => {
    const isA = side === 'A';
    return (
      <div
        className={`rounded-2xl border-2 overflow-hidden flex flex-col justify-between transition-all duration-300 ${
          isA
            ? 'border-rose-200/90 bg-rose-50/40'
            : 'border-emerald-200/90 bg-emerald-50/40'
        } ${expanded ? 'max-w-3xl mx-auto w-full shadow-md' : 'w-full'}`}
      >
        {/* Top Path Header Bar */}
        <div
          className={`px-4 py-2.5 flex items-center justify-between gap-2 ${
            isA ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
            {isA ? (
              <AlertTriangle className="w-4 h-4" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            {isA
              ? lang === 'bm'
                ? 'Laluan A — Tanpa Perlindungan'
                : 'Path A — Without Protection'
              : lang === 'bm'
              ? `Laluan B — Dengan ${term.productLabel}`
              : `Path B — With ${term.productLabel}`}
          </span>
          <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-[11px] font-extrabold">
            {outcome.badge[lang]}
          </span>
        </div>

        {/* Dedicated Hand-Drawn Sketchbook Scene for THIS Path & Act */}
        <div className="p-3.5 pb-0">
          <SketchScene
            scene={outcome.scene}
            className={expanded ? 'aspect-[16/9]' : 'aspect-[16/10]'}
          />
        </div>

        {/* Visual Chips + Meter */}
        <div className="p-4 space-y-3.5 flex-1 flex flex-col justify-between">
          <div className="space-y-2.5">
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900">
              {outcome.title[lang]}
            </h4>

            <div
              className={`grid gap-2 ${
                expanded ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {outcome.chips.map((c, i) => (
                <div
                  key={i}
                  className={`rounded-xl bg-white border px-3 py-2 flex items-center gap-2.5 shadow-sm ${
                    isA ? 'border-rose-200/80' : 'border-emerald-200/80'
                  }`}
                >
                  <span className="text-lg shrink-0">{c.emoji}</span>
                  <span className="text-xs font-bold text-slate-900 leading-snug">
                    {c.label[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1 pt-1">
            <div
              className={`flex justify-between text-[11px] font-bold ${
                isA ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              <span>{outcome.meterLabel[lang]}</span>
              <span>{outcome.meterValue}%</span>
            </div>
            <div
              className={`h-2.5 w-full rounded-full overflow-hidden ${
                isA ? 'bg-rose-200/70' : 'bg-emerald-200/70'
              }`}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isA ? 'bg-rose-600' : 'bg-emerald-600'
                }`}
                style={{ width: `${outcome.meterValue}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Intro Header */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <HeartHandshake className="w-5 h-5 text-accent-token shrink-0" />
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
              {lang === 'bm'
                ? 'Penceritaan Visual 5-Babak (Freytag Arc)'
                : '5-Act Illustrated Story Player (Freytag Arc)'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'bm'
                ? 'Setiap babak & laluan dilukis khas — Permulaan → Insiden → Klimaks → Kesan → Pengakhiran.'
                : 'Every beat & branch illustrated — Start → Incident → Climax → Resolution → Ending.'}
            </p>
          </div>
        </div>

        {/* Auto-Play Button */}
        <button
          type="button"
          onClick={() => {
            if (isLastAct) setActIdx(0);
            setIsPlaying(!isPlaying);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl btn-accent px-4 py-2 text-xs font-bold shadow-sm transition"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
          {isPlaying
            ? lang === 'bm'
              ? 'Jeda Kisah'
              : 'Pause Story'
            : lang === 'bm'
            ? 'Mainkan 5 Babak'
            : 'Auto-Play 5 Acts'}
        </button>
      </div>

      {/* Story Selector Cards (With Sketchbook Thumbnails) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {STORY_SCENARIOS.map((story) => {
          const active = story.id === activeStory.id;
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => handleSelectStory(story.id)}
              className={`group rounded-2xl overflow-hidden border-2 text-left transition bg-white ${
                active
                  ? 'border-primary-token shadow-md'
                  : 'border-slate-200/90 hover:border-slate-300 opacity-85 hover:opacity-100'
              }`}
            >
              <div className="p-2 pb-0">
                <SketchScene
                  scene={story.coverScene}
                  className="aspect-[16/9]"
                />
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      story.tag === 'extraordinary'
                        ? 'badge-accent'
                        : 'badge-primary'
                    }`}
                  >
                    {story.tag === 'everyday'
                      ? lang === 'bm'
                        ? 'Realiti Harian'
                        : 'Everyday Life'
                      : lang === 'bm'
                      ? 'Luar Jangka'
                      : 'Extraordinary'}
                  </span>
                  {active && (
                    <span className="text-[10px] font-extrabold text-accent-token">
                      ● {lang === 'bm' ? 'Aktif' : 'Active'}
                    </span>
                  )}
                </div>
                <div className="text-sm font-extrabold text-slate-900 leading-snug">
                  {story.title[lang]}
                </div>
                <div className="text-[11px] text-slate-500">
                  {story.persona[lang]}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main 5-Act Storyboard Stage */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Story Arc Top Bar (60-30-10 Hero Surface + Accent Border) */}
        <div className="surface-hero text-white p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                {activeStory.persona[lang]}
              </div>
              <h3 className="text-lg sm:text-2xl font-extrabold leading-tight">
                {activeStory.title[lang]}
              </h3>
              <p className="text-xs sm:text-sm opacity-85 italic">
                “{activeStory.hook[lang]}”
              </p>
            </div>
          </div>

          {/* 5-Act Freytag Progress Stepper */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {activeStory.acts.map((a, idx) => {
              const active = idx === actIdx;
              const passed = idx < actIdx;
              return (
                <button
                  key={a.act}
                  type="button"
                  onClick={() => {
                    setActIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`rounded-xl px-2 py-2 text-left transition border ${
                    active
                      ? 'btn-accent border-accent-token shadow-md'
                      : passed
                      ? 'bg-white/15 text-white border-white/20 hover:bg-white/20'
                      : 'bg-white/5 text-white/65 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10px] sm:text-xs font-extrabold truncate">
                    {a.actBadge[lang]}
                  </div>
                  <div className="text-[9px] sm:text-[10px] opacity-80 truncate hidden sm:block">
                    {a.timeLabel[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Act Content */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* Act Title + Path A / Path B / Show Both Selector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full badge-primary">
                  {currentAct.actBadge[lang]}
                </span>
                <span className="text-xs font-semibold text-accent-token">
                  {currentAct.timeLabel[lang]}
                </span>
              </div>
              <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 pt-0.5">
                {currentAct.headline[lang]}
              </h4>
              <p className="text-xs sm:text-sm text-slate-500">
                {currentAct.caption[lang]}
              </p>
            </div>

            {/* Path A | Path B | Show Both Paths Auto-Resizing Control */}
            {isBranchedAct && (
              <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 self-start shrink-0">
                <button
                  type="button"
                  onClick={() => setPathView('pathA')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    pathView === 'pathA'
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  {lang === 'bm' ? 'Laluan A' : 'Path A'}
                </button>

                <button
                  type="button"
                  onClick={() => setPathView('both')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    pathView === 'both'
                      ? 'btn-primary shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  {lang === 'bm' ? 'Kedua-dua' : 'Show Both'}
                </button>

                <button
                  type="button"
                  onClick={() => setPathView('pathB')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    pathView === 'pathB'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {lang === 'bm' ? 'Laluan B' : 'Path B'}
                </button>
              </div>
            )}
          </div>

          {/* Scene Stage: Shared Full-Width (Acts 1–2) vs Auto-Resizing Path A / Path B / Both (Acts 3–5) */}
          {!isBranchedAct && currentAct.sharedScene ? (
            <div className="max-w-3xl mx-auto space-y-4">
              <SketchScene
                scene={currentAct.sharedScene}
                className="aspect-[16/9] shadow-sm"
              />
              {currentAct.sharedChips && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {currentAct.sharedChips.map((c, i) => (
                    <div
                      key={i}
                      className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 flex items-center gap-2.5"
                    >
                      <span className="text-xl">{c.emoji}</span>
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {c.label[lang]}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div
              className={`grid gap-4 transition-all duration-300 ${
                pathView === 'both'
                  ? 'grid-cols-1 lg:grid-cols-2'
                  : 'grid-cols-1'
              }`}
            >
              {(pathView === 'both' || pathView === 'pathA') &&
                currentAct.pathA &&
                renderPathCard('A', currentAct.pathA, pathView === 'pathA')}
              {(pathView === 'both' || pathView === 'pathB') &&
                currentAct.pathB &&
                renderPathCard('B', currentAct.pathB, pathView === 'pathB')}
            </div>
          )}

          {/* StoryBrand Closing Reflection on Final Act */}
          {isLastAct && (
            <div className="rounded-2xl surface-hero text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-token">
                  <Sparkles className="w-4 h-4" />
                  {lang === 'bm' ? 'Soalan Refleksi' : 'Reflection Question'}
                </div>
                <p className="text-base sm:text-lg font-bold leading-snug">
                  “{activeStory.closingQuestion[lang]}”
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToCalculator(activeStory.linkedCalc)}
                className="shrink-0 inline-flex items-center gap-2 rounded-xl btn-accent px-4 py-2.5 text-sm font-bold shadow-sm transition"
              >
                {lang === 'bm' ? 'Kira Angka Anda' : 'Calculate Your Numbers'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={actIdx === 0}
                onClick={() => {
                  setIsPlaying(false);
                  setActIdx((s) => Math.max(0, s - 1));
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                {lang === 'bm' ? 'Babak Sebelum' : 'Prev Act'}
              </button>
              <button
                type="button"
                disabled={isLastAct}
                onClick={() => {
                  setIsPlaying(false);
                  setActIdx((s) =>
                    Math.min(activeStory.acts.length - 1, s + 1)
                  );
                }}
                className="inline-flex items-center gap-1 rounded-xl btn-primary px-4 py-2 text-xs font-bold shadow-sm disabled:opacity-40 transition"
              >
                {lang === 'bm' ? 'Babak Seterusnya' : 'Next Act'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={buildWhatsAppUrl(
                  isClientView ? advisorWhatsapp : '',
                  whatsappShareText
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                {lang === 'bm' ? 'Kongsi Kisah di WhatsApp' : 'Share Story on WhatsApp'}
              </a>
              {!isLastAct && (
                <button
                  type="button"
                  onClick={() => onJumpToCalculator(activeStory.linkedCalc)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  {lang === 'bm' ? 'Ke Kalkulator' : 'Open Calculator'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
