export type LicenseType = 'dual' | 'takaful-only';
export type PlanMode = 'takaful' | 'life';
export type Language = 'en' | 'bm';
export type MainSection = 'calculators' | 'stories' | 'scripts';
export type CalculatorId = 'income' | 'medical' | 'waiting';
export type ScriptTone = 'casual' | 'formal';
export type ScriptCategory = 'icebreakers' | 'objections' | 'followup';
export type ColorScheme = 'classic' | 'royal' | 'ocean' | 'velvet';
export type ThemeAppearance = 'light' | 'dark';

export interface AgentProfile {
  name: string;
  whatsapp: string;
  agency: string;
  licenseType: LicenseType;
  defaultLang: Language;
  onboarded: boolean;
}

export interface IncomeCalcState {
  monthlyIncome: number;
  monthlyExpenses: number;
  yearsToProtect: number;
  existingCoverage: number;
  liquidSavings: number;
}

export interface MedicalCalcState {
  currentAge: number;
  currentProcedureCost: number;
  inflationRate: number;
  companyLimit: number;
  yearsHorizon: number;
}

export interface WaitingCalcState {
  currentAge: number;
  delayYears: number;
  targetCoverage: number;
}

export interface SharedClientPayload {
  agentName: string;
  agentWhatsapp: string;
  agentAgency: string;
  planMode: PlanMode;
  lang: Language;
  calc: CalculatorId;
  income?: Partial<IncomeCalcState>;
  medical?: Partial<MedicalCalcState>;
  waiting?: Partial<WaitingCalcState>;
}

export interface ScriptItem {
  id: string;
  category: ScriptCategory;
  title: { en: string; bm: string };
  situation: { en: string; bm: string };
  linkedCalc?: CalculatorId;
  takafulOnly?: boolean;
  body: {
    takaful: {
      en: { casual: string; formal: string };
      bm: { casual: string; formal: string };
    };
    life: {
      en: { casual: string; formal: string };
      bm: { casual: string; formal: string };
    };
  };
}
