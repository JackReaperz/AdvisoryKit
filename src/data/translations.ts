import { Language, PlanMode } from '../types';

export function getTerm(planMode: PlanMode, lang: Language) {
  if (planMode === 'takaful') {
    return lang === 'bm'
      ? {
          productLabel: 'Takaful',
          contribution: 'Sumbangan',
          contributionLower: 'sumbangan',
          protection: 'Perlindungan Takaful',
          estateTitle: 'Hibah Takaful vs Harta Beku (Faraid)',
          estateAction: 'Hibah Takaful',
          participant: 'Peserta',
          badge: 'Mod Takaful (Patuh Syariah)',
        }
      : {
          productLabel: 'Takaful',
          contribution: 'Contribution',
          contributionLower: 'contribution',
          protection: 'Takaful Protection',
          estateTitle: 'Hibah Takaful vs Frozen Estate (Faraid)',
          estateAction: 'Hibah Takaful',
          participant: 'Participant',
          badge: 'Takaful Mode (Shariah-Compliant)',
        };
  }
  return lang === 'bm'
    ? {
        productLabel: 'Insurans Hayat',
        contribution: 'Premium',
        contributionLower: 'premium',
        protection: 'Perlindungan Hayat',
        estateTitle: 'Penamaan Polisi vs Harta Beku (Probet)',
        estateAction: 'Penamaan / Amanah Hayat',
        participant: 'Pemegang Polisi',
        badge: 'Mod Konvensional (Hayat)',
      }
    : {
        productLabel: 'Life Insurance',
        contribution: 'Premium',
        contributionLower: 'premium',
        protection: 'Life Protection',
        estateTitle: 'Policy Nomination vs Frozen Estate (Probate)',
        estateAction: 'Nomination / Trust Payout',
        participant: 'Policyholder',
        badge: 'Conventional Life Mode',
      };
}

export const UI_TEXT = {
  en: {
    appName: 'AdvisorKit MY',
    tagline: 'Visual Protection & Outreach Toolkit',
    clientAppName: 'My Protection Guide',
    clientTagline: 'Helping you visualize your options, at your own pace',
    navCheckup: '60s Checkup',
    navDecision: '2-Option Card',
    navCalculators: 'Visual Calculators',
    navStories: 'Visual Stories',
    navScripts: 'WhatsApp Scripts',
    presentMode: 'Present Mode',
    exitPresent: 'Exit Present Mode',
    profileSettings: 'Agent Profile',
    shareClientLink: 'Share Client Link',
    linkCopied: 'Client link copied!',
    copyWhatsAppSummary: 'Copy WhatsApp Summary',
    sendWhatsApp: 'Send via WhatsApp',
    downloadCard: 'Save PNG Card',
    printCard: 'Print / PDF',
    copied: 'Copied!',
    disclaimer:
      'Educational & needs-analysis illustration only. Not an official Great Eastern Takaful Berhad or Great Eastern Life Assurance (Malaysia) Berhad quotation. Official rates, terms, and underwriting are generated strictly via Great Eastern’s official quotation system.',
    clientViewBanner: 'Prepared to help you visualize your options clearly — by',
    chatWithAdvisor: 'Ask a Question (No Obligation)',
    calcTabs: {
      income: 'Income & Hibah Gap',
      incomeLife: 'Income & Estate Gap',
      medical: 'Medical Inflation',
      waiting: 'Cost of Waiting',
    },
    onboarding: {
      title: 'Set Up Your Advisor Profile',
      subtitle:
        'Saved only on your device (zero login, PDPA-safe). Used to personalize your WhatsApp scripts and shareable client links.',
      nameLabel: 'Your Display Name',
      namePlaceholder: 'e.g. Ali Rahman',
      whatsappLabel: 'Your WhatsApp Number (Malaysia)',
      whatsappPlaceholder: 'e.g. 012-345 6789',
      agencyLabel: 'Agency / Unit Name (Optional)',
      agencyPlaceholder: 'e.g. Great Eastern Agency / Al-Ikhlas Group',
      licenseLabel: 'Your License Type',
      dualTitle: 'Dual License (Takaful + Life)',
      dualDesc: 'Switch freely between Takaful and Conventional Life per client.',
      takafulOnlyTitle: 'Takaful Licensed Only',
      takafulOnlyDesc:
        'Locks the workspace strictly to Shariah-compliant Takaful terms (Hibah, Faraid, Contribution).',
      langLabel: 'Default Language',
      saveBtn: 'Save & Launch Toolkit',
    },
  },
  bm: {
    appName: 'AdvisorKit MY',
    tagline: 'Kit Visual Perlindungan & Prospek',
    clientAppName: 'Panduan Perlindungan Saya',
    clientTagline: 'Membantu anda memahami pilihan dengan jelas & tenang',
    navCheckup: 'Semakan 60s',
    navDecision: 'Kad 2 Pilihan',
    navCalculators: 'Kalkulator Visual',
    navStories: 'Kisah Visual',
    navScripts: 'Skrip WhatsApp',
    presentMode: 'Mod Pembentangan',
    exitPresent: 'Keluar Mod Pembentangan',
    profileSettings: 'Profil Ejen',
    shareClientLink: 'Kongsi Pautan Klien',
    linkCopied: 'Pautan klien disalin!',
    copyWhatsAppSummary: 'Salin Ringkasan WhatsApp',
    sendWhatsApp: 'Hantar ke WhatsApp',
    downloadCard: 'Simpan Kad PNG',
    printCard: 'Cetak / PDF',
    copied: 'Disalin!',
    disclaimer:
      'Ilustrasi pendidikan & analisis keperluan sahaja. Bukan sebut harga rasmi Great Eastern Takaful Berhad atau Great Eastern Life Assurance (Malaysia) Berhad. Kadar, terma & pengunderaitan rasmi dijana sepenuhnya melalui sistem sebut harga rasmi Great Eastern.',
    clientViewBanner: 'Disediakan khas untuk membantu anda lihat pilihan dengan jelas — oleh',
    chatWithAdvisor: 'Tanya Soalan (Tiada Paksaan)',
    calcTabs: {
      income: 'Jurang Gaji & Hibah',
      incomeLife: 'Jurang Gaji & Harta',
      medical: 'Inflasi Perubatan',
      waiting: 'Kos Menunggu',
    },
    onboarding: {
      title: 'Tetapkan Profil Ejen Anda',
      subtitle:
        'Disimpan pada peranti anda sahaja (tiada log masuk, selamat PDPA). Digunakan untuk skrip WhatsApp & pautan klien anda.',
      nameLabel: 'Nama Paparan Anda',
      namePlaceholder: 'cth. Ali Rahman',
      whatsappLabel: 'Nombor WhatsApp Anda (Malaysia)',
      whatsappPlaceholder: 'cth. 012-345 6789',
      agencyLabel: 'Nama Agensi / Unit (Pilihan)',
      agencyPlaceholder: 'cth. Agensi Great Eastern / Kumpulan Al-Ikhlas',
      licenseLabel: 'Jenis Lesen Anda',
      dualTitle: 'Dwilesen (Takaful + Hayat)',
      dualDesc: 'Tukar dengan mudah antara Takaful dan Insurans Hayat mengikut klien.',
      takafulOnlyTitle: 'Lesen Takaful Sahaja',
      takafulOnlyDesc:
        'Kunci paparan sepenuhnya kepada terma Takaful patuh Syariah (Hibah, Faraid, Sumbangan).',
      langLabel: 'Bahasa Utama',
      saveBtn: 'Simpan & Buka Kit',
    },
  },
} as const;
