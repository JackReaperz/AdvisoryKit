import {
  AgentProfile,
  CalculatorId,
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
  calc: CalculatorId;
  income: IncomeCalcState;
  medical: MedicalCalcState;
  waiting: WaitingCalcState;
}): string {
  const url = new URL(window.location.href);
  url.search = '';
  const q = url.searchParams;

  q.set('client', '1');
  if (params.profile.name) q.set('an', params.profile.name);
  if (params.profile.whatsapp) q.set('aw', params.profile.whatsapp);
  if (params.profile.agency) q.set('ag', params.profile.agency);
  q.set('pm', params.planMode);
  q.set('lg', params.lang);
  q.set('c', params.calc);

  if (params.calc === 'income') {
    q.set('mi', String(params.income.monthlyIncome));
    q.set('me', String(params.income.monthlyExpenses));
    q.set('yr', String(params.income.yearsToProtect));
    q.set('ec', String(params.income.existingCoverage));
    q.set('ls', String(params.income.liquidSavings));
  } else if (params.calc === 'medical') {
    q.set('ca', String(params.medical.currentAge));
    q.set('pc', String(params.medical.currentProcedureCost));
    q.set('ir', String(params.medical.inflationRate));
    q.set('cl', String(params.medical.companyLimit));
    q.set('yh', String(params.medical.yearsHorizon));
  } else if (params.calc === 'waiting') {
    q.set('wa', String(params.waiting.currentAge));
    q.set('dy', String(params.waiting.delayYears));
    q.set('tc', String(params.waiting.targetCoverage));
  }

  return url.toString();
}

function readNum(q: URLSearchParams, key: string): number | undefined {
  const v = q.get(key);
  if (v === null) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export function parseSharedClientUrl(): SharedClientPayload | null {
  const q = new URLSearchParams(window.location.search);
  if (q.get('client') !== '1') return null;

  const pm = q.get('pm') === 'life' ? 'life' : 'takaful';
  const lg = q.get('lg') === 'bm' ? 'bm' : 'en';
  const cRaw = q.get('c');
  const calc: CalculatorId =
    cRaw === 'medical' || cRaw === 'waiting' ? cRaw : 'income';

  return {
    agentName: q.get('an') || 'Your Advisor',
    agentWhatsapp: q.get('aw') || '',
    agentAgency: q.get('ag') || '',
    planMode: pm,
    lang: lg,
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
  };
}
