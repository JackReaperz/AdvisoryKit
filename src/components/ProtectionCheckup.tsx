import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Link2,
  MessageCircle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CalculatorId, Language, PlanMode } from '../types';
import { getTerm } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/formatters';

interface Props {
  lang: Language;
  planMode: PlanMode;
  isClientView: boolean;
  advisorName: string;
  advisorWhatsapp: string;
  checkupShareUrl: string;
  onJumpToCalculator: (calc: CalculatorId) => void;
  onJumpToDecisionWithBudget: (monthlyBudget: number, goalText: string) => void;
}

type StageId = 'single' | 'parents' | 'family' | 'breadwinner';
type MedicalId = 'none' | 'company' | 'personal_low' | 'personal_high';
type RunwayId = 'under3' | '3to6' | '6to12' | 'over12';
type BudgetId = '120' | '200' | '300' | '450';

interface Answers {
  stage?: StageId;
  medical?: MedicalId;
  runway?: RunwayId;
  budget?: BudgetId;
}

export const ProtectionCheckup: React.FC<Props> = ({
  lang,
  planMode,
  isClientView,
  advisorName,
  advisorWhatsapp,
  checkupShareUrl,
  onJumpToCalculator,
  onJumpToDecisionWithBudget,
}) => {
  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);

  const questions = useMemo(
    () => [
      {
        key: 'stage' as const,
        badge: lang === 'bm' ? 'Soalan 1 / 4' : 'Question 1 / 4',
        title:
          lang === 'bm'
            ? 'Siapa yang bergantung pada pendapatan anda sekarang?'
            : 'Who currently relies on your income?',
        subtitle:
          lang === 'bm'
            ? 'Pilih yang paling dekat dengan situasi anda hari ini.'
            : 'Pick the closest match to your life stage today.',
        options: [
          {
            id: 'single' as StageId,
            emoji: '🧑',
            label: lang === 'bm' ? 'Bujang (Diri sendiri dulu)' : 'Single (Mostly myself)',
            sub:
              lang === 'bm'
                ? 'Fokus utama: elak bil hospital habiskan simpanan.'
                : 'Main focus: protect savings & future insurability.',
          },
          {
            id: 'parents' as StageId,
            emoji: '🏡',
            label: lang === 'bm' ? 'Bantu ibu bapa setiap bulan' : 'Supporting parents monthly',
            sub:
              lang === 'bm'
                ? 'Jika gaji terhenti, keluarga akan terasa.'
                : 'If income stops, family cashflow takes a hit.',
          },
          {
            id: 'family' as StageId,
            emoji: '👨‍👩‍👧',
            label: lang === 'bm' ? 'Berkahwin / Ada anak kecil' : 'Married / Young kids',
            sub:
              lang === 'bm'
                ? 'Perlu lindungi pasangan, anak & kos sara hidup.'
                : 'Need to safeguard spouse, kids & monthly bills.',
          },
          {
            id: 'breadwinner' as StageId,
            emoji: '🛡️',
            label:
              lang === 'bm'
                ? 'Ketua keluarga + ada komitmen rumah/kereta'
                : 'Main breadwinner + mortgage / loans',
            sub:
              lang === 'bm'
                ? 'Perlindungan pendapatan & harta sangat kritikal.'
                : 'Income replacement & debt protection are critical.',
          },
        ],
      },
      {
        key: 'medical' as const,
        badge: lang === 'bm' ? 'Soalan 2 / 4' : 'Question 2 / 4',
        title:
          lang === 'bm'
            ? 'Bagaimana dengan kad perubatan anda sekarang?'
            : 'What is your current medical card setup?',
        subtitle:
          lang === 'bm'
            ? 'Kos hospital swasta Malaysia naik 12–15% setiap tahun.'
            : 'Private hospital bills in Malaysia rise ~12–15% every year.',
        options: [
          {
            id: 'none' as MedicalId,
            emoji: '⚠️',
            label: lang === 'bm' ? 'Belum ada kad perubatan lagi' : 'No medical card yet',
            sub:
              lang === 'bm'
                ? 'Bergantung sepenuhnya pada hospital kerajaan atau simpanan.'
                : 'Relying on government hospitals or personal savings.',
          },
          {
            id: 'company' as MedicalId,
            emoji: '🏢',
            label:
              lang === 'bm'
                ? 'Ada kad syarikat sahaja (ikut tempat kerja)'
                : 'Company medical card only',
            sub:
              lang === 'bm'
                ? 'Had tahunan biasanya terhad & tamat bila tukar kerja.'
                : 'Often capped low & disappears if you switch jobs.',
          },
          {
            id: 'personal_low' as MedicalId,
            emoji: '💳',
            label:
              lang === 'bm'
                ? 'Ada kad peribadi (tapi lama / tak pasti hadnya)'
                : 'Personal medical card (older or unsure of limit)',
            sub:
              lang === 'bm'
                ? 'Mungkin ada co-takaful, had tahunan rendah, atau polisi lama.'
                : 'Might have outdated limits or hidden co-payment.',
          },
          {
            id: 'personal_high' as MedicalId,
            emoji: '✅',
            label:
              lang === 'bm'
                ? 'Ada kad peribadi had tinggi (RM 1J+)'
                : 'Personal high-limit medical card (RM 1M+)',
            sub:
              lang === 'bm'
                ? 'Asas perubatan kuat—cuma perlu semak jurang gaji/CI.'
                : 'Strong hospital shield—worth checking income/CI gaps.',
          },
        ],
      },
      {
        key: 'runway' as const,
        badge: lang === 'bm' ? 'Soalan 3 / 4' : 'Question 3 / 4',
        title:
          lang === 'bm'
            ? 'Jika anda tak dapat bekerja 6 bulan sebab sakit kritikal, berapa lama simpanan bertahan?'
            : 'If illness stopped you from working for 6 months, how long would savings last?',
        subtitle:
          lang === 'bm'
            ? 'Kad perubatan bayar hospital—bukan sewa rumah, kereta atau belanja dapur.'
            : 'Medical cards pay the hospital—not your rent, loans, or groceries.',
        options: [
          {
            id: 'under3' as RunwayId,
            emoji: '🔴',
            label: lang === 'bm' ? 'Kurang daripada 3 bulan' : 'Less than 3 months',
            sub:
              lang === 'bm'
                ? 'Aliran tunai sangat terdedah jika gaji terhenti.'
                : 'Cashflow gets tight very fast if income pauses.',
          },
          {
            id: '3to6' as RunwayId,
            emoji: '🟠',
            label: lang === 'bm' ? 'Sekitar 3 hingga 6 bulan' : 'Around 3 to 6 months',
            sub:
              lang === 'bm'
                ? 'Cukup untuk kecemasan kecil, tapi sakit berat ambil masa.'
                : 'Covers short bumps, but recovery often takes 1–3 years.',
          },
          {
            id: '6to12' as RunwayId,
            emoji: '🟡',
            label: lang === 'bm' ? '6 hingga 12 bulan' : '6 to 12 months',
            sub:
              lang === 'bm'
                ? 'Simpanan bagus—tapi sayang kalau habis untuk bil rawatan.'
                : 'Solid savings—just don’t let one illness wipe it out.',
          },
          {
            id: 'over12' as RunwayId,
            emoji: '🟢',
            label: lang === 'bm' ? 'Lebih daripada 12 bulan' : 'More than 12 months',
            sub:
              lang === 'bm'
                ? 'Disiplin kewangan mantap! Fokus lindungi aset & warisan.'
                : 'Great buffer! Focus on protecting assets & legacy.',
          },
        ],
      },
      {
        key: 'budget' as const,
        badge: lang === 'bm' ? 'Soalan 4 / 4' : 'Question 4 / 4',
        title:
          lang === 'bm'
            ? `Berapa ${term.contributionLower} bulanan yang rasa paling selesa untuk anda?`
            : `What monthly ${term.contributionLower} range feels completely comfortable?`,
        subtitle:
          lang === 'bm'
            ? 'Pelan terbaik ialah pelan yang anda mampu kekalkan tanpa stres.'
            : 'The best plan is one you can keep comfortably without stress.',
        options: [
          {
            id: '120' as BudgetId,
            emoji: '☕',
            label: 'RM 100 – RM 150 / mo',
            sub: lang === 'bm' ? '~RM 4–5 sehari (Asas & mesra bajet)' : '~RM 4–5/day (Essential starter)',
          },
          {
            id: '200' as BudgetId,
            emoji: '🛡️',
            label: 'RM 150 – RM 250 / mo',
            sub:
              lang === 'bm'
                ? '~RM 6–8 sehari (Pilihan paling popular)'
                : '~RM 6–8/day (Most popular sweet spot)',
          },
          {
            id: '300' as BudgetId,
            emoji: '⭐',
            label: 'RM 250 – RM 400 / mo',
            sub:
              lang === 'bm'
                ? '~RM 9–13 sehari (Perubatan + Gaji/CI lengkap)'
                : '~RM 9–13/day (Comprehensive Medical + Income/CI)',
          },
          {
            id: '450' as BudgetId,
            emoji: '👑',
            label: 'RM 400+ / mo',
            sub:
              lang === 'bm'
                ? 'Perlindungan maksimum keluarga & warisan'
                : 'Full family shield & legacy protection',
          },
        ],
      },
    ],
    [lang, term.contributionLower]
  );

  const isComplete = step >= questions.length;

  const result = useMemo(() => {
    let score = 20;

    if (answers.medical === 'personal_high') score += 40;
    else if (answers.medical === 'personal_low') score += 25;
    else if (answers.medical === 'company') score += 12;

    if (answers.runway === 'over12') score += 30;
    else if (answers.runway === '6to12') score += 22;
    else if (answers.runway === '3to6') score += 12;
    else if (answers.runway === 'under3') score += 4;

    if (answers.stage === 'single') score += 10;
    else if (answers.stage === 'parents') score += 5;

    score = Math.min(95, Math.max(15, score));

    const needsMedicalFirst =
      answers.medical === 'none' || answers.medical === 'company';
    const needsIncomeFirst =
      !needsMedicalFirst &&
      (answers.stage === 'family' ||
        answers.stage === 'breadwinner' ||
        answers.runway === 'under3' ||
        answers.runway === '3to6');

    const status =
      score < 45
        ? {
            label: lang === 'bm' ? 'Terdedah Tinggi' : 'High Exposure',
            color: 'text-rose-600 bg-rose-50 border-rose-200',
            barColor: 'bg-rose-500',
          }
        : score < 70
        ? {
            label: lang === 'bm' ? 'Ada Jurang Penting' : 'Notable Gaps',
            color: 'text-amber-700 bg-amber-50 border-amber-200',
            barColor: 'bg-amber-500',
          }
        : {
            label: lang === 'bm' ? 'Asas Kukuh (Boleh Dioptimumkan)' : 'Solid Base (Worth Optimizing)',
            color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
            barColor: 'bg-emerald-500',
          };

    let blindSpotTitle = '';
    let blindSpotDesc = '';
    let recommendedCalc: CalculatorId = 'medical';

    if (needsMedicalFirst) {
      recommendedCalc = 'medical';
      blindSpotTitle =
        answers.medical === 'company'
          ? lang === 'bm'
            ? 'Kebergantungan pada Kad Perubatan Syarikat'
            : 'Relying Only on a Company Medical Card'
          : lang === 'bm'
          ? 'Tiada Perisai Bil Hospital Peribadi'
          : 'No Personal Hospital Bill Shield';
      blindSpotDesc =
        answers.medical === 'company'
          ? lang === 'bm'
            ? 'Kad syarikat biasanya mempunyai had tahunan rendah dan tamat serta-merta jika anda tukar kerja atau sakit berat. Pelan peribadi mengunci kelayakan kesihatan anda hari ini.'
            : 'Company cards often have lower annual limits and vanish the day you change jobs or can no longer work. A personal shield locks in your health eligibility today.'
          : lang === 'bm'
          ? 'Satu kemasukan hospital swasta untuk rawatan serius boleh mencecah RM 60,000–RM 150,000+. Tanpa perisai peribadi, simpanan bertahun-tahun boleh habis sekelip mata.'
          : 'A single serious private hospital stay can easily reach RM 60,000–RM 150,000+. Without a personal shield, years of savings can vanish overnight.';
    } else if (needsIncomeFirst) {
      recommendedCalc = 'income';
      blindSpotTitle = isTakaful
        ? lang === 'bm'
          ? 'Jurang Gantian Gaji & Hibah Keluarga'
          : 'Income Replacement & Hibah Gap'
        : lang === 'bm'
        ? 'Jurang Perlindungan Pendapatan & Sakit Kritikal'
        : 'Income & Critical Illness Protection Gap';
      blindSpotDesc =
        lang === 'bm'
          ? 'Kad perubatan hanya membayar bil hospital—tetapi komitmen bulanan (rumah, kereta, belanja keluarga) tetap berjalan. Pelan gantian gaji melindungi aliran tunai anda.'
          : 'A medical card only pays the hospital—your monthly bills (housing, loans, family expenses) still continue. Income/CI protection keeps cashflow alive.';
    } else {
      recommendedCalc = 'waiting';
      blindSpotTitle =
        lang === 'bm'
          ? 'Semak Had Lama & Kos Menunggu'
          : 'Outdated Limits & Cost of Waiting';
      blindSpotDesc =
        lang === 'bm'
          ? 'Asas anda sudah baik! Langkah bijak seterusnya ialah menyemak sama ada had polisi lama masih sepadan dengan inflasi perubatan 12–15% setahun.'
          : 'You have a good foundation! The smartest next move is checking if your existing limits still keep up with 12–15% annual medical inflation.';
    }

    const budgetNum = Number(answers.budget || '200');
    const budgetText =
      answers.budget === '120'
        ? 'RM 100–150/mo'
        : answers.budget === '200'
        ? 'RM 150–250/mo'
        : answers.budget === '300'
        ? 'RM 250–400/mo'
        : 'RM 400+/mo';

    const stageLabel =
      questions[0].options.find((o) => o.id === answers.stage)?.label || '';
    const medicalLabel =
      questions[1].options.find((o) => o.id === answers.medical)?.label || '';
    const runwayLabel =
      questions[2].options.find((o) => o.id === answers.runway)?.label || '';

    const whatsappMessage =
      lang === 'bm'
        ? `Hai ${advisorName}! Saya baru cuba Semakan Perlindungan 60-Saat anda:\n• Skor: ${score}/100 (${status.label})\n• Fokus utama: ${blindSpotTitle}\n• Situasi: ${stageLabel}\n• Perubatan semasa: ${medicalLabel}\n• Simpanan: ${runwayLabel}\n• Bajet selesa: ${budgetText}\n\nBoleh tunjukkan 2 pilihan ringkas yang sesuai dengan bajet saya?`
        : `Hi ${advisorName}! I just tried your 60-Second Protection Checkup:\n• Score: ${score}/100 (${status.label})\n• #1 Blind Spot: ${blindSpotTitle}\n• Life Stage: ${stageLabel}\n• Current Medical: ${medicalLabel}\n• Savings Buffer: ${runwayLabel}\n• Comfort Budget: ${budgetText}\n\nCould you show me 2 simple options that fit my budget?`;

    return {
      score,
      status,
      blindSpotTitle,
      blindSpotDesc,
      recommendedCalc,
      budgetNum,
      budgetText,
      whatsappMessage,
    };
  }, [answers, advisorName, isTakaful, lang, questions]);

  const zeroPitchInvite =
    lang === 'bm'
      ? `Hai! Saya baru siapkan alat Semakan Perlindungan 60-Saat ni (tiada login, tak perlu isi nombor telefon). Boleh tolong cuba & bagitahu sama ada skor dia rasa tepat tak? 👉 ${checkupShareUrl}`
      : `Hey! I just put together a quick 60-second Malaysia Protection Checkup (no login, no phone number needed). Mind testing it and telling me if the score feels accurate? 👉 ${checkupShareUrl}`;

  const handleSelect = (
    key: keyof Answers,
    val: StageId | MedicalId | RunwayId | BudgetId
  ) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
    setStep((s) => s + 1);
  };

  const handleReset = () => {
    setAnswers({});
    setStep(0);
  };

  const copyText = async (text: string, which: 'link' | 'invite') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedInvite(true);
        setTimeout(() => setCopiedInvite(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-5">
      {/* Agent-Only Zero-Pitch Share Strip */}
      {!isClientView && (
        <div className="no-print rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full badge-accent">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'bm'
                ? 'Tarik Prospek Tanpa Menjual'
                : 'Zero-Pitch Pull Tool'}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {lang === 'bm'
                ? 'Kongsi pautan Semakan 60-Saat di WhatsApp Status / IG Story'
                : 'Drop this 60-Second Checkup on WhatsApp Status, IG Story, or chats'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {lang === 'bm'
                ? 'Prospek jawab 4 soalan santai, nampak jurang sendiri, dan tekan 1 butang untuk WhatsApp anda dengan bajet mereka siap diisi.'
                : 'Prospects tap 4 quick answers, see their own blind spot, and tap 1 button to WhatsApp you with their budget already filled in.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => copyText(zeroPitchInvite, 'invite')}
              className="inline-flex items-center gap-2 rounded-xl btn-primary px-4 py-2.5 text-xs sm:text-sm font-bold shadow-sm transition"
            >
              {copiedInvite ? (
                <Check className="w-4 h-4 text-emerald-300" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copiedInvite
                ? lang === 'bm'
                  ? 'Teks Jemputan Disalin!'
                  : 'Invite Text Copied!'
                : lang === 'bm'
                ? 'Salin Teks "Tolong Cuba" + Link'
                : 'Copy "Mind Testing?" Text + Link'}
            </button>
            <button
              type="button"
              onClick={() => copyText(checkupShareUrl, 'link')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              {copiedLink ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Link2 className="w-4 h-4" />
              )}
              {copiedLink
                ? lang === 'bm'
                  ? 'Pautan Disalin!'
                  : 'Link Copied!'
                : lang === 'bm'
                ? 'Salin Pautan Sahaja'
                : 'Copy Checkup Link'}
            </button>
          </div>
        </div>
      )}

      {/* Interactive Checkup Card */}
      <div className="max-w-3xl mx-auto rounded-3xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
        {/* Hero Header */}
        <div className="surface-hero text-white px-6 py-6 sm:px-8">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-90">
              <ClipboardCheck className="w-4 h-4" />
              {lang === 'bm'
                ? `Semakan ${term.protection} 60-Saat`
                : `60-Second ${term.productLabel} Checkup`}
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 px-3 py-1 text-xs font-semibold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {lang === 'bm' ? 'Mula Semula' : 'Restart'}
              </button>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold mt-2 leading-tight">
            {isComplete
              ? lang === 'bm'
                ? 'Keputusan Semakan Perlindungan Anda'
                : 'Your Protection Reality Check'
              : lang === 'bm'
              ? 'Adakah perlindungan anda cukup untuk kos 2026/2027?'
              : 'Would your current safety net actually hold up today?'}
          </h1>
          <p className="text-xs sm:text-sm opacity-90 mt-1">
            {isComplete
              ? lang === 'bm'
                ? 'Ambil masa anda—panduan ini hanya untuk membantu anda melihat kedudukan semasa dengan jelas dan tenang.'
                : 'Take your time—this guide is simply here to help you see where you stand clearly, at your own pace.'
              : lang === 'bm'
              ? '4 soalan santai • Tiada jawapan salah • Tiada nombor telefon diperlukan • Hanya untuk bantu anda faham'
              : '4 quick taps • No right or wrong answers • No signup needed • Built simply to help you see clearly'}
          </p>

          {/* Progress Bar */}
          <div className="mt-4 h-2 w-full rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-300"
              style={{
                width: `${Math.min(100, (step / questions.length) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {!isComplete ? (
            <div className="space-y-5">
              <div>
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full badge-primary">
                  {questions[step].badge}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-2">
                  {questions[step].title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {questions[step].subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {questions[step].options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelect(questions[step].key, opt.id)}
                    className="group text-left rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-accent-token hover:shadow-md p-4 transition flex items-start gap-3"
                  >
                    <span className="text-2xl leading-none mt-0.5 shrink-0">
                      {opt.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-sm text-slate-900 group-hover:text-primary-token transition">
                        {opt.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {opt.sub}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-accent-token shrink-0 mt-1 transition" />
                  </button>
                ))}
              </div>

              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
                >
                  ← {lang === 'bm' ? 'Soalan sebelumnya' : 'Previous question'}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Score Banner */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl btn-primary flex flex-col items-center justify-center shrink-0 shadow-sm">
                    <span className="text-2xl font-extrabold leading-none">
                      {result.score}
                    </span>
                    <span className="text-[10px] opacity-80 font-bold">/ 100</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {lang === 'bm'
                        ? 'Skor Kesediaan Perlindungan'
                        : 'Protection Readiness Score'}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${result.status.color}`}
                    >
                      {result.score < 70 ? (
                        <ShieldAlert className="w-3.5 h-3.5" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      )}
                      {result.status.label}
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-xs text-slate-500 font-medium">
                    {lang === 'bm' ? 'Bajet Selesa Anda' : 'Your Comfort Budget'}
                  </div>
                  <div className="text-base font-extrabold text-primary-token">
                    {result.budgetText}
                  </div>
                </div>
              </div>

              {/* #1 Blind Spot */}
              <div className="rounded-2xl border-2 border-accent-token bg-white p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-token">
                  <AlertTriangle className="w-4 h-4" />
                  {lang === 'bm' ? 'Jurang #1 Anda' : 'Your #1 Blind Spot'}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {result.blindSpotTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {result.blindSpotDesc}
                </p>
              </div>

              {/* Primary CTA */}
              <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-700 leading-relaxed">
                    {lang === 'bm'
                      ? `Ada soalan atau nak kami bantu terangkan dengan tenang? ${advisorName} boleh sediakan 2 pilihan ringkas dalam bajet ${result.budgetText} untuk anda bandingkan—tiada paksaan langsung.`
                      : `Have questions or want a hand walking through this? ${advisorName} is happy to share 2 simple options inside your ${result.budgetText} comfort zone so you can compare at your own pace—zero obligation.`}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      advisorWhatsapp,
                      result.whatsappMessage
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 text-sm font-bold shadow-sm transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {lang === 'bm'
                      ? `Hantar Skor ke ${advisorName} (2 Pilihan Ringkas)`
                      : `Send Score to ${advisorName} for 2 Simple Options`}
                  </a>

                  {!isClientView && (
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToDecisionWithBudget(
                          result.budgetNum,
                          result.blindSpotTitle
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl btn-accent px-4 py-3 text-sm font-bold shadow-sm transition"
                    >
                      <Sparkles className="w-4 h-4" />
                      {lang === 'bm'
                        ? 'Bina Kad 2 Pilihan Sekarang'
                        : 'Build 2-Option Card Now'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onJumpToCalculator(result.recommendedCalc)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-4 py-3 text-sm font-semibold transition"
                  >
                    <BarChart3 className="w-4 h-4" />
                    {lang === 'bm'
                      ? 'Lihat Kalkulator Berkaitan'
                      : 'Explore Matching Calculator'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
