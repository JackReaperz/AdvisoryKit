import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Copy,
  HeartHandshake,
  Lightbulb,
  Link2,
  MessageCircle,
  RotateCcw,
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
  renderRecommendedVisual?: (calc: CalculatorId) => React.ReactNode;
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
  renderRecommendedVisual,
}) => {
  const term = getTerm(planMode, lang);
  const isTakaful = planMode === 'takaful';
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [selectedVisual, setSelectedVisual] = useState<CalculatorId | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);

  const questions = useMemo(
    () => [
      {
        key: 'stage' as const,
        badge: lang === 'bm' ? 'Langkah 1 / 4' : 'Step 1 of 4',
        title:
          lang === 'bm'
            ? 'Untuk siapa anda sedang membina ketenangan kewangan hari ini?'
            : 'Who are you building financial peace of mind for today?',
        subtitle:
          lang === 'bm'
            ? 'Pilih yang paling dekat dengan fasa hidup anda sekarang.'
            : 'Pick the closest match to your current chapter in life.',
        options: [
          {
            id: 'single' as StageId,
            emoji: '🧑',
            label:
              lang === 'bm'
                ? 'Diri sendiri dahulu'
                : 'Myself first (Independent)',
            sub:
              lang === 'bm'
                ? 'Fokus: kekalkan simpanan untuk impian & masa depan sendiri.'
                : 'Focus: keep savings working for your own goals & freedom.',
          },
          {
            id: 'parents' as StageId,
            emoji: '🏡',
            label:
              lang === 'bm'
                ? 'Saya turut membantu ibu bapa'
                : 'Supporting parents along the way',
            sub:
              lang === 'bm'
                ? 'Fokus: pastikan sokongan untuk keluarga sentiasa terjamin.'
                : 'Focus: keep family support steady no matter what happens.',
          },
          {
            id: 'family' as StageId,
            emoji: '👨‍👩‍👧',
            label:
              lang === 'bm'
                ? 'Pasangan / Anak-anak'
                : 'Partner / Growing family',
            sub:
              lang === 'bm'
                ? 'Fokus: lindungi gaya hidup & keselesaan orang tersayang.'
                : 'Focus: keep your household comfortable and stress-free.',
          },
          {
            id: 'breadwinner' as StageId,
            emoji: '🛡️',
            label:
              lang === 'bm'
                ? 'Keluarga + komitmen rumah / pinjaman'
                : 'Family + home / major commitments',
            sub:
              lang === 'bm'
                ? 'Fokus: pastikan semua komitmen & aset keluarga terpelihara.'
                : 'Focus: keep your home, cashflow & family plans secure.',
          },
        ],
      },
      {
        key: 'medical' as const,
        badge: lang === 'bm' ? 'Langkah 2 / 4' : 'Step 2 of 4',
        title:
          lang === 'bm'
            ? 'Apakah sokongan perubatan yang anda ada sekarang?'
            : 'What kind of medical support do you currently have?',
        subtitle:
          lang === 'bm'
            ? 'Ini membantu kami faham apa yang sudah baik dan apa yang boleh ditambah baik.'
            : 'This helps us see what’s already working for you today.',
        options: [
          {
            id: 'none' as MedicalId,
            emoji: '🌱',
            label:
              lang === 'bm'
                ? 'Baru nak mula (belum ada kad peribadi)'
                : 'Starting fresh (no personal card yet)',
            sub:
              lang === 'bm'
                ? 'Masa yang bagus untuk bina asas yang ringkas & mampu milik.'
                : 'A clean slate—easy to start simple and budget-friendly.',
          },
          {
            id: 'company' as MedicalId,
            emoji: '🏢',
            label:
              lang === 'bm'
                ? 'Ada kad perubatan syarikat'
                : 'Covered by a company medical card',
            sub:
              lang === 'bm'
                ? 'Permulaan yang baik! Bagus untuk semak had & pelan peribadi.'
                : 'A helpful perk! Worth knowing how to complement it long-term.',
          },
          {
            id: 'personal_low' as MedicalId,
            emoji: '💳',
            label:
              lang === 'bm'
                ? 'Ada kad peribadi (lama / tak pasti hadnya)'
                : 'Personal medical card (older or unsure of limit)',
            sub:
              lang === 'bm'
                ? 'Langkah bijak! Mungkin cuma perlu semakan ringkas.'
                : 'Great habit! A quick review can confirm it still fits today.',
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
                ? 'Asas yang sangat kukuh—mudah untuk optimumkan bahagian lain.'
                : 'Strong setup already—easy to fine-tune income or legacy goals.',
          },
        ],
      },
      {
        key: 'runway' as const,
        badge: lang === 'bm' ? 'Langkah 3 / 4' : 'Step 3 of 4',
        title:
          lang === 'bm'
            ? 'Jika anda perlukan 6 bulan cuti untuk berehat & pulih, berapa lama simpanan selesa menampung bil?'
            : 'If you ever needed 6 months off work to rest and recover, how long would your savings comfortably cover your bills?',
        subtitle:
          lang === 'bm'
            ? 'Tiada jawapan salah—ini sekadar membantu anda lihat keselesaan aliran tunai.'
            : 'No right or wrong answer—just a gentle look at your cashflow comfort.',
        options: [
          {
            id: 'under3' as RunwayId,
            emoji: '🌱',
            label: lang === 'bm' ? 'Bawah 3 bulan' : 'Under 3 months',
            sub:
              lang === 'bm'
                ? 'Pelan kecil boleh bantu beri ruang bernafas yang jauh lebih lega.'
                : 'A small backup plan can buy a lot of extra breathing room.',
          },
          {
            id: '3to6' as RunwayId,
            emoji: '🌿',
            label: lang === 'bm' ? 'Sekitar 3 hingga 6 bulan' : 'Around 3 to 6 months',
            sub:
              lang === 'bm'
                ? 'Asas kecemasan yang baik—bagus untuk elak guna simpanan sendiri.'
                : 'Solid emergency habit—nice to keep that savings untouched.',
          },
          {
            id: '6to12' as RunwayId,
            emoji: '✨',
            label: lang === 'bm' ? '6 hingga 12 bulan' : '6 to 12 months',
            sub:
              lang === 'bm'
                ? 'Disiplin simpanan yang mantap! Lindungi supaya ia terus berkembang.'
                : 'Great savings discipline! Keep it working for your future goals.',
          },
          {
            id: 'over12' as RunwayId,
            emoji: '🌟',
            label: lang === 'bm' ? 'Lebih 12 bulan' : 'Over 12 months',
            sub:
              lang === 'bm'
                ? 'Kusyen kewangan yang hebat! Fokus pada pengurusan aset & warisan.'
                : 'Impressive cushion! Focus shifts smoothly to wealth & legacy.',
          },
        ],
      },
      {
        key: 'budget' as const,
        badge: lang === 'bm' ? 'Langkah 4 / 4' : 'Step 4 of 4',
        title:
          lang === 'bm'
            ? `Jika anda ingin peruntukkan ${term.contributionLower} bulanan untuk ketenangan fikiran, julat mana paling selesa?`
            : `If you set aside a monthly ${term.contributionLower} for peace of mind, what range feels completely comfortable?`,
        subtitle:
          lang === 'bm'
            ? 'Pelan terbaik sentiasa bermula dengan jumlah yang selesa dan tidak membebankan.'
            : 'The best plan always fits comfortably inside your everyday lifestyle.',
        options: [
          {
            id: '120' as BudgetId,
            emoji: '☕',
            label: 'RM 100 – RM 150 / mo',
            sub:
              lang === 'bm'
                ? '~RM 4–5 sehari (Ringkas & mesra bajet)'
                : '~RM 4–5/day (Light & budget-friendly)',
          },
          {
            id: '200' as BudgetId,
            emoji: '🛡️',
            label: 'RM 150 – RM 250 / mo',
            sub:
              lang === 'bm'
                ? '~RM 6–8 sehari (Keseimbangan paling popular)'
                : '~RM 6–8/day (Most popular balance)',
          },
          {
            id: '300' as BudgetId,
            emoji: '⭐',
            label: 'RM 250 – RM 400 / mo',
            sub:
              lang === 'bm'
                ? '~RM 9–13 sehari (Perubatan + Gantian Pendapatan)'
                : '~RM 9–13/day (Medical + Income peace of mind)',
          },
          {
            id: '450' as BudgetId,
            emoji: '👑',
            label: 'RM 400+ / mo',
            sub:
              lang === 'bm'
                ? 'Perlindungan menyeluruh untuk keluarga & warisan'
                : 'Comprehensive family & legacy planning',
          },
        ],
      },
    ],
    [lang, term.contributionLower]
  );

  const isComplete = step >= questions.length;

  const result = useMemo(() => {
    let score = 25;

    if (answers.medical === 'personal_high') score += 38;
    else if (answers.medical === 'personal_low') score += 26;
    else if (answers.medical === 'company') score += 16;

    if (answers.runway === 'over12') score += 27;
    else if (answers.runway === '6to12') score += 20;
    else if (answers.runway === '3to6') score += 12;
    else if (answers.runway === 'under3') score += 5;

    if (answers.stage === 'single') score += 10;
    else if (answers.stage === 'parents') score += 6;

    score = Math.min(96, Math.max(25, score));

    const needsMedicalFirst =
      answers.medical === 'none' || answers.medical === 'company';
    const needsIncomeFirst =
      !needsMedicalFirst &&
      (answers.stage === 'family' ||
        answers.stage === 'breadwinner' ||
        answers.runway === 'under3' ||
        answers.runway === '3to6');

    const status =
      score < 48
        ? {
            label: lang === 'bm' ? 'Titik Permulaan Baik' : 'Fresh Starting Point',
            color: 'text-sky-700 bg-sky-50 border-sky-200',
          }
        : score < 72
        ? {
            label:
              lang === 'bm'
                ? 'Asas Baik — Boleh Diperkukuh'
                : 'Good Start — Room to Strengthen',
            color: 'text-teal-700 bg-teal-50 border-teal-200',
          }
        : {
            label: lang === 'bm' ? 'Asas Sangat Kukuh' : 'Strong Foundation',
            color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
          };

    // Always validate what the user is ALREADY doing well first!
    let strengthNote = '';
    if (answers.medical === 'personal_high') {
      strengthNote =
        lang === 'bm'
          ? 'Anda sudah mempunyai kad perubatan peribadi had tinggi—itu langkah bijak yang meletakkan anda jauh ke hadapan!'
          : 'You already have a high-limit personal medical card in place—that’s a smart move that puts you ahead of most people!';
    } else if (answers.runway === '6to12' || answers.runway === 'over12') {
      strengthNote =
        lang === 'bm'
          ? 'Anda berjaya membina simpanan kecemasan yang sangat baik—disiplin kewangan seperti ini memang patut dijaga supaya terus berkembang.'
          : 'You’ve built a healthy savings cushion—that kind of financial discipline is awesome and worth keeping intact for your goals.';
    } else if (answers.medical === 'company') {
      strengthNote =
        lang === 'bm'
          ? 'Mempunyai kad perubatan syarikat ialah permulaan yang sangat membantu—dan mengambil 60 saat untuk menyemak pilihan hari ini menunjukkan anda peka tentang masa depan.'
          : 'Having a company medical card is a helpful head start—and taking 60 seconds to check your options today shows you care about staying prepared.';
    } else if (answers.medical === 'personal_low') {
      strengthNote =
        lang === 'bm'
          ? 'Anda sudah pun memulakan perlindungan peribadi sendiri—itu tabiat kewangan yang sangat bagus!'
          : 'You’ve already taken the step to own a personal medical card—that’s a great financial habit to have.';
    } else {
      strengthNote =
        lang === 'bm'
          ? 'Mengambil 60 saat untuk melihat gambaran kewangan anda hari ini sudah pun langkah pertama yang paling bijak—tiada tekanan, bermula ringkas itu lebih baik.'
          : 'Taking 60 seconds to get clarity on your finances is already a smart first move—starting fresh means you can build something simple that actually fits your life.';
    }

    let nextStepTitle = '';
    let nextStepDesc = '';
    let recommendedCalc: CalculatorId = 'medical';

    if (needsMedicalFirst) {
      recommendedCalc = 'medical';
      nextStepTitle =
        answers.medical === 'company'
          ? lang === 'bm'
            ? 'Tambah Perisai Peribadi yang Ikut Anda Ke Mana Sahaja'
            : 'Add a Personal Safety Net That Moves With You'
          : lang === 'bm'
          ? 'Bina Perisai Perubatan Ringkas supaya Simpanan Kekal Milik Anda'
          : 'Keep Your Hard-Earned Savings Working for Your Goals';
      nextStepDesc =
        answers.medical === 'company'
          ? lang === 'bm'
            ? 'Kad syarikat sangat membantu ketika bekerja di sana. Mempunyai pelan peribadi kecil memberi anda kebebasan untuk bertukar kerjaya atau berehat pada bila-bila masa sambil mengunci kadar kesihatan anda hari ini.'
            : 'Your company card is a great perk while you’re there. Pairing it with a personal plan gives you the freedom to switch jobs or take a break anytime, while locking in your healthy rates today.'
          : lang === 'bm'
          ? 'Dengan pelan perubatan asas yang sesuai bajet, anda tidak perlu menyentuh simpanan atau pelaburan sendiri jika perlukan rawatan hospital swasta—ketenangan fikiran yang mudah dan praktikal.'
          : 'A simple, budget-friendly personal medical plan lets your savings stay focused on travel, investments, or family goals—giving you calm, practical peace of mind.';
    } else if (needsIncomeFirst) {
      recommendedCalc = 'income';
      nextStepTitle = isTakaful
        ? lang === 'bm'
          ? 'Kukuhkan Pelan Gantian Gaji & Hibah Keluarga'
          : 'Strengthen Your Income & Family Hibah Cushion'
        : lang === 'bm'
        ? 'Kukuhkan Kusyen Pendapatan & Pemulihan'
        : 'Give Yourself Extra Recovery & Cashflow Freedom';
      nextStepDesc =
        lang === 'bm'
          ? 'Kad perubatan menjaga bil hospital dengan baik, manakala pelan gantian pendapatan memastikan komitmen bulanan keluarga tetap berjalan lancar supaya anda boleh fokus berehat dan pulih dengan tenang.'
          : 'Your medical card takes care of hospital bills, while an income/recovery cushion keeps everyday bills covered—so you and your loved ones can focus 100% on resting and recovering comfortably.';
    } else {
      recommendedCalc = 'waiting';
      nextStepTitle =
        lang === 'bm'
          ? 'Semakan Ringkas untuk Pastikan Pelan Kekal Optimum'
          : 'A Quick Tune-Up to Keep Your Plan Future-Ready';
      nextStepDesc =
        lang === 'bm'
          ? 'Asas anda sudah mantap! Semakan santai setahun sekali membantu memastikan had perlindungan anda terus seiring dengan kos semasa dan matlamat baharu anda.'
          : 'Your foundation is already solid! A quick annual check-in simply makes sure your coverage keeps pace with today’s costs and any new life goals you’re excited about.';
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
        ? `Hai ${advisorName}! Saya baru cuba Panduan Perlindungan 60-Saat anda:\n• Gambaran: ${score}/100 (${status.label})\n• Langkah seterusnya: ${nextStepTitle}\n• Fasa hidup: ${stageLabel}\n• Sokongan perubatan: ${medicalLabel}\n• Kusyen simpanan: ${runwayLabel}\n• Bajet selesa: ${budgetText}\n\nBoleh kongsikan 2 pilihan ringkas dalam julat bajet ini untuk saya lihat dengan santai?`
        : `Hi ${advisorName}! I just tried your 60-Second Protection Guide:\n• Snapshot: ${score}/100 (${status.label})\n• Smart Next Step: ${nextStepTitle}\n• Chapter: ${stageLabel}\n• Current Medical: ${medicalLabel}\n• Savings Comfort: ${runwayLabel}\n• Comfort Range: ${budgetText}\n\nCould you share 2 simple options around this range for me to explore at my own pace?`;

    return {
      score,
      status,
      strengthNote,
      nextStepTitle,
      nextStepDesc,
      recommendedCalc,
      budgetNum,
      budgetText,
      whatsappMessage,
    };
  }, [answers, advisorName, isTakaful, lang, questions]);

  const zeroPitchInvite =
    lang === 'bm'
      ? `Hai! Saya baru siapkan Panduan Perlindungan 60-Saat yang santai ni (tiada login, tak perlu isi nombor telefon). Boleh tolong cuba & bagitahu sama ada penjelasan dia senang faham tak? 👉 ${checkupShareUrl}`
      : `Hey! I put together a calm 60-second Protection Guide (no login, no phone number needed) to help people visualize their coverage clearly. Mind testing it and telling me if it feels helpful? 👉 ${checkupShareUrl}`;

  const handleSelect = (
    key: keyof Answers,
    val: StageId | MedicalId | RunwayId | BudgetId
  ) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
    setStep((s) => s + 1);
  };

  const handleReset = () => {
    setAnswers({});
    setSelectedVisual(null);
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
                ? 'Kongsi pautan Panduan 60-Saat di WhatsApp Status / IG Story'
                : 'Drop this calm 60-Second Guide on WhatsApp Status, IG Story, or chats'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {lang === 'bm'
                ? 'Prospek jawab 4 soalan santai, lihat apa yang sudah baik + 1 langkah bijak, dan tekan 1 butang untuk WhatsApp anda.'
                : 'Prospects tap 4 calm answers, see what they’re already doing well + 1 smart next step, and tap 1 button to message you.'}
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
                ? `Panduan ${term.protection} 60-Saat`
                : `60-Second ${term.productLabel} Guide`}
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 px-3 py-1 text-xs font-semibold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {lang === 'bm' ? 'Mula Semula' : 'Start Over'}
              </button>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold mt-2 leading-tight">
            {isComplete
              ? lang === 'bm'
                ? 'Gambaran Perlindungan Peribadi Anda'
                : 'Your Personal Protection Snapshot'
              : lang === 'bm'
              ? 'Lihat gambaran perlindungan anda dalam 60 saat'
              : 'See your protection snapshot in 60 seconds'}
          </h1>
          <p className="text-xs sm:text-sm opacity-90 mt-1">
            {isComplete
              ? lang === 'bm'
                ? 'Ambil masa anda—panduan ini hanya untuk membantu anda melihat apa yang sudah baik dan langkah seterusnya dengan tenang.'
                : 'Take your time—this guide is simply here to highlight what’s already working and one calm next step.'
              : lang === 'bm'
              ? '4 pilihan pantas • Tiada jawapan salah • Tiada nombor telefon diperlukan • Hanya untuk bantu anda faham'
              : '4 quick taps • No right or wrong answers • No signup needed • Built simply to bring clarity'}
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
                  ← {lang === 'bm' ? 'Langkah sebelumnya' : 'Previous step'}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Calm Snapshot Banner */}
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
                        ? 'Gambaran Ketenangan Anda'
                        : 'Your Peace-of-Mind Snapshot'}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${result.status.color}`}
                    >
                      {result.score >= 72 ? (
                        <ShieldCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Compass className="w-3.5 h-3.5" />
                      )}
                      {result.status.label}
                    </span>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-xs text-slate-500 font-medium">
                    {lang === 'bm' ? 'Julat Selesa Anda' : 'Your Comfort Range'}
                  </div>
                  <div className="text-base font-extrabold text-primary-token">
                    {result.budgetText}
                  </div>
                </div>
              </div>

              {/* 1. Validate What They're Already Doing Well */}
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5 flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    {lang === 'bm'
                      ? 'Apa yang Anda Sudah Lakukan dengan Baik'
                      : 'What You’re Already Doing Well'}
                  </div>
                  <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                    {result.strengthNote}
                  </p>
                </div>
              </div>

              {/* 2. Calm, Empowering Smart Next Step */}
              <div className="rounded-2xl border-2 border-accent-token bg-white p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-accent-token">
                  <Lightbulb className="w-4 h-4" />
                  {lang === 'bm'
                    ? '1 Langkah Bijak Seterusnya'
                    : 'Your #1 Smart Next Step'}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {result.nextStepTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {result.nextStepDesc}
                </p>
              </div>

              {/* Supportive, Zero-Pressure CTA */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-700 leading-relaxed">
                    {lang === 'bm'
                      ? `Ingin terokai 2 pilihan ringkas dalam julat ${result.budgetText}—sekadar untuk lihat apa yang sesuai untuk anda? ${advisorName} sedia membantu dengan santai, tiada paksaan langsung.`
                      : `Curious to see 2 simple options inside your ${result.budgetText} range—just to explore what’s possible? ${advisorName} is happy to walk you through them at your own pace, with zero obligation.`}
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
                      ? `Terokai 2 Pilihan Ringkas dengan ${advisorName}`
                      : `Explore 2 Simple Options with ${advisorName}`}
                  </a>

                  {!isClientView && (
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToDecisionWithBudget(
                          result.budgetNum,
                          result.nextStepTitle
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

                  {!isClientView && (
                    <button
                      type="button"
                      onClick={() => onJumpToCalculator(result.recommendedCalc)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-4 py-3 text-sm font-semibold transition"
                    >
                      <BarChart3 className="w-4 h-4" />
                      {lang === 'bm'
                        ? 'Buka Kalkulator Penuh'
                        : 'Open Full Calculator'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Guided 1-Flow Step 2: Auto-Show Their #1 Match + Optional Explorer for the Other 2 */}
      {isComplete && renderRecommendedVisual && (() => {
        const activeVisual = selectedVisual || result.recommendedCalc;
        const visualTabs: { id: CalculatorId; emoji: string; en: string; bm: string }[] = [
          {
            id: 'medical',
            emoji: '🏥',
            en: 'Medical Shield',
            bm: 'Perisai Perubatan',
          },
          {
            id: 'income',
            emoji: '🏡',
            en: isTakaful ? 'Income & Hibah' : 'Income & Family',
            bm: isTakaful ? 'Gaji & Hibah' : 'Gaji & Keluarga',
          },
          {
            id: 'waiting',
            emoji: '🪙',
            en: 'Cost of Waiting',
            bm: 'Kos Menunggu',
          },
        ];

        return (
          <div className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 px-1">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full badge-primary">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'bm'
                    ? 'Langkah 2: Lihat Visual Anda'
                    : 'Step 2 of Your Guide: See It Visually'}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                  {lang === 'bm'
                    ? 'Terokai visual di bawah mengikut keselesaan anda'
                    : 'Explore your matched visual—or peek at the others anytime'}
                </h2>
              </div>

              {/* Clean 3-Pill Visual Switcher */}
              <div className="flex flex-wrap items-center gap-2">
                {visualTabs.map((tab) => {
                  const isActive = activeVisual === tab.id;
                  const isBestMatch = result.recommendedCalc === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedVisual(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold border transition ${
                        isActive
                          ? 'btn-primary border-primary-token shadow-sm'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{tab.emoji}</span>
                      <span>{lang === 'bm' ? tab.bm : tab.en}</span>
                      {isBestMatch && (
                        <span
                          className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'badge-accent'
                          }`}
                        >
                          {lang === 'bm' ? 'Terbaik' : 'Best Match'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {renderRecommendedVisual(activeVisual)}
          </div>
        );
      })()}
    </div>
  );
};
