import { CalculatorId } from '../types';
import { SceneKey } from '../components/SketchScene';

export type ActType = 'start' | 'middle' | 'climax' | 'resolution' | 'ending';

export interface VisualChip {
  emoji: string;
  label: { en: string; bm: string };
}

export interface PathOutcome {
  scene: SceneKey;
  title: { en: string; bm: string };
  badge: { en: string; bm: string };
  chips: VisualChip[];
  meterLabel: { en: string; bm: string };
  meterValue: number; // 0-100
}

export interface StoryAct {
  act: ActType;
  actBadge: { en: string; bm: string };
  timeLabel: { en: string; bm: string };
  headline: { en: string; bm: string };
  caption: { en: string; bm: string };
  /** Shared scene for Act 1 (Start) and Act 2 (Middle/Incident) */
  sharedScene?: SceneKey;
  sharedChips?: VisualChip[];
  /** Branched scenes for Act 3 (Climax), Act 4 (Resolution), Act 5 (Ending) */
  pathA?: PathOutcome;
  pathB?: PathOutcome;
}

export interface StoryScenario {
  id: string;
  coverScene: SceneKey;
  tag: 'everyday' | 'extraordinary';
  linkedCalc: CalculatorId;
  title: { en: string; bm: string };
  persona: { en: string; bm: string };
  hook: { en: string; bm: string };
  closingQuestion: { en: string; bm: string };
  acts: StoryAct[];
}

