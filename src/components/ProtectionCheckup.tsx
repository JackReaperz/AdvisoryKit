import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Coffee,
  Copy,
  CreditCard,
  Crown,
  HeartHandshake,
  Home,
  Link2,
  MessageCircle,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  Wallet,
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
        kicker: lang === 'bm' ? 'LANGKAH 01 / 04' : 'STEP 01 / 04',
        title:
          lang === 'bm'
            ? 'Untuk siapa anda membina ketenangan kewangan hari ini?'
            : 'Who are you building financial peace of mind for today?',
        options: [
          {
            id: 'single' as StageId,
            Icon: User,
            label: lang === 'bm' ? 'Diri sendiri dahulu' : 'Myself first',
            sub:
              lang === 'bm'
                ? 'Kekalkan simpanan untuk impian & kebebasan sendiri'
                : 'Keep savings working for your own goals & freedom',
          },
          {
            id: 'parents' as StageId,
            Icon: HeartHandshake,
            label:
              lang === 'bm'
                ? 'Turut membantu ibu bapa'
                : 'Supporting parents along the way',
            sub:
              lang === 'bm'
                ? 'Pastikan sokongan keluarga sentiasa terjamin'
                : 'Keep family support steady no matter what happens',
          },
          {
            id: 'family' as StageId,
            Icon: Users,
            label: lang === 'bm' ? 'Pasangan & anak-anak' : 'Partner & growing family',
            sub:
              lang === 'bm'
                ? 'Lindungi gaya hidup & keselesaan orang tersayang'
                : 'Keep your household comfortable and stress-free',
          },
          {
            id: 'breadwinner' as StageId,
            Icon: Home,
            label:
              lang === 'bm'
                ? 'Keluarga + komitmen rumah / pinjaman'
                : 'Family + home & major commitments',
            sub:
              lang === 'bm'
                ? 'Pastikan semua aset & aliran tunai terpelihara'
                : 'Keep your home, cashflow & future plans secure',
          },
        ],
      },
      {
        key: 'medical' as const,
        kicker: lang === 'bm' ? 'LANGKAH 02 / 04' : 'STEP 02 / 04',
        title:
          lang === 'bm'
            ? 'Apakah sokongan perubatan yang anda ada sekarang?'
            : 'What kind of medical support do you currently have?',
        options: [
          {
            id: 'none' as MedicalId,
            Icon: Sparkles,
            label:
              lang === 'bm'
                ? 'Baru nak mula (tiada kad peribadi)'
                : 'Starting fresh — no personal card yet',
            sub:
              lang === 'bm'
                ? 'Mudah untuk bina asas yang ringkas & mesra bajet'
                : 'A clean slate to start simple and budget-friendly',
          },
          {
            id: 'company' as MedicalId,
            Icon: Building2,
            label:
              lang === 'bm'
                ? 'Kad perubatan syarikat sahaja'
                : 'Covered by a company medical card',
            sub:
              lang === 'bm'
                ? 'Permulaan baik — bagus lihat bagaimana ia berfungsi jangka panjang'
                : 'A helpful perk — worth seeing how it holds up long-term',
          },
          {
            id: 'personal_low' as MedicalId,
            Icon: CreditCard,
            label:
              lang === 'bm'
                ? 'Kad peribadi (lama / tak pasti hadnya)'
                : 'Personal medical card (older or unsure of limit)',
            sub:
              lang === 'bm'
                ? 'Tabiat bagus — semakan ringkas pastikan ia masih sesuai'
                : 'Great habit — a quick look confirms it still fits today',
          },
          {
            id: 'personal_high' as MedicalId,
            Icon: ShieldCheck,
            label:
              lang === 'bm'
                ? 'Kad peribadi had tinggi (RM 1J+)'
                : 'Personal high-limit medical card (RM 1M+)',
            sub:
              lang === 'bm'
                ? 'Asas kukuh — mudah optimumkan pendapatan & warisan'
                : 'Strong setup — easy to fine-tune income or legacy goals',
          },
        ],
      },
      {
        key: 'runway' as const,
        kicker: lang === 'bm' ? 'LANGKAH 03 / 04' : 'STEP 03 / 04',
        title:
          lang === 'bm'
            ? 'Jika perlukan 6 bulan cuti untuk pulih, berapa lama simpanan selesa menampung bil?'
            : 'If you ever needed 6 months off work to recover, how long would savings cover your bills?',
        options: [
          {
            id: 'under3' as RunwayId,
            Icon: Clock,
            label: lang === 'bm' ? 'Bawah 3 bulan' : 'Under 3 months',
            sub:
              lang === 'bm'
                ? 'Pelan kecil memberi ruang bernafas jauh lebih lega'
                : 'A small backup plan buys meaningful breathing room',
          },
          {
            id: '3to6' as RunwayId,
            Icon: Wallet,
            label: lang === 'bm' ? '3 hingga 6 bulan' : '3 to 6 months',
            sub:
              lang === 'bm'
                ? 'Asas kecemasan baik — elak guna simpanan sendiri'
                : 'Solid emergency habit — keep that savings untouched',
          },
          {
            id: '6to12' as RunwayId,
            Icon: Shield,
            label: lang === 'bm' ? '6 hingga 12 bulan' : '6 to 12 months',
            sub:
              lang === 'bm'
                ? 'Disiplin simpanan mantap — lindungi supaya terus berkembang'
                : 'Great discipline — keep it working for future goals',
          },
          {
            id: 'over12' as RunwayId,
            Icon: ShieldCheck,
            label: lang === 'bm' ? 'Lebih 12 bulan' : 'Over 12 months',
            sub:
              lang === 'bm'
                ? 'Kusyen kewangan hebat — fokus pada pengurusan aset & warisan'
                : 'Impressive cushion — focus shifts to wealth & legacy',
          },
        ],
      },
      {
        key: 'budget' as const,
        kicker: lang === 'bm' ? 'LANGKAH 04 / 04' : 'STEP 04 / 04',
        title:
          lang === 'bm'
            ? `Julat ${term.contributionLower} bulanan mana yang rasa paling selesa untuk anda?`
            : `What monthly ${term.contributionLower} range feels completely comfortable?`,
        options: [
          {
            id: '120' as BudgetId,
            Icon: Coffee,
            label: 'RM 100 – RM 150 / mo',
            sub: lang === 'bm' ? '~RM 4–5 sehari · Ringkas & mesra bajet' : '~RM 4–5/day · Light & budget-friendly',
          },
          {
            id: '200' as BudgetId,
            Icon: Shield,
            label: 'RM 150 – RM 250 / mo',
            sub: lang === 'bm' ? '~RM 6–8 sehari · Keseimbangan paling popular' : '~RM 6–8/day · Most popular balance',
          },
          {
            id: '300' as BudgetId,
            Icon: ShieldCheck,
            label: 'RM 250 – RM 400 / mo',
            sub: lang === 'bm' ? '~RM 9–13 sehari · Perubatan + Gantian Gaji' : '~RM 9–13/day · Medical + Income shield',
          },
          {
            id: '450' as BudgetId,
            Icon: Crown,
            label: 'RM 400+ / mo',
            sub: lang === 'bm' ? 'Perlindungan menyeluruh keluarga & warisan' : 'Comprehensive family & legacy planning',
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

    const statusLabel =
      score < 48
        ? lang === 'bm'
          ? 'Titik Permulaan Baik'
          : 'Fresh Starting Point'
        : score < 72
        ? lang === 'bm'
          ? 'Asas Baik · Boleh Diperkukuh'
          : 'Good Start · Room to Strengthen'
        : lang === 'bm'
        ? 'Asas Sangat Kukuh'
        : 'Strong Foundation';

    let strengthNote = '';
    if (answers.medical === 'personal_high') {
      strengthNote =
        lang === 'bm'
          ? 'Anda sudah memiliki kad perubatan peribadi had tinggi — langkah bijak yang meletakkan anda jauh ke hadapan.'
          : 'You already have a high-limit personal medical card — a smart move that puts you ahead of most people.';
    } else if (answers.runway === '6to12' || answers.runway === 'over12') {
      strengthNote =
        lang === 'bm'
          ? 'Anda berjaya membina simpanan kecemasan yang mantap — disiplin kewangan yang patut dikekalkan.'
          : 'You’ve built a healthy savings cushion — great financial discipline worth keeping intact for your goals.';
    } else if (answers.medical === 'company') {
      strengthNote =
        lang === 'bm'
          ? 'Mempunyai kad perubatan syarikat ialah permulaan yang baik, dan menyemak pilihan hari ini menunjukkan anda peka.'
          : 'Having a company medical card is a helpful head start, and taking 60 seconds to review your setup shows foresight.';
    } else {
      strengthNote =
        lang === 'bm'
          ? 'Mengambil 60 saat untuk melihat gambaran kewangan anda hari ini sudah pun langkah pertama yang paling bijak.'
          : 'Taking 60 seconds to get clarity on your finances is already a smart first move — starting fresh keeps things simple.';
    }

    let nextStepTitle = '';
    let nextStepDesc = '';
    let recommendedCalc: CalculatorId = 'medical';

    if (needsMedicalFirst) {
      recommendedCalc = 'medical';
      nextStepTitle =
        answers.medical === 'company'
          ? lang === 'bm'
            ? 'Tambah Perisai Peribadi yang Ikut Anda'
            : 'Add a Personal Safety Net That Moves With You'
          : lang === 'bm'
          ? 'Lindungi Simpanan Anda daripada Bil Hospital'
          : 'Keep Your Hard-Earned Savings for Your Goals';
      nextStepDesc =
        answers.medical === 'company'
          ? lang === 'bm'
            ? 'Kad syarikat membantu ketika bekerja di sana; pelan peribadi memberi kebebasan untuk bertukar kerjaya sambil mengunci kadar kesihatan hari ini.'
            : 'A personal plan complements your company card so you stay covered across job changes while locking in healthy rates today.'
          : lang === 'bm'
          ? 'Pelan perubatan asas membolehkan simpanan anda terus digunakan untuk matlamat hidup, bukan bil hospital.'
          : 'A simple personal medical plan keeps your savings focused on life goals instead of unexpected hospital bills.';
    } else if (needsIncomeFirst) {
      recommendedCalc = 'income';
      nextStepTitle = isTakaful
        ? lang === 'bm'
          ? 'Kukuhkan Gantian Gaji & Hibah Keluarga'
          : 'Strengthen Your Income & Family Hibah Cushion'
        : lang === 'bm'
        ? 'Kukuhkan Kusyen Pendapatan & Pemulihan'
        : 'Give Yourself Extra Recovery & Cashflow Freedom';
      nextStepDesc =
        lang === 'bm'
          ? 'Kad perubatan menjaga bil hospital; pelan gantian gaji memastikan bil harian keluarga tetap berjalan lancar.'
          : 'Medical cards pay the hospital; an income cushion keeps everyday bills covered while you rest and recover.';
    } else {
      recommendedCalc = 'waiting';
      nextStepTitle =
        lang === 'bm'
          ? 'Semakan Ringkas untuk Kekal Optimum'
          : 'A Quick Tune-Up to Stay Future-Ready';
      nextStepDesc =
        lang === 'bm'
          ? 'Asas anda sudah kukuh — pastikan had perlindungan terus seiring dengan kos semasa dan matlamat baharu.'
          : 'Your foundation is strong — just make sure your coverage keeps pace with rising costs and new goals.';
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
        ? `Hai ${advisorName}! Saya baru cuba Panduan Perlindungan 60-Saat:\n• Gambaran: ${score}/100 (${statusLabel})\n• Langkah seterusnya: ${nextStepTitle}\n• Fasa hidup: ${stageLabel}\n• Sokongan perubatan: ${medicalLabel}\n• Kusyen simpanan: ${runwayLabel}\n• Julat selesa: ${budgetText}\n\nBoleh kongsikan 2 pilihan ringkas dalam julat ini untuk saya lihat dengan santai?`
        : `Hi ${advisorName}! I just tried the 60-Second Protection Guide:\n• Snapshot: ${score}/100 (${statusLabel})\n• Smart Next Step: ${nextStepTitle}\n• Chapter: ${stageLabel}\n• Current Medical: ${medicalLabel}\n• Savings Comfort: ${runwayLabel}\n• Comfort Range: ${budgetText}\n\nCould you share 2 simple options around this range for me to explore at my own pace?`;

    return {
      score,
      statusLabel,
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
      ? `Hai! Saya baru siapkan Panduan Perlindungan 60-Saat yang santai ni (tiada login, tak perlu isi nombor telefon). Boleh tolong cuba & bagitahu sama ada visual dia senang faham tak? 👉 ${checkupShareUrl}`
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

  const activeVisual = selectedVisual || result.recommendedCalc;
  const visualTabs: { id: CalculatorId; en: string; bm: string }[] = [
    { id: 'medical', en: 'Medical Shield', bm: 'Perisai Perubatan' },
    {
      id: 'income',
      en: isTakaful ? 'Income & Hibah' : 'Income & Family',
      bm: isTakaful ? 'Gaji & Hibah' : 'Gaji & Keluarga',
    },
    { id: 'waiting', en: 'Cost of Waiting', bm: 'Kos Menunggu' },
  ];

  return (
    <div className="space-y-8">
      {/* Agent-Only Minimal Share Strip */}
      {!isClientView && (
        <div className="no-print pb-5 border-b border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="editorial-kicker">
              {lang === 'bm' ? 'PAUTAN KONGSI KLIEN' : 'CLIENT SHARE LINK'}
            </div>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'bm'
                ? 'Kongsi pautan 60-Saat ini di WhatsApp Status atau IG Story — prospek terus masuk ke paparan klien.'
                : 'Share this 60-Second Guide on WhatsApp Status or IG Story — prospects land straight in the seamless client view.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => copyText(zeroPitchInvite, 'invite')}
              className="inline-flex items-center gap-2 rounded-full btn-editorial-cta px-4 py-2 text-xs font-semibold tracking-wide transition"
            >
              {copiedInvite ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedInvite
                ? lang === 'bm'
                  ? 'Disalin!'
                  : 'Copied!'
                : lang === 'bm'
                ? 'Salin Teks Jemputan + Link'
                : 'Copy Invite Text + Link'}
            </button>
            <button
              type="button"
              onClick={() => copyText(checkupShareUrl, 'link')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              {copiedLink
                ? lang === 'bm'
                  ? 'Pautan Disalin!'
                  : 'Link Copied!'
                : lang === 'bm'
                ? 'Salin Pautan'
                : 'Copy Link'}
            </button>
          </div>
        </div>
      )}

      {/* BEFORE COMPLETION: Open, Borderless Editorial Questionnaire */}
      {!isComplete ? (
        <div
          key={step}
          className="max-w-2xl mx-auto py-6 sm:py-12 space-y-8 animate-fade-up"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="editorial-kicker">
                {questions[step].kicker} ·{' '}
                {lang === 'bm'
                  ? `PANDUAN ${term.productLabel.toUpperCase()}`
                  : `${term.productLabel.toUpperCase()} GUIDE`}
              </span>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 transition"
                >
                  ← {lang === 'bm' ? 'Kembali' : 'Back'}
                </button>
              )}
            </div>

            {/* Ultra-thin 1px Progress Hairline */}
            <div className="h-[1px] w-full bg-slate-200/80 overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-all duration-500"
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              />
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl text-slate-900 leading-[1.1] pt-2">
              {questions[step].title}
            </h1>
          </div>

          {/* Seamless Hairline-Separated Options with Minimalist Line Icons */}
          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {questions[step].options.map((opt) => {
              const Icon = opt.Icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect(questions[step].key, opt.id)}
                  className="group w-full py-5 px-2 text-left flex items-center justify-between gap-4 hover:pl-4 transition-all duration-200"
                >
                  <div className="flex items-start gap-3.5">
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-primary-token mt-1 shrink-0 transition" />
                    <div className="space-y-0.5">
                      <div className="text-base sm:text-lg font-medium text-slate-900 group-hover:text-primary-token transition">
                        {opt.label}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-500">
                        {opt.sub}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary-token group-hover:translate-x-1 transition shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* AFTER COMPLETION: Same-Page Side-by-Side Split (Left = Editorial Snapshot, Right = Fades In Visualiser!) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN (4 cols): Clay-Style Editorial Stats & Next Step */}
          <aside className="lg:col-span-4 space-y-7 lg:sticky lg:top-24 animate-fade-up">
            {/* Score */}
            <div className="space-y-2 pb-6 border-b border-slate-200/80">
              <div className="flex items-center justify-between">
                <span className="editorial-kicker">
                  {lang === 'bm' ? 'SKOR KETENANGAN' : 'PEACE-OF-MIND SNAPSHOT'}
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-900 transition"
                >
                  <RotateCcw className="w-3 h-3" />
                  {lang === 'bm' ? 'Ulang' : 'Reset'}
                </button>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-editorial text-6xl sm:text-7xl text-slate-900 leading-none">
                  {result.score}
                </span>
                <span className="font-editorial text-2xl text-slate-500">/ 100</span>
              </div>
              <div className="text-xs font-medium text-primary-token tracking-wide">
                {result.statusLabel}
              </div>
            </div>

            {/* Comfort Range */}
            <div className="space-y-1.5 pb-6 border-b border-slate-200/80">
              <div className="editorial-kicker">
                {lang === 'bm' ? 'JULAT SELESA BULANAN' : 'MONTHLY COMFORT RANGE'}
              </div>
              <div className="font-editorial text-3xl sm:text-4xl text-slate-900 leading-tight">
                {result.budgetText}
              </div>
            </div>

            {/* What's Already Working */}
            <div className="space-y-1.5 pb-6 border-b border-slate-200/80">
              <div className="editorial-kicker text-emerald-500">
                {lang === 'bm' ? 'APA YANG SUDAH BAIK' : 'WHAT’S ALREADY WORKING'}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {result.strengthNote}
              </p>
            </div>

            {/* Smart Next Step */}
            <div className="space-y-1.5 pb-6 border-b border-slate-200/80">
              <div className="editorial-kicker">
                {lang === 'bm' ? 'LANGKAH BIJAK SETERUSNYA' : 'YOUR #1 SMART NEXT STEP'}
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                {result.nextStepTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {result.nextStepDesc}
              </p>
            </div>

            {/* Crisp Editorial CTA */}
            <div className="space-y-2.5">
              <a
                href={buildWhatsAppUrl(advisorWhatsapp, result.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full btn-editorial-cta px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] transition"
              >
                <MessageCircle className="w-4 h-4" />
                {lang === 'bm'
                  ? `Terokai 2 Pilihan dengan ${advisorName}`
                  : `Explore 2 Options with ${advisorName}`}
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
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'bm'
                    ? 'Bina Kad 2 Pilihan Sekarang'
                    : 'Build Custom 2-Option Card'}
                </button>
              )}
            </div>
          </aside>

          {/* RIGHT COLUMN (8 cols): Smoothly Fades In on the Side! */}
          {renderRecommendedVisual && (
            <section
              key={activeVisual}
              className="lg:col-span-8 space-y-6 lg:pl-8 lg:border-l border-slate-200/80 animate-fade-slide"
            >
              {/* Minimal Hairline-Underlined Visual Tabs (No Chunky Pills) */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-3">
                <div className="flex flex-wrap items-center gap-6">
                  {visualTabs.map((tab) => {
                    const isActive = activeVisual === tab.id;
                    const isBestMatch = result.recommendedCalc === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedVisual(tab.id)}
                        className={`relative pb-3 -mb-[13px] text-xs uppercase tracking-[0.14em] font-semibold transition flex items-center gap-1.5 ${
                          isActive
                            ? 'text-slate-900 border-b-2 border-primary-token'
                            : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        <span>{lang === 'bm' ? tab.bm : tab.en}</span>
                        {isBestMatch && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <span className="editorial-kicker hidden sm:inline">
                  {lang === 'bm' ? 'VISUAL INTERAKTIF' : 'INTERACTIVE VISUAL'}
                </span>
              </div>

              {renderRecommendedVisual(activeVisual)}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
