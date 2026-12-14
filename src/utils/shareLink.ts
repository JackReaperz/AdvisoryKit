import {
  AgentProfile,
  CalculatorId,
  DecisionCardState,
  IncomeCalcState,
  Language,
  MedicalCalcState,
  PlanMode,
  SharedClientPayload,
  WaitingCalcState,
} from '../types';

export function buildShareableClientUrl(params: {
  profile: AgentProfile;
  planMode: PlanMode;
  lang: Language;
  section?: 'checkup' | 'decision' | 'calculators';
  calc?: CalculatorId;
  income?: IncomeCalcState;
  medical?: MedicalCalcState;
  waiting?: WaitingCalcState;
  decision?: DecisionCardState;
}): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  const q = url.searchParams;

  const targetSection = params.section || 'calculators';

  q.set('client', '1');
  q.set('m', targetSection);
  if (params.profile.name) q.set('an', params.profile.name);
  if (params.profile.whatsapp) q.set('aw', params.profile.whatsapp);
  if (params.profile.agency) q.set('ag', params.profile.agency);
  q.set('pm', params.planMode);
  q.set('lg', params.lang);

  if (targetSection === 'calculators' && params.calc) {
    q.set('c', params.calc);
    if (params.calc === 'income' && params.income) {
      q.set('mi', String(params.income.monthlyIncome));
      q.set('me', String(params.income.monthlyExpenses));
      q.set('yr', String(params.income.yearsToProtect));
      q.set('ec', String(params.income.existingCoverage));
      q.set('ls', String(params.income.liquidSavings));
    } else if (params.calc === 'medical' && params.medical) {
      q.set('ca', String(params.medical.currentAge));
      q.set('pc', String(params.medical.currentProcedureCost));
      q.set('ir', String(params.medical.inflationRate));
      q.set('cl', String(params.medical.companyLimit));
      q.set('yh', String(params.medical.yearsHorizon));
    } else if (params.calc === 'waiting' && params.waiting) {
      q.set('wa', String(params.waiting.currentAge));
      q.set('dy', String(params.waiting.delayYears));
      q.set('tc', String(params.waiting.targetCoverage));
    }
  } else if (targetSection === 'decision' && params.decision) {
    const d = params.decision;
    if (d.clientName) q.set('dn', d.clientName);
    if (d.clientGoal) q.set('dg', d.clientGoal);
    if (d.deadlineNote) q.set('dd', d.deadlineNote);
    q.set('dr', d.recommended);
    q.set('dal', d.optionA.label);
    q.set('dam', String(d.optionA.monthlyRM));
    q.set('dah', d.optionA.highlights.join('||'));
    q.set('dbl', d.optionB.label);
    q.set('dbm', String(d.optionB.monthlyRM));
    q.set('dbh', d.optionB.highlights.join('||'));
  }

  return url.toString();
}

function readNum(q: URLSearchParams, key: string): number | undefined {
  const v = q.get(key);
  if (v === null) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

function readHighlights(
  raw: string | null,
  fallback: [string, string, string]
): [string, string, string] {
  if (!raw) return fallback;
  const parts = raw.split('||');
  return [parts[0] || '', parts[1] || '', parts[2] || ''];
}

export function parseSharedClientUrl(): SharedClientPayload | null {
  const q = new URLSearchParams(window.location.search);
  if (q.get('client') !== '1') return null;

  const pm = q.get('pm') === 'life' ? 'life' : 'takaful';
  const lg = q.get('lg') === 'bm' ? 'bm' : 'en';
  const mRaw = q.get('m');
  const section: 'checkup' | 'decision' | 'calculators' =
    mRaw === 'checkup' || mRaw === 'decision' ? mRaw : 'calculators';

  const cRaw = q.get('c');
  const calc: CalculatorId =
    cRaw === 'medical' || cRaw === 'waiting' ? cRaw : 'income';

  const decision: DecisionCardState | undefined =
    section === 'decision'
      ? {
          clientName: q.get('dn') || '',
          clientGoal: q.get('dg') || '',
          deadlineNote: q.get('dd') || '',
          recommended: q.get('dr') === 'A' ? 'A' : 'B',
          optionA: {
            label: q.get('dal') || 'Essential Shield',
            monthlyRM: readNum(q, 'dam') ?? 160,
            highlights: readHighlights(q.get('dah'), [
              'RM 1M Annual Medical Limit',
              'Hospitalization & Surgery Covered',
              'Fits comfortably under RM 6/day',
            ]),
          },
          optionB: {
            label: q.get('dbl') || 'Full Family Shield',
            monthlyRM: readNum(q, 'dbm') ?? 260,
            highlights: readHighlights(q.get('dbh'), [
              'RM 1.5M+ Annual Medical Limit',
              'Critical Illness + Income Protection',
              'Hibah / Family Cashflow Security',
            ]),
          },
        }
      : undefined;

  return {
    agentName: q.get('an') || 'Your Advisor',
    agentWhatsapp: q.get('aw') || '',
    agentAgency: q.get('ag') || '',
    planMode: pm,
    lang: lg,
    section,
    calc,
    income: {
      monthlyIncome: readNum(q, 'mi'),
      monthlyExpenses: readNum(q, 'me'),
      yearsToProtect: readNum(q, 'yr'),
      existingCoverage: readNum(q, 'ec'),
      liquidSavings: readNum(q, 'ls'),
    },
    medical: {
      currentAge: readNum(q, 'ca'),
      currentProcedureCost: readNum(q, 'pc'),
      inflationRate: readNum(q, 'ir'),
      companyLimit: readNum(q, 'cl'),
      yearsHorizon: readNum(q, 'yh'),
    },
    waiting: {
      currentAge: readNum(q, 'wa'),
      delayYears: readNum(q, 'dy'),
      targetCoverage: readNum(q, 'tc'),
    },
    decision,
  };
}