export const STORY_SCENARIOS: StoryScenario[] = [
  /* ===================== STORY 1: BREADWINNER'S EXIT ===================== */
  {
    id: 'breadwinner-exit',
    coverScene: 's1-start',
    tag: 'everyday',
    linkedCalc: 'income',
    title: {
      en: 'The Breadwinner’s Sudden Exit',
      bm: 'Pemergian Mengejut Ketua Keluarga',
    },
    persona: {
      en: 'Hakim (35) & Farah • 2 Young Kids • RM 4,500/mo bills',
      bm: 'Hakim (35) & Farah • 2 Anak Kecil • Komitmen RM 4,500/bln',
    },
    hook: {
      en: 'He waved goodbye at 8 AM like every Tuesday. By sunset, every bank account in his name was frozen.',
      bm: 'Dia melambai jam 8 pagi seperti biasa. Menjelang senja, semua akaun bank atas namanya dibekukan.',
    },
    closingQuestion: {
      en: 'If your income stopped tomorrow, which picture would your family live in?',
      bm: 'Jika gaji anda terhenti esok, gambar manakah yang anda mahu keluarga anda lalui?',
    },
    acts: [
      {
        act: 'start',
        actBadge: { en: '1. Start', bm: '1. Permulaan' },
        timeLabel: { en: 'Tuesday, 8:00 AM', bm: 'Selasa, 8:00 Pagi' },
        headline: {
          en: 'An ordinary, happy Malaysian morning',
          bm: 'Pagi biasa yang penuh senyuman',
        },
        caption: {
          en: 'RM 65,000 in savings, cozy terrace home, two smiling kids. "I’ll sort out protection next bonus."',
          bm: 'Simpanan RM 65,000, rumah teres selesa, dua anak ceria. "Nanti bonus baru urus perlindungan."',
        },
        sharedScene: 's1-start',
        sharedChips: [
          { emoji: '🏡', label: { en: 'Cozy Family Home', bm: 'Rumah Keluarga Selesa' } },
          { emoji: '💼', label: { en: 'RM 6,000/mo Income', bm: 'Gaji RM 6,000/bln' } },
          { emoji: '👨‍👩‍👧‍👦', label: { en: 'Healthy & Hopeful', bm: 'Sihat & Bahagia' } },
        ],
      },
      {
        act: 'middle',
        actBadge: { en: '2. Incident', bm: '2. Insiden' },
        timeLabel: { en: 'Tuesday, 6:40 PM', bm: 'Selasa, 6:40 Petang' },
        headline: {
          en: 'The phone call no family ever expects',
          bm: 'Panggilan telefon yang tidak pernah diduga',
        },
        caption: {
          en: 'A sudden heart attack on the drive home. In one evening, the family’s sole income vanishes.',
          bm: 'Serangan jantung mengejut dalam perjalanan pulang. Dalam satu malam, sumber rezeki utama terhenti.',
        },
        sharedScene: 's1-incident',
        sharedChips: [
          { emoji: '🚑', label: { en: 'Sudden Loss', bm: 'Pemergian Mengejut' } },
          { emoji: '📞', label: { en: 'Life Changes Instantly', bm: 'Hidup Berubah Sekelip Mata' } },
          { emoji: '⚠️', label: { en: 'Two Futures Diverge Here', bm: 'Dua Laluan Bermula Di Sini' } },
        ],
      },
      {
        act: 'climax',
        actBadge: { en: '3. Climax', bm: '3. Klimaks' },
        timeLabel: { en: 'Week 2', bm: 'Minggu ke-2' },
        headline: {
          en: 'Bills arrive—and the bank accounts are frozen',
          bm: 'Bil mula sampai—akaun bank pula dibekukan',
        },
        caption: {
          en: 'Compare how Path A and Path B collide with the exact same moment.',
          bm: 'Bandingkan bagaimana Laluan A dan Laluan B menghadapi detik yang sama.',
        },
        pathA: {
          scene: 's1-climax-a',
          title: { en: 'Frozen Savings, Rising Panic', bm: 'Simpanan Beku, Panik Bermula' },
          badge: { en: 'RM 0 Accessible', bm: 'RM 0 Boleh Dikeluarkan' },
          chips: [
            { emoji: '🔒', label: { en: 'Bank & ASB Frozen', bm: 'Bank & ASB Dibekukan' } },
            { emoji: '⏳', label: { en: '6–24 Mo Estate Wait', bm: 'Tunggu Pusaka 6–24 Bln' } },
            { emoji: '📄', label: { en: 'RM 4,500 Bills Due Now', bm: 'Bil RM 4,500 Perlu Dibayar' } },
          ],
          meterLabel: { en: 'Family Stress Level', bm: 'Tahap Tekanan Keluarga' },
          meterValue: 85,
        },
        pathB: {
          scene: 's1-climax-b',
          title: { en: 'Advisor Steps In, Direct Payout Begins', bm: 'Perunding Bantu, Pampasan Terus Diproses' },
          badge: { en: '+RM 500k In Motion', bm: '+RM 500k Diproses' },
          chips: [
            { emoji: '⚡', label: { en: 'Bypasses Freeze / Faraid', bm: 'Tidak Dibekukan / Terus Waris' } },
            { emoji: '🤝', label: { en: 'Advisor Handles Claim', bm: 'Perunding Urus Tuntutan' } },
            { emoji: '🛡️', label: { en: 'Paid in ~14–30 Days', bm: 'Masuk ~14–30 Hari' } },
          ],
          meterLabel: { en: 'Peace of Mind', bm: 'Ketenangan Keluarga' },
          meterValue: 90,
        },
      },
      {
        act: 'resolution',
        actBadge: { en: '4. Resolution', bm: '4. Kesan' },
        timeLabel: { en: 'Month 4', bm: 'Bulan ke-4' },
        headline: {
          en: 'Four months later: daily life shows the difference',
          bm: 'Empat bulan kemudian: kehidupan harian mula berbeza',
        },
        caption: {
          en: 'Protection isn’t about paper—it’s about how your spouse wakes up every morning.',
          bm: 'Perlindungan bukan tentang kertas—tetapi bagaimana pasangan bangun setiap pagi.',
        },
        pathA: {
          scene: 's1-res-a',
          title: { en: 'Borrowing & Packing Boxes', bm: 'Meminjam & Mula Mengemas Kotak' },
          badge: { en: '-RM 18,000 Deficit', bm: 'Defisit -RM 18,000' },
          chips: [
            { emoji: '😔', label: { en: 'Asking Relatives for Help', bm: 'Meminjam Saudara-Mara' } },
            { emoji: '📦', label: { en: 'Preparing to Move Out', bm: 'Bersedia Keluar Rumah' } },
            { emoji: '💳', label: { en: 'Debt Piling Up', bm: 'Hutang Semakin Bertambah' } },
          ],
          meterLabel: { en: 'Family Stress Level', bm: 'Tahap Tekanan Keluarga' },
          meterValue: 94,
        },
        pathB: {
          scene: 's1-res-b',
          title: { en: 'Calm Mornings, Kids Still in School', bm: 'Pagi Tenang, Anak Kekal Bersekolah' },
          badge: { en: 'Bills 100% Paid', bm: 'Semua Bil Dilunaskan' },
          chips: [
            { emoji: '🍱', label: { en: 'Normal School Routine', bm: 'Rutin Sekolah Terjaga' } },
            { emoji: '✅', label: { en: 'Mortgage Paid On Time', bm: 'Rumah Dibayar Tepat Masa' } },
            { emoji: '💚', label: { en: 'Zero Borrowing Needed', bm: 'Tidak Perlu Meminjam' } },
          ],
          meterLabel: { en: 'Peace of Mind', bm: 'Ketenangan Keluarga' },
          meterValue: 95,
        },
      },
      {
        act: 'ending',
        actBadge: { en: '5. Ending', bm: '5. Pengakhiran' },
        timeLabel: { en: 'Year 1+', bm: 'Tahun 1+' },
        headline: {
          en: 'One decision made while healthy changes everything',
          bm: 'Satu keputusan ketika sihat mengubah segalanya',
        },
        caption: {
          en: 'Both families loved just as deeply—only one had a safety net ready.',
          bm: 'Kedua-dua keluarga sama menyayangi—cuma satu mempunyai perisai sedia ada.',
        },
        pathA: {
          scene: 's1-end-a',
          title: { en: 'Leaving the Family Home Behind', bm: 'Meninggalkan Rumah Kenangan' },
          badge: { en: 'Home & Stability Lost', bm: 'Rumah & Kestabilan Hilang' },
          chips: [
            { emoji: '🏚️', label: { en: 'House Sold / Downsized', bm: 'Terpaksa Jual / Pindah' } },
            { emoji: '💔', label: { en: 'Kids Switch Schools', bm: 'Anak Tukar Sekolah' } },
            { emoji: '⏳', label: { en: 'Long Financial Recovery', bm: 'Pemulihan Kewangan Panjang' } },
          ],
          meterLabel: { en: 'Long-Term Hardship', bm: 'Kesukaran Jangka Panjang' },
          meterValue: 98,
        },
        pathB: {
          scene: 's1-end-b',
          title: { en: 'Same Porch, Dignity & Future Intact', bm: 'Rumah Sama, Maruah & Masa Depan Terjaga' },
          badge: { en: '9+ Years Runway', bm: '9+ Tahun Terjamin' },
          chips: [
            { emoji: '🏡', label: { en: 'Home 100% Kept', bm: 'Rumah 100% Kekal' } },
            { emoji: '🎓', label: { en: 'Kids’ Future Funded', bm: 'Masa Depan Anak Terjamin' } },
            { emoji: '🌅', label: { en: 'Living With Dignity', bm: 'Hidup Dengan Bermaruah' } },
          ],
          meterLabel: { en: 'Dignity & Security', bm: 'Maruah & Kestabilan' },
          meterValue: 98,
        },
      },
    ],
  },

  /* ===================== STORY 2: THE RENTED UMBRELLA ===================== */
  {
    id: 'company-umbrella',
    coverScene: 's2-start',
    tag: 'everyday',
    linkedCalc: 'medical',
    title: {
      en: 'The Rented Company Umbrella',
      bm: 'Payung Pinjaman Syarikat',
    },
    persona: {
      en: 'Aiman (32 → 39) • Corporate Exec • Company Card Only',
      bm: 'Aiman (32 → 39) • Eksekutif • Harap Kad Syarikat Sahaja',
    },
    hook: {
      en: 'He always said "My company covers me." Until a heart checkup—and a career change—left him in the rain.',
      bm: 'Dia selalu kata "Syarikat dah cover." Sehinggalah rekod jantung dan pertukaran kerja meninggalkannya dalam hujan.',
    },
    closingQuestion: {
      en: 'Will you stay with your current employer forever—or do you need an umbrella that belongs to YOU?',
      bm: 'Adakah anda kerja dengan majikan sama selamanya—atau perlukan payung milik ANDA sendiri?',
    },
    acts: [
      {
        act: 'start',
        actBadge: { en: '1. Start', bm: '1. Permulaan' },
        timeLabel: { en: 'Age 32', bm: 'Umur 32' },
        headline: {
          en: 'Healthy, rising career & a shiny corporate card',
          bm: 'Sihat, kerjaya meningkat & kad perubatan majikan',
        },
        caption: {
          en: 'Aiman skips a personal medical plan to save RM 180/month. Everything feels completely safe.',
          bm: 'Aiman tangguh pelan peribadi untuk jimat RM 180/bln. Semuanya terasa cukup selamat.',
        },
        sharedScene: 's2-start',
        sharedChips: [
          { emoji: '🏢', label: { en: 'RM 80k Company Card', bm: 'Kad Syarikat RM 80k' } },
          { emoji: '💪', label: { en: '100% Healthy Today', bm: '100% Sihat Hari Ini' } },
          { emoji: '🔓', label: { en: 'Personal Plan Delayed', bm: 'Pelan Sendiri Ditangguh' } },
        ],
      },
      {
        act: 'middle',
        actBadge: { en: '2. Incident', bm: '2. Insiden' },
        timeLabel: { en: 'Age 39', bm: 'Umur 39' },
        headline: {
          en: 'A routine checkup reveals an unexpected heart blockage',
          bm: 'Pemeriksaan biasa menemui saluran jantung tersumbat',
        },
        caption: {
          en: 'Aiman feels fine—yet now his medical file permanently carries a cardiac diagnosis.',
          bm: 'Aiman rasa sihat—tetapi fail kesihatannya kini mempunyai rekod jantung kekal.',
        },
        sharedScene: 's2-incident',
        sharedChips: [
          { emoji: '❤️‍🩹', label: { en: 'Cardiac Record Added', bm: 'Rekod Jantung Tercatat' } },
          { emoji: '📈', label: { en: '13% Yearly Hospital Inflation', bm: 'Inflasi Hospital 13%/thn' } },
          { emoji: '⚠️', label: { en: 'Insurability Clock Stops', bm: 'Kelayakan Sihat Terjejas' } },
        ],
      },
      {
        act: 'climax',
        actBadge: { en: '3. Climax', bm: '3. Klimaks' },
        timeLabel: { en: 'Last Day at Work', bm: 'Hari Terakhir Kerja' },
        headline: {
          en: 'Restructuring / Career move: handing back the lanyard',
          bm: 'Pertukaran kerjaya / pengecilan syarikat: pulangkan kad staf',
        },
        caption: {
          en: 'At 5:00 PM on his last day, the company umbrella stays inside the office lobby.',
          bm: 'Jam 5 petang hari terakhir, payung syarikat tinggal di dalam lobi pejabat.',
        },
        pathA: {
          scene: 's2-climax-a',
          title: { en: 'Stepping Into the Storm Unprotected', bm: 'Melangkah ke Dalam Hujan Tanpa Payung' },
          badge: { en: 'RM 0 Coverage Left', bm: 'Baki Perlindungan RM 0' },
          chips: [
            { emoji: '🌧️', label: { en: 'Company Card Terminated', bm: 'Kad Syarikat Tamat' } },
            { emoji: '🏢', label: { en: 'Umbrella Stays at Office', bm: 'Payung Tinggal di Pejabat' } },
            { emoji: '😰', label: { en: 'Exposed With Heart Record', bm: 'Terdedah Dengan Rekod Jantung' } },
          ],
          meterLabel: { en: 'Financial Exposure', bm: 'Tahap Risiko Kewangan' },
          meterValue: 88,
        },
        pathB: {
          scene: 's2-climax-b',
          title: { en: 'Opens His Own Personal Umbrella', bm: 'Membuka Payung Milik Sendiri' },
          badge: { en: 'RM 1M+ Intact', bm: 'Had RM 1J+ Kekal' },
          chips: [
            { emoji: '☂️', label: { en: 'Locked While Healthy at 32', bm: 'Dikunci Sihat Pada Umur 32' } },
            { emoji: '🚀', label: { en: 'Freedom to Switch Careers', bm: 'Bebas Tukar Kerjaya' } },
            { emoji: '🛡️', label: { en: 'Heart Fully Covered', bm: 'Jantung Kekal Dilindungi' } },
          ],
          meterLabel: { en: 'Career & Health Security', bm: 'Jaminan Kerjaya & Kesihatan' },
          meterValue: 94,
        },
      },
      {
        act: 'resolution',
        actBadge: { en: '4. Resolution', bm: '4. Kesan' },
        timeLabel: { en: 'Next Hospital Admission', bm: 'Kemasukan Hospital Seterusnya' },
        headline: {
          en: 'Specialist recommends RM 150,000 heart procedure',
          bm: 'Pakar syorkan prosedur jantung RM 150,000',
        },
        caption: {
          en: 'When the bill actually arrives, pre-existing exclusions become painfully real.',
          bm: 'Bila bil sebenar tiba, pengecualian penyakit sedia ada menjadi realiti pahit.',
        },
        pathA: {
          scene: 's2-res-a',
          title: { en: 'Pre-Existing Heart Excluded', bm: 'Penyakit Jantung Dikecualikan' },
          badge: { en: '-RM 150k Out of Pocket', bm: 'Bayar Sendiri RM 150k' },
          chips: [
            { emoji: '🚫', label: { en: 'New Plan Excludes Heart', bm: 'Pelan Baru Tolak Jantung' } },
            { emoji: '💸', label: { en: 'Huge Private Hospital Bill', bm: 'Bil Swasta Amat Tinggi' } },
            { emoji: '⏳', label: { en: 'Forced Long Waitlist', bm: 'Terpaksa Menunggu Lama' } },
          ],
          meterLabel: { en: 'Savings Shock', bm: 'Kejutan Simpanan' },
          meterValue: 95,
        },
        pathB: {
          scene: 's2-res-b',
          title: { en: 'GL Approved — Fast Private Care', bm: 'GL Lulus — Rawatan Segera' },
          badge: { en: 'RM 150k Bill Settled', bm: 'Bil RM 150k Ditanggung' },
          chips: [
            { emoji: '✅', label: { en: 'Guarantee Letter Approved', bm: 'Surat Jaminan Lulus' } },
            { emoji: '🏥', label: { en: 'Top Cardiac Specialist', bm: 'Pakar Jantung Terbaik' } },
            { emoji: '💚', label: { en: 'Zero Savings Touched', bm: 'Simpanan Tidak Disentuh' } },
          ],
          meterLabel: { en: 'Recovery Peace', bm: 'Ketenangan Pemulihan' },
          meterValue: 96,
        },
      },
      {
        act: 'ending',
        actBadge: { en: '5. Ending', bm: '5. Pengakhiran' },
        timeLabel: { en: '1 Year Later', bm: '1 Tahun Kemudian' },
        headline: {
          en: 'Your savings built for dreams—or wiped by one bill?',
          bm: 'Simpanan untuk impian—atau habis untuk satu bil?',
        },
        caption: {
          en: 'Locking in a personal plan early protects both your health and your career freedom.',
          bm: 'Mengunci pelan peribadi awal melindungi kesihatan dan kebebasan kerjaya anda.',
        },
        pathA: {
          scene: 's2-end-a',
          title: { en: 'Years of Savings Wiped Out', bm: 'Simpanan Bertahun-Tahun Habis' },
          badge: { en: 'Dreams Delayed', bm: 'Impian Terpaksa Ditangguh' },
          chips: [
            { emoji: '🐷', label: { en: 'Emergency Fund Empty', bm: 'Dana Kecemasan Kosong' } },
            { emoji: '😓', label: { en: 'Starting Over Financially', bm: 'Mula Semula Dari Kosong' } },
            { emoji: '🔒', label: { en: 'Stuck Chasing Any Job', bm: 'Terikat Tanpa Pilihan' } },
          ],
          meterLabel: { en: 'Financial Setback', bm: 'Kesan Kewangan' },
          meterValue: 92,
        },
        pathB: {
          scene: 's2-end-b',
          title: { en: 'Healthy, Debt-Free & Living His Dream', bm: 'Sihat, Bebas Hutang & Capai Impian' },
          badge: { en: 'Savings 100% Intact', bm: 'Simpanan 100% Selamat' },
          chips: [
            { emoji: '☕', label: { en: 'Opens Own Business', bm: 'Buka Perniagaan Sendiri' } },
            { emoji: '🏦', label: { en: 'Savings Still Growing', bm: 'Simpanan Terus Berkembang' } },
            { emoji: '🌟', label: { en: 'Lifelong Protection', bm: 'Perlindungan Seumur Hidup' } },
          ],
          meterLabel: { en: 'Life Freedom', bm: 'Kebebasan Hidup' },
          meterValue: 98,
        },
      },
    ],
  },

  /* ===================== STORY 3: ONE RAINY NIGHT AT 27 ===================== */
  {
    id: 'rainy-night-27',
    coverScene: 's3-start',
    tag: 'extraordinary',
    linkedCalc: 'waiting',
    title: {
      en: 'Young, Single & Invincible — Until One Rainy Night',
      bm: 'Muda & Bujang — Sehinggalah Satu Malam Hujan',
    },
    persona: {
      en: 'Nadia (27) • Single • Thought "No one depends on me"',
      bm: 'Nadia (27) • Bujang • Fikir "Tiada siapa bergantung pada saya"',
    },
    hook: {
      en: 'Single people think nobody depends on them—until an extraordinary night makes YOU depend on your aging parents.',
      bm: 'Orang bujang fikir tiada tanggungan—sehinggalah satu malam luar jangka buat ANDA bergantung pada ibu bapa.',
    },
    closingQuestion: {
      en: 'If you couldn’t work again at 27, would you want your parents draining their EPF—or your own RM 500k dignity fund?',
      bm: 'Jika tak mampu bekerja pada usia 27, sanggupkah ibu bapa korek KWSP—atau anda ada dana RM 500k sendiri?',
    },
    acts: [
      {
        act: 'start',
        actBadge: { en: '1. Start', bm: '1. Permulaan' },
        timeLabel: { en: 'Age 27 — Carefree', bm: 'Umur 27 — Bebas & Sihat' },
        headline: {
          en: 'Young, energetic, coffee in hand, whole road ahead',
          bm: 'Muda, bertenaga, masa depan luas terbentang',
        },
        caption: {
          en: '"I’m single and healthy—why pay for protection now? Maybe when I’m 35."',
          bm: '"Saya bujang dan sihat—buat apa ambil sekarang? Tunggu umur 35 nanti lah."',
        },
        sharedScene: 's3-start',
        sharedChips: [
          { emoji: '☕', label: { en: 'Carefree Lifestyle', bm: 'Gaya Hidup Santai' } },
          { emoji: '✨', label: { en: 'Lowest Rate of Her Life', bm: 'Kadar Termurah Seumur Hidup' } },
          { emoji: '🚗', label: { en: 'Daily Highway Commute', bm: 'Berulang-Alik Lebuhraya' } },
        ],
      },
      {
        act: 'middle',
        actBadge: { en: '2. Incident', bm: '2. Insiden' },
        timeLabel: { en: '10:15 PM — Heavy Rain', bm: '10:15 Malam — Hujan Lebat' },
        headline: {
          en: 'Three seconds on a slippery highway changes everything',
          bm: 'Tiga saat di lebuhraya licin mengubah segalanya',
        },
        caption: {
          en: 'Nadia survives the crash—but spinal injury leaves her with Total & Permanent Disability (TPD).',
          bm: 'Nadia terselamat—namun kecederaan tulang belakang membawa kepada Hilang Upaya Kekal (TPD).',
        },
        sharedScene: 's3-incident',
        sharedChips: [
          { emoji: '🌧️', label: { en: 'Unexpected Crash', bm: 'Kemalangan Luar Jangka' } },
          { emoji: '♿', label: { en: 'Unable to Work Again', bm: 'Hilang Upaya Bekerja' } },
          { emoji: '⚡', label: { en: 'RM 3,500+/mo Care Needed', bm: 'Kos Jagaan RM 3,500+/bln' } },
        ],
      },
      {
        act: 'climax',
        actBadge: { en: '3. Climax', bm: '3. Klimaks' },
        timeLabel: { en: 'Hospital Ward', bm: 'Wad Hospital' },
        headline: {
          en: 'Who pays for lifelong care when your salary stops at 27?',
          bm: 'Siapa menanggung kos jagaan bila gaji terhenti pada usia 27?',
        },
        caption: {
          en: 'Protection isn’t only for parents—it protects the parents who raised you.',
          bm: 'Perlindungan bukan hanya untuk anak—ia melindungi ibu bapa yang membesarkan anda.',
        },
        pathA: {
          scene: 's3-climax-a',
          title: { en: 'Aging Parents Drain Their Retirement', bm: 'Ibu Bapa Korek Simpanan Hari Tua' },
          badge: { en: 'EPF Retirement Hit', bm: 'KWSP Persaraan Terjejas' },
          chips: [
            { emoji: '👴', label: { en: 'Parents Pay Everything', bm: 'Ibu Bapa Tanggung Semua' } },
            { emoji: '📉', label: { en: 'Zero Income Coming In', bm: 'Tiada Pendapatan Masuk' } },
            { emoji: '💔', label: { en: 'Heavy Emotional Guilt', bm: 'Rasa Bersalah Amat Berat' } },
          ],
          meterLabel: { en: 'Burden on Parents', bm: 'Beban Pada Ibu Bapa' },
          meterValue: 94,
        },
        pathB: {
          scene: 's3-climax-b',
          title: { en: 'RM 500,000 TPD Benefit Pays Out', bm: 'Pampasan TPD RM 500,000 Dibayar' },
          badge: { en: '+RM 500k Dignity Fund', bm: '+RM 500k Dana Maruah' },
          chips: [
            { emoji: '🛡️', label: { en: 'Parents’ EPF 100% Safe', bm: 'KWSP Ibu Bapa 100% Selamat' } },
            { emoji: '💰', label: { en: 'Lump Sum Paid to Nadia', bm: 'Tunai Terus Kepada Nadia' } },
            { emoji: '🤗', label: { en: 'Tears of Relief', bm: 'Air Mata Kelegaan' } },
          ],
          meterLabel: { en: 'Family Relief', bm: 'Kelegaan Keluarga' },
          meterValue: 94,
        },
      },
      {
        act: 'resolution',
        actBadge: { en: '4. Resolution', bm: '4. Kesan' },
        timeLabel: { en: 'Month 6 — Rehab', bm: 'Bulan ke-6 — Pemulihan' },
        headline: {
          en: 'Quality physiotherapy vs skipping care to save money',
          bm: 'Fisioterapi terbaik vs terpaksa berjimat kos rawatan',
        },
        caption: {
          en: 'Recovery speed and quality of life depend directly on funding.',
          bm: 'Kualiti hidup dan pemulihan bergantung terus kepada kemampuan dana.',
        },
        pathA: {
          scene: 's3-res-a',
          title: { en: 'Relying on Donations & Relatives', bm: 'Bergantung Pada Sumbangan & Saudara' },
          badge: { en: 'Rehab Cut Short', bm: 'Rehab Terpaksa Dikurangkan' },
          chips: [
            { emoji: '🫙', label: { en: 'Crowdfunding / Borrowing', bm: 'Rayuan Derma / Meminjam' } },
            { emoji: '😔', label: { en: 'Basic Care Only', bm: 'Penjagaan Asas Sahaja' } },
            { emoji: '💸', label: { en: 'Constant Monthly Stress', bm: 'Tekanan Wang Setiap Bulan' } },
          ],
          meterLabel: { en: 'Financial Strain', bm: 'Tekanan Kewangan' },
          meterValue: 95,
        },
        pathB: {
          scene: 's3-res-b',
          title: { en: 'Top Physiotherapy & Home Support', bm: 'Fisioterapi Terbaik & Sokongan Penuh' },
          badge: { en: 'Full Rehab Funded', bm: 'Rehab Penuh Dibiayai' },
          chips: [
            { emoji: '🩺', label: { en: 'Dedicated Physiotherapist', bm: 'Pakar Fisioterapi Khas' } },
            { emoji: '🏠', label: { en: 'Home Adapted Comfortably', bm: 'Rumah Diubah Suai Selesa' } },
            { emoji: '💪', label: { en: 'Regaining Confidence', bm: 'Kembali Berkeyakinan' } },
          ],
          meterLabel: { en: 'Recovery Quality', bm: 'Kualiti Pemulihan' },
          meterValue: 95,
        },
      },
      {
        act: 'ending',
        actBadge: { en: '5. Ending', bm: '5. Pengakhiran' },
        timeLabel: { en: 'Year 2', bm: 'Tahun ke-2' },
        headline: {
          en: 'A burden on aging parents—or independent with dignity?',
          bm: 'Membebankan ibu bapa—atau berdikari dengan penuh maruah?',
        },
        caption: {
          en: 'Starting at Age 27 costs just a few coffees a week—and protects everyone you love.',
          bm: 'Bermula pada umur 27 cuma serendah beberapa cawan kopi seminggu—melindungi insan tersayang.',
        },
        pathA: {
          scene: 's3-end-a',
          title: { en: 'Exhausted Parents, Endless Worry', bm: 'Ibu Bapa Keletihan, Risau Berpanjangan' },
          badge: { en: 'Lifelong Dependency', bm: 'Bergantung Seumur Hidup' },
          chips: [
            { emoji: '🌧️', label: { en: 'Parents Still Working Late', bm: 'Ibu Bapa Terpaksa Terus Kerja' } },
            { emoji: '😞', label: { en: 'Lost Independence', bm: 'Hilang Kebebasan Diri' } },
            { emoji: '⚠️', label: { en: 'No Retirement Left', bm: 'Tiada Baki Persaraan' } },
          ],
          meterLabel: { en: 'Long-Term Burden', bm: 'Beban Jangka Panjang' },
          meterValue: 97,
        },
        pathB: {
          scene: 's3-end-b',
          title: { en: 'Independent Remote Career & Peaceful Parents', bm: 'Berdikari Kerja Jarak Jauh & Ibu Bapa Tenang' },
          badge: { en: 'Full Dignity Preserved', bm: 'Maruah 100% Terpelihara' },
          chips: [
            { emoji: '💻', label: { en: 'Retrained for Remote Work', bm: 'Kerjaya Jarak Jauh Baru' } },
            { emoji: '🌻', label: { en: 'Parents Enjoy Retirement', bm: 'Ibu Bapa Nikmati Persaraan' } },
            { emoji: '🌟', label: { en: 'Self-Sufficient & Proud', bm: 'Berdikari Dengan Bangga' } },
          ],
          meterLabel: { en: 'Dignity & Independence', bm: 'Maruah & Kebebasan' },
          meterValue: 98,
        },
      },
    ],
  },
];
