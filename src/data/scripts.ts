import { ScriptItem } from '../types';

/**
 * Radically human, conversational Malaysian WhatsApp scripts.
 * Based on real WhatsApp outreach best practices:
 * - Short, natural bubbles (no corporate walls of text)
 * - Always give an easy out ("no worries if you're already sorted")
 * - Emotionally resonant & curiosity-driven
 */
export const WHATSAPP_SCRIPTS: ScriptItem[] = [
  // ===================== ZERO-PITCH & YEAR-END CLOSERS =====================
  {
    id: 'ice-zero-pitch-checkup',
    category: 'icebreakers',
    title: {
      en: 'Zero-Pitch "Mind Testing This?" Checkup Invite',
      bm: 'Jemputan Tanpa Menjual "Tolong Cuba Alat Ni?"',
    },
    situation: {
      en: 'Hate pitching? Ask for feedback on your 60-Second Checkup link instead. Zero sales pressure—curiosity does the work.',
      bm: 'Tak suka menjual? Minta maklum balas untuk pautan Semakan 60-Saat anda. Tiada tekanan langsung—rasa ingin tahu buat kerja.',
    },
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name]! Random favour—I just put together a 60-second Malaysia protection checkup tool (no login, no phone number needed). Mind testing it and telling me if the score feels accurate? Promise not selling anything! 😅 [Paste Checkup Link] — [Agent Name]',
          formal:
            'Hi [Client Name], hope your week is going smoothly. I recently created a quick 60-second Takaful & medical checkup tool (no signup needed) to help people spot blind spots easily. Would you mind trying it out and sharing your honest feedback? [Paste Checkup Link] — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name]! Minta tolong sikit boleh? Saya baru buat alat Semakan Perlindungan 60-Saat (tak payah login atau isi nombor). Boleh tolong test & bagitahu skor dia rasa tepat tak? Janji tak jual apa-apa! 😅 [Tampal Pautan Semakan] — [Agent Name]',
          formal:
            'Assalamualaikum / Hai [Client Name], saya baru membangunkan alat Semakan Perlindungan Takaful 60-Saat yang ringkas (tiada pendaftaran diperlukan). Boleh saya minta pendapat jujur awak jika cuba sebentar? [Tampal Pautan Semakan] — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name]! Quick favour—I built a 60-second Malaysia protection checkup (no signup, no phone number needed). Mind testing it and telling me if the score feels accurate? Promise zero sales pitch! 😅 [Paste Checkup Link] — [Agent Name]',
          formal:
            'Hi [Client Name], hope you’re having a good week. I put together a quick 60-second protection checkup tool (no signup required) to make spotting coverage gaps simple. Would you mind testing it and letting me know what you think? [Paste Checkup Link] — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name]! Minta tolong sikit—saya baru siapkan Semakan Perlindungan 60-Saat (tak perlu login atau isi nombor). Boleh tolong cuba & bagitahu keputusan dia okay tak? Janji tak menjual! 😅 [Tampal Pautan Semakan] — [Agent Name]',
          formal:
            'Hai [Client Name], saya baru siapkan alat Semakan Perlindungan 60-Saat yang ringkas (tiada pendaftaran). Jika berkelapangan, boleh kongsikan pandangan jujur awak selepas mencubanya? [Tampal Pautan Semakan] — [Agent Name]',
        },
      },
    },
  },
  {
    id: 'fu-yearend-cleanup',
    category: 'followup',
    title: {
      en: 'Year-End "Close the File" Text (Revives Ghosted Leads)',
      bm: 'Mesej "Tutup Fail Akhir Tahun" (Hidupkan Semula Prospek Senyap)',
    },
    situation: {
      en: 'Highest-reply message for people who said "thinking about it" or ghosted. Giving them an easy out triggers honest replies.',
      bm: 'Mesej kadar balasan tertinggi untuk prospek yang senyap atau "nak fikir dulu". Memberi jalan keluar yang mudah buat mereka balas jujur.',
    },
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name], I’m wrapping up my files for the year and saw we never finished looking at your Takaful plan. Totally no pressure—should I close your file out for now, or is this still something you want to sort before the new year? — [Agent Name]',
          formal:
            'Hi [Client Name], I’m currently organizing my year-end client files and noticed we left your Takaful review open. No obligation at all—would you like me to close out your file for the year, or is this still on your radar before 31 December? — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name], saya tengah kemas fail hujung tahun dan perasan pelan Takaful kita hari tu tergantung. Tak ada paksaan langsung ya—patut saya tutup dulu fail awak, atau awak masih nak selesaikan sebelum tahun baru? — [Agent Name]',
          formal:
            'Assalamualaikum / Hai [Client Name], saya sedang mengemas kini fail hujung tahun dan mendapati semakan Takaful awak masih terbuka. Tiada paksaan langsung—adakah awak mahu saya tutup fail ini dahulu, atau masih bercadang untuk selesaikan sebelum 31 Disember? — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name], I’m wrapping up my files for the year and saw we never finished your protection plan. Zero pressure—should I close your file out for now, or is this still something you want to settle before the new year? — [Agent Name]',
          formal:
            'Hi [Client Name], I’m currently closing out my year-end files and noticed your protection quote is still open. No hard feelings either way—should I close your file for now, or is this still something you’d like to wrap up before 31 December? — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name], saya tengah kemas fail hujung tahun dan perasan pelan perlindungan kita hari tu belum selesai. Tiada paksaan langsung—saya tutup dulu fail awak, atau awak masih nak uruskan sebelum tahun baru? — [Agent Name]',
          formal:
            'Hai [Client Name], saya sedang mengemas fail hujung tahun dan mendapati sebut harga perlindungan awak masih terbuka. Tiada paksaan—patut saya tutup fail ini dahulu, atau masih dalam perancangan sebelum 31 Disember? — [Agent Name]',
        },
      },
    },
  },
  {
    id: 'fu-post-quote-disarmer',
    category: 'followup',
    title: {
      en: 'Post-Quotation Disarmer ("Budget or Too Complicated?")',
      bm: 'Penawar Lepas Sebut Harga ("Bajet atau Terlalu Rumit?")',
    },
    situation: {
      en: 'Send this when someone went quiet after seeing a quotation. Pair it with your 1-Screen 2-Option Card!',
      bm: 'Hantar bila prospek senyap lepas tengok sebut harga. Padankan dengan Kad 2 Pilihan anda!',
    },
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name], totally fair if life got busy! Just so I don’t spam you—when you looked at the Takaful quote, was the monthly amount a bit high, or did the document just feel too complicated? I can simplify it into 2 tiny options on 1 screen if that helps 😊 — [Agent Name]',
          formal:
            'Hi [Client Name], hope you’re doing well. Just checking in briefly—after reviewing the Takaful quotation, was the monthly contribution outside your comfort zone, or would a simpler 1-page comparison of 2 options make it easier to decide? Happy to prepare that for you. — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name], faham sangat kalau tengah sibuk! Cuma nak tanya jujur supaya saya tak mengganggu—lepas tengok sebut harga Takaful tu, bajet bulanan agak tinggi ke, atau dokumen tu rasa terlalu rumit? Saya boleh ringkaskan jadi 2 pilihan mudah dalam 1 skrin je 😊 — [Agent Name]',
          formal:
            'Assalamualaikum / Hai [Client Name], cuma nak pastikan—selepas melihat sebut harga Takaful tempoh hari, adakah sumbangan bulanan kurang selesa atau lebih mudah jika saya ringkaskan kepada 2 pilihan jelas dalam 1 muka surat? Saya sedia bantu. — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name], totally fair if work got crazy! Just so I don’t bother you—after seeing the quote, was the monthly budget a bit high, or did the PDF just feel way too long? I can strip it down to 2 simple options on 1 screen if that helps 😊 — [Agent Name]',
          formal:
            'Hi [Client Name], hope your week is going well. Quick question—after reviewing the quotation, was the monthly premium above what you had in mind, or would a cleaner 1-page summary with 2 options be easier to compare? Happy to send that over. — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name], faham sangat kalau kerja sibuk! Nak tanya jujur—lepas tengok sebut harga tu, bajet bulanan rasa tinggi sikit ke, atau PDF tu terlalu panjang? Saya boleh ringkaskan jadi 2 pilihan mudah dalam 1 skrin je 😊 — [Agent Name]',
          formal:
            'Hai [Client Name], cuma nak bertanya—selepas menyemak sebut harga tempoh hari, adakah premium bulanan di luar bajet atau lebih mudah jika saya sediakan ringkasan 1 muka surat dengan 2 pilihan? Saya sedia bantu. — [Agent Name]',
        },
      },
    },
  },
  // ===================== ICEBREAKERS =====================
  {
    id: 'ice-warm-friend',
    category: 'icebreakers',
    title: {
      en: 'Old Friend / Warm Contact (2-Step Natural Opener)',
      bm: 'Rakan Lama / Kenalan (Sapaan Santai 2 Langkah)',
    },
    situation: {
      en: 'Tip: Send Msg 1 first! Wait for them to reply before sending Msg 2—never pitch on message 1.',
      bm: 'Tip: Hantar Mesej 1 dulu! Tunggu mereka balas baru hantar Mesej 2—jangan terus menjual pada mesej pertama.',
    },
    linkedCalc: 'income',
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name]! Lama tak borak 😊 How have you and the family been lately?\n\n— (After they reply) —\n\nSo glad to hear that! Honestly I’m not trying to sell you anything today—I recently started helping friends check if their Hibah & medical card actually match today’s costs. If you’re already sorted, awesome! But if you ever want a quick 2-min visual check, just say the word 😊 — [Agent Name]',
          formal:
            'Hi [Client Name], hope you and the family have been keeping well lately.\n\n— (After they reply) —\n\nGlad to hear things are good! Just sharing a quick update—I’m now advising families on Takaful & Hibah protection. No pressure at all, just wondering if you’ve ever done a quick check on whether your current setup still covers your family’s monthly commitments? Happy to share a simple visual tool anytime. — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name]! Lama gila tak borak 😊 Awak dengan family sihat ke sekarang?\n\n— (Lepas mereka balas) —\n\nAlhamdulillah seronok dengar! Jujur cakap, tak jual apa-apa pun hari ni—saja nak share saya sekarang bantu kawan-kawan semak pelan Hibah & kad perubatan dorang cukup tak dengan kos sekarang. Kalau awak dah ada & puas hati, bagus sangat! Tapi kalau teringin nak tengok anggaran visual 2 minit, roger je ya 😊 — [Agent Name]',
          formal:
            'Assalamualaikum / Hai [Client Name], harap awak dan keluarga sentiasa sihat.\n\n— (Lepas mereka balas) —\n\nAlhamdulillah, lega dengar. Saja nak berkongsi perkembangan—saya kini membantu keluarga menyusun perlindungan Takaful & Hibah. Tiada paksaan langsung ya, cuma kalau awak belum pernah semak cukup tak perlindungan sedia ada dengan kos hari ini, saya sudi kongsikan semakan ringkas 2 minit. — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name]! Long time no chat 😊 How’s work and life treating you lately?\n\n— (After they reply) —\n\nNice, glad to hear that! Honestly not pitching anything today—I’ve been helping friends sanity-check their medical & income protection since hospital bills jumped so much. If you’re already well covered, great! If you’re ever curious to see a 2-min visual check, just let me know 😊 — [Agent Name]',
          formal:
            'Hi [Client Name], hope you’ve been having a great week lately.\n\n— (After they reply) —\n\nGlad to hear things are going well! Quick life update—I’m now helping clients structure their medical and income protection plans. Zero pressure at all, just wondering if you’ve ever checked whether your current coverage keeps up with today’s medical inflation? Happy to share a quick visual anytime. — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name]! Lama tak sembang 😊 Kerja dengan life okay ke sekarang?\n\n— (Lepas mereka balas) —\n\nBaguslah kalau semua okay! Jujur tak menjual pun hari ni—saya sekarang tolong kawan-kawan semak kad perubatan & perlindungan gaji sebab kos hospital makin naik. Kalau awak dah cover elok, steady! Tapi kalau nak tengok semakan visual 2 minit, bagitahu je ya 😊 — [Agent Name]',
          formal:
            'Hai [Client Name], harap semuanya berjalan lancar untuk awak minggu ni.\n\n— (Lepas mereka balas) —\n\nGembira dengar berita baik tu. Saja nak maklumkan, saya sekarang membantu klien menyemak pelan perubatan & perlindungan pendapatan. Tiada paksaan ya—jika awak berminat untuk semakan ringkas 2 minit bagi melihat jurang perlindungan semasa, saya sedia bantu. — [Agent Name]',
        },
      },
    },
  },
  {
    id: 'ice-cold-stranger',
    category: 'icebreakers',
    title: {
      en: 'Cold Contact / Stranger (Honest & Permission-First)',
      bm: 'Prospek Baru / Orang Asing (Jujur & Minta Izin Dulu)',
    },
    situation: {
      en: 'Disarms defensiveness immediately by admitting it’s a cold text and giving them an easy out.',
      bm: 'Hilangkan rasa curiga serta-merta dengan cara jujur dan beri mereka pilihan mudah untuk kata tidak.',
    },
    linkedCalc: 'medical',
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name], hope your week’s going okay! I know getting a random WhatsApp from a Takaful advisor can feel annoying 😅 so I’ll keep this super short.\n\nA client of mine just got hit with a surprise hospital bill that went way over their company card limit, and it got me wondering—are you 100% sure your current setup actually covers you if something happens tomorrow? Totally fine if you’re already sorted! — [Agent Name]',
          formal:
            'Hi [Client Name], nice connecting with you. I’ll keep this brief—I help Malaysians check whether their current medical & Hibah coverage has any hidden blind spots, especially with hospital costs rising 12–15% every year.\n\nNo worries at all if you already have a trusted advisor, just thought I’d ask if you’d like a quick 1-minute visual check for your own peace of mind? — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name], harap minggu awak berjalan lancar! Saya tahu dapat WhatsApp tiba-tiba daripada ejen Takaful kadang-kadang rasa janggal 😅 jadi saya ringkaskan terus ya.\n\nBaru minggu lepas ada kenalan kena bil hospital mengejut sampai melebihi had kad syarikat—buat saya terfikir nak tanya, awak yakin ke pelan sekarang betul-betul cukup kalau jadi apa-apa esok? Kalau dah ada & selesa, tak apa langsung! — [Agent Name]',
          formal:
            'Assalamualaikum / Hai [Client Name], salam perkenalan. Saya [Agent Name], perunding Takaful. Saya sering bantu keluarga semak sama ada kad perubatan & Hibah sedia ada masih mencukupi dengan kenaikan kos hospital 12–15% setahun.\n\nTiada masalah jika awak sudah ada perunding yang dipercayai—cuma nak tanya jika awak sudi tengok carta visual 1 minit sebagai rujukan sendiri?',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name], hope your week’s going well! I know getting an insurance message out of the blue can be annoying 😅 so I’ll keep it super short.\n\nSomeone I spoke to last week realized their company medical card wouldn’t even cover half a major surgery today. Just curious—are you confident your current setup would protect your savings if something unexpected happened? Totally fine to ignore if you’re all set! — [Agent Name]',
          formal:
            'Hi [Client Name], pleasure connecting with you. I’ll keep this short—I help working professionals spot blind spots in their medical and income protection before they actually need to claim.\n\nNo worries if you already have an advisor you’re happy with—would you be open to a quick 1-minute visual check just for peace of mind? — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name], harap minggu awak okay! Saya tahu dapat mesej insurans tiba-tiba kadang rasa awkward 😅 jadi saya terus terang & ringkas ya.\n\nMinggu lepas ada kenalan terkejut bila tahu kad perubatan syarikat tak cukup nak cover separuh pun kos pembedahan besar sekarang. Saja nak tanya—awak yakin ke simpanan awak selamat kalau jadi apa-apa mengejut? Kalau dah settle elok, abaikan je mesej ni ya! — [Agent Name]',
          formal:
            'Salam sejahtera [Client Name], saya [Agent Name]. Saya membantu golongan bekerja mengenal pasti jurang dalam kad perubatan dan perlindungan gaji sebelum musibah berlaku.\n\nTiada paksaan jika awak sudah mempunyai pelan yang memuaskan—adakah awak terbuka untuk melihat semakan visual 1 minit sebagai rujukan?',
        },
      },
    },
  },
  {
    id: 'ice-milestone',
    category: 'icebreakers',
    title: {
      en: 'Life Milestone Hook (New Baby / New House / Promotion)',
      bm: 'Fasa Baru Hidup (Bayi Baru / Rumah Baru / Naik Pangkat)',
    },
    situation: {
      en: 'High emotional relevance when you notice a contact just had a baby, bought a house, or got married.',
      bm: 'Sangat menyentuh hati apabila kenalan baru dapat cahaya mata, beli rumah, atau baru berkahwin.',
    },
    linkedCalc: 'income',
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name]! Huge congrats on the big milestone!! 🎉 Really happy for you and the family.\n\nNot trying to spoil the celebration or sell anything today—just a gentle thought from a friend in Takaful: when life levels up like this, it’s usually the best time to make sure the people you love are 100% shielded if anything unexpected happens. Whenever you’re ready, happy to do a chill 5-min checkup for you 😊 — [Agent Name]',
          formal:
            'Congratulations on your wonderful milestone, [Client Name]! Wishing you and your family every blessing ahead.\n\nWhenever things settle down, it’s often a great moment to review whether your family’s Hibah and medical safety net has caught up to this new chapter. No rush at all—just here if you’d ever like a quick walkthrough. — [Agent Name]',
        },
        bm: {
          casual:
            'Tahniah banyak-banyak [Client Name]!! 🎉 Seronok betul tengok fasa baru awak & keluarga.\n\nTak nak potong mood atau menjual apa-apa pun hari ni—cuma pesanan mesra daripada kawan dalam bidang Takaful: bila tanggungjawab bertambah macam ni, inilah masa paling cantik nak pastikan orang tersayang betul-betul terjaga. Bila dah lapang nanti, roger je kalau nak buat semakan santai 5 minit 😊 — [Agent Name]',
          formal:
            'Tahniah atas pencapaian dan fasa baru ini, [Client Name]! Semoga dipermudahkan segala urusan anda sekeluarga.\n\nApabila urusan sudah tenang nanti, inilah masa yang baik untuk menyemak sama ada Hibah dan perlindungan perubatan keluarga seiring dengan komitmen baru. Tiada tergesa-gesa—saya sedia membantu bila-bila masa. — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name]! Huge congrats on the new chapter!! 🎉 So happy for you.\n\nZero sales pitch today—just a friendly nudge: when life levels up like this, most people forget their safety net is still stuck in their old chapter. Whenever you’re settled in, happy to run a quick 5-min visual check with you, no strings attached 😊 — [Agent Name]',
          formal:
            'Warmest congratulations on your new milestone, [Client Name]! Wishing you every success ahead.\n\nWhen things calm down, it’s usually a great time to ensure your income and family protection reflects your new responsibilities. Feel free to reach out anytime for a quick, no-obligation review. — [Agent Name]',
        },
        bm: {
          casual:
            'Tahniah sangat-sangat [Client Name]!! 🎉 Tumpang gembira untuk awak!\n\nTak menjual pun hari ni—cuma ingatan mesra: bila fasa hidup berubah macam ni, ramai terlupa perlindungan lama belum dikemas kini ikut komitmen baru. Bila dah reda sibuk nanti, roger je kalau nak tengok semakan visual 5 minit 😊 — [Agent Name]',
          formal:
            'Tahniah atas fasa baru ini, [Client Name]! Semoga segala urusan dipermudahkan.\n\nApabila sudah lapang kelak, elok juga menyemak sama ada perlindungan pendapatan dan perubatan anda selari dengan tanggungjawab baru. Hubungi saya bila-bila masa jika perlukan semakan ringkas. — [Agent Name]',
        },
      },
    },
  },

  // ===================== OBJECTION HANDLERS =====================
  {
    id: 'obj-company-card',
    category: 'objections',
    title: {
      en: '"My company already gives me a medical card"',
      bm: '"Syarikat saya dah bagi kad perubatan"',
    },
    situation: {
      en: 'Validate them first, then ask one gentle question that makes them feel the gap themselves.',
      bm: 'Puji dulu, kemudian tanya satu soalan lembut yang buat mereka sedar sendiri risikonya.',
    },
    linkedCalc: 'medical',
    body: {
      takaful: {
        en: {
          casual:
            'Honestly that’s great [Client Name]—not every employer gives good benefits 👍\n\nCan I ask you one quick thing though? A company card is kinda like a company laptop—it’s awesome while we work there, but we have to hand it back the day we resign or retire. If we pick up high blood pressure or anything before that day, getting our own Takaful card later becomes super hard. Want to see a 30-sec chart of how fast hospital bills outgrow company limits?',
          formal:
            'That is genuinely helpful to have right now, [Client Name].\n\nThe only question I encourage clients to think about is: what happens the day you change careers or retire? If any health condition appears before then, personal Takaful plans may exclude it permanently. Let me show you a quick visual on medical inflation vs typical corporate limits so you can decide for yourself.',
        },
        bm: {
          casual:
            'Bagus sangat tu [Client Name]—bukan semua majikan jaga staf macam tu 👍\n\nCuma saya nak tanya satu soalan jujur boleh? Kad syarikat ni macam laptop pejabat—seronok guna masa kerja, tapi hari kita berhenti atau bersara, kita kena pulangkan. Kalau sebelum hari tu kita dah ada darah tinggi atau kencing manis, memang susah nak lepas kad Takaful sendiri nanti. Nak tengok graf 30 saat kos hospital vs had kad syarikat?',
          formal:
            'Alhamdulillah, manfaat syarikat memang banyak membantu buat masa sekarang, [Client Name].\n\nCuma satu perkara yang sering terlepas pandang: perlindungan majikan tamat sebaik sahaja kita bertukar kerja atau bersara. Jika rekod kesihatan muncul sebelum itu, pelan Takaful peribadi mungkin mengenakan pengecualian. Mari saya tunjukkan ilustrasi ringkas inflasi perubatan untuk rujukan awak.',
        },
      },
      life: {
        en: {
          casual:
            'Honestly that’s awesome [Client Name]—good employer benefits are a huge plus 👍\n\nQuick honest question though: a company card is like a company car—great while you’re there, gone the day you resign or retire. If any health issue pops up before then, getting personal cover later means exclusions. Want to see a quick 30-sec visual comparing company limits against Malaysia’s hospital inflation?',
          formal:
            'Employer medical coverage is certainly a great perk today, [Client Name].\n\nThe key risk is portability: corporate coverage stops when you switch jobs or retire, and pre-existing conditions developed before then won’t be covered by a new personal plan. Let me share a quick 30-second visual so you can see the exact gap.',
        },
        bm: {
          casual:
            'Bagus sangat majikan jaga kebajikan macam tu, [Client Name] 👍\n\nCuma tanya satu soalan jujur ya: kad syarikat ni macam kereta syarikat—best pakai sekarang, tapi hari kita berhenti atau bersara terus tamat. Kalau sempat ada rekod kesihatan sebelum tu, susah nak ambil pelan peribadi nanti. Nak saya tunjuk graf 30 saat had syarikat vs kos hospital Malaysia?',
          formal:
            'Manfaat perubatan majikan sememangnya kelebihan yang baik hari ini, [Client Name].\n\nCuma risikonya apabila kita bertukar kerjaya atau bersara, perlindungan tersebut tamat dan penyakit yang sudah wujud sukar dilindungi pelan baru. Izinkan saya tunjuk unjuran visual 30 saat untuk gambaran jelas.',
        },
      },
    },
  },
  {
    id: 'obj-still-young',
    category: 'objections',
    title: {
      en: '"I’m still young & healthy — maybe next year"',
      bm: '"Saya masih muda & sihat — tunggu tahun depan lah"',
    },
    situation: {
      en: 'Emotional reframe: We don’t buy protection with money alone—we buy it with our clean health.',
      bm: 'Sentuh emosi: Kita bukan mohon perlindungan dengan duit semata-mata—kita mohon dengan kesihatan yang masih bersih.',
    },
    linkedCalc: 'waiting',
    body: {
      takaful: {
        en: {
          casual:
            'Haha I totally get that feeling [Client Name], when we’re young and healthy it feels like we’ve got all the time in the world 😄\n\nThe funny twist with Takaful is we don’t actually buy it with money—we buy it with our health. Right now you’ve got the cleanest health AND the lowest rate you’ll ever see. Even waiting 5 years shrinks what your RM100 can protect. Let me show you a quick visual—takes 20 seconds!',
          formal:
            'I completely understand, [Client Name]—when we feel healthy, protection rarely feels urgent.\n\nIn reality, good health is the exact currency that gets Takaful approved at the lowest rate. Waiting even a few years increases long-term cost and exposes you to unexpected health changes. Here is a quick visual showing the real difference between starting now vs waiting.',
        },
        bm: {
          casual:
            'Haha faham sangat perasaan tu [Client Name], bila badan sihat & muda memang rasa macam sempat lagi 😄\n\nCuma realiti Takaful ni pelik sikit—kita bukan mohon guna duit semata-mata, kita mohon guna kesihatan. Hari ni kesihatan awak paling bersih & kadar paling murah seumur hidup. Tangguh 5 tahun je dah buat kuasa RM100 menyusut banyak. Jom tengok graf 20 saat ni!',
          formal:
            'Saya faham sangat, [Client Name]—ketika sihat memang jarang terasa terdesak.\n\nHakikatnya, kesihatan yang baik itulah syarat utama kelulusan Takaful pada kadar terendah. Menangguh beberapa tahun bukan saja menaikkan sumbangan, malah membawa risiko rekod kesihatan berubah. Mari lihat perbandingan visual ringkas ini.',
        },
      },
      life: {
        en: {
          casual:
            'Haha totally get you [Client Name], when we’re young and healthy it never feels urgent 😄\n\nThe ironic thing about insurance is we don’t buy it with money—we buy it with our health. Today is literally the cheapest rate you’ll ever get in your life. Let me show you a quick 20-sec chart of what waiting 5 years actually does to your RM100.',
          formal:
            'I completely understand, [Client Name]—it rarely feels urgent when everything is going well.\n\nHowever, good health is what unlocks full approval at the lowest lifetime rate. Delaying by even 5 years raises costs and risks unexpected exclusions. Let me share a quick visual comparison.',
        },
        bm: {
          casual:
            'Haha faham sangat [Client Name], masa muda & sihat memang rasa belum perlu lagi 😄\n\nTapi ironinya insurans ni dibeli dengan kesihatan, bukan duit semata-mata. Hari ni secara literal kadar paling murah seumur hidup awak. Jom saya tunjuk carta 20 saat beza mula sekarang vs tunggu 5 tahun.',
          formal:
            'Saya amat memahami, [Client Name]. Namun kesihatan semasa adalah faktor utama kelulusan penuh pada kadar terendah. Menangguhkan 5 tahun meningkatkan kos dan risiko pengecualian. Mari kita lihat perbandingan visualnya.',
        },
      },
    },
  },
  {
    id: 'obj-too-expensive',
    category: 'objections',
    title: {
      en: '"Tight budget right now / Sounds expensive"',
      bm: '"Bajet ketat sekarang / Macam mahal"',
    },
    situation: {
      en: 'Remove pressure immediately—never push a big plan. Anchor around protecting 100% of salary with just 5%.',
      bm: 'Buang tekanan serta-merta—jangan paksa pelan besar. Fokus lindungi 100% gaji dengan hanya 5% bajet selesa.',
    },
    linkedCalc: 'income',
    body: {
      takaful: {
        en: {
          casual:
            '100% hear you [Client Name]—cashflow comes first, always 🙏 I would never want a plan to stress your monthly budget.\n\nThat’s actually why we start small—even 5% of income can protect 100% of what your family relies on via Hibah Takaful. Finding a small amount today is way gentler than a family trying to replace a full salary tomorrow. Want to plug in your own comfort number together? Zero pressure.',
          formal:
            'I completely respect your cashflow priorities, [Client Name]. A good Takaful plan should protect your peace of mind, never strain your monthly budget.\n\nWe can always start with an essential layer within a comfortable 5% allocation and build up later. Let’s look at your exact gap first so you only cover what truly matters.',
        },
        bm: {
          casual:
            'Faham sangat [Client Name]—duit belanja bulanan tetap nombor satu 🙏 Saya sendiri takkan cadang pelan yang buat awak rasa terbeban.\n\nSebab tu kita selalu mula kecil ikut kemampuan—asingkan 5% je pun dah boleh lindungi 100% gaji yang keluarga harapkan melalui Hibah Takaful. Lebih ringan susun sikit hari ni berbanding keluarga hilang keseluruhan gaji esok. Jom kita kira ikut angka selesa awak sendiri?',
          formal:
            'Saya amat menghormati keutamaan aliran tunai awak, [Client Name]. Pelan Takaful sepatutnya memberi ketenangan, bukan beban bulanan.\n\nKita sentiasa boleh bermula dengan perlindungan asas dalam lingkungan 5% bajet selesa dahulu. Mari kita semak jurang sebenar supaya awak hanya ambil apa yang benar-benar penting.',
        },
      },
      life: {
        en: {
          casual:
            'Totally hear you [Client Name]—monthly cashflow always comes first 🙏 A plan should never feel heavy.\n\nWe never have to start big—setting aside even 5% of income can shield 100% of your household bills. Let’s check your real gap first and keep it strictly inside whatever monthly number feels comfortable to you.',
          formal:
            'I completely respect your budget priorities, [Client Name]. Good protection should fit comfortably within 5% of your income without straining cashflow.\n\nWe can start with the essentials first and review your exact gap together.',
        },
        bm: {
          casual:
            'Faham sangat [Client Name]—bajet bulanan memang kena jaga dulu 🙏 Pelan perlindungan tak patut buat kita rasa sempit.\n\nKita tak perlu mula besar—5% daripada gaji pun dah boleh lindungi komitmen utama keluarga. Jom semak jurang sebenar dulu, lepas tu kita ikut 100% bajet selesa awak.',
          formal:
            'Saya menghormati keutamaan bajet awak, [Client Name]. Perlindungan yang baik harus selesa dalam 5% pendapatan tanpa membebankan aliran tunai. Mari kita lihat jurang sebenar dahulu.',
        },
      },
    },
  },
  {
    id: 'obj-ask-spouse',
    category: 'objections',
    title: {
      en: '"Let me talk to my spouse first"',
      bm: '"Saya bincang dengan pasangan dulu ya"',
    },
    situation: {
      en: 'Warmly support the couple’s conversation and arm them with the visual summary card so they don’t have to explain from memory.',
      bm: 'Sokong keputusan bersama dan bekalkan kad ringkasan visual supaya mudah ditunjukkan kepada pasangan.',
    },
    linkedCalc: 'income',
    body: {
      takaful: {
        en: {
          casual:
            'Of course [Client Name]! Honestly I love when couples decide this together—it’s literally about protecting each other 😊\n\nSo you don’t have to memorize any numbers, I’m sending over the clean visual Hibah & Income Gap card we just did. Show it to your spouse over dinner, and if either of you has questions, just WhatsApp me anytime!',
          formal:
            'Absolutely, [Client Name]—family protection is always best decided together.\n\nTo make your discussion easy, I’ll send over the visual summary of our Hibah and income gap review so your spouse can see the exact picture clearly. Happy to answer any questions both of you have.',
        },
        bm: {
          casual:
            'Mestilah [Client Name]! Jujur saya paling suka bila suami isteri bincang sama-sama—sebab ini memang tentang saling melindungi 😊\n\nSupaya awak tak payah hafal nombor, saya hantar kad visual Hibah & Jurang Gaji yang kita buat tadi. Tunjuk je masa santai dengan pasangan, kalau ada apa-apa soalan roger saya bila-bila masa ya!',
          formal:
            'Sangat setuju, [Client Name]—keputusan perlindungan keluarga memang paling baik dibuat bersama.\n\nSaya hantarkan kad ringkasan visual analisis Hibah tadi untuk memudahkan perbincangan dengan pasangan awak. Hubungi saya bila-bila masa jika ada sebarang pertanyaan.',
        },
      },
      life: {
        en: {
          casual:
            '100% [Client Name]! Decisions about family are always best made together 😊\n\nTo make it super easy to share, I’ll send you the clean visual summary card we just calculated so your spouse can see it in 10 seconds. Feel free to drop me any questions you both have!',
          formal:
            'Of course, [Client Name]—this is a family decision best made together. I’ll send over the clean visual summary card for easy review with your spouse, and I’m happy to answer any questions either of you have.',
        },
        bm: {
          casual:
            'Setuju 100% [Client Name]! Hal keluarga memang terbaik bincang bersama 😊\n\nSaya hantarkan kad visual ringkas yang kita kira tadi supaya pasangan awak boleh tengok terus dalam 10 saat. Kalau ada apa-apa soalan, WhatsApp je saya!',
          formal:
            'Tentu sekali, [Client Name]—perancangan keluarga wajar dibincangkan bersama. Saya kongsikan kad ringkasan visual tadi untuk rujukan pasangan awak.',
        },
      },
    },
  },

  // ===================== FOLLOW-UP =====================
  {
    id: 'fu-after-calc',
    category: 'followup',
    title: {
      en: 'Smooth Bridge to Official GE Quotation',
      bm: 'Langkah Lembut ke Sebut Harga Rasmi GE',
    },
    situation: {
      en: 'Send right after showing the visuals/story so moving to the official Great Eastern iPad quotation feels natural.',
      bm: 'Hantar sejurus selepas tunjuk visual/kisah supaya langkah ke sebut harga rasmi Great Eastern rasa semula jadi.',
    },
    linkedCalc: 'income',
    body: {
      takaful: {
        en: {
          casual:
            'Really enjoyed our chat today [Client Name], thanks for being so open 🙏\n\nBased on the visual gap we saw, let me prepare 2 official Great Eastern Takaful options on my system—one "Essential" and one "Comprehensive", both strictly inside your comfort budget. Just drop me your DOB & smoking status and I’ll send both over tonight! — [Agent Name]',
          formal:
            'Thank you for the meaningful session today, [Client Name].\n\nBased on the protection gap we reviewed, I’ll gladly prepare two official Great Eastern Takaful illustrations tailored to your comfort budget. Kindly share your date of birth and occupation so I can generate exact official figures for you. — [Agent Name]',
        },
        bm: {
          casual:
            'Seronok sangat sembang dengan awak hari ni [Client Name], terima kasih sudi berkongsi 🙏\n\nIkut jurang visual yang kita tengok tadi, biar saya sediakan 2 pilihan rasmi Great Eastern Takaful—satu pelan "Asas" dan satu "Komprehensif", dua-dua dalam bajet selesa awak. Cuma hantar tarikh lahir & status merokok, malam ni saya kongsikan! — [Agent Name]',
          formal:
            'Terima kasih atas sesi perkongsian yang bermakna hari ini, [Client Name].\n\nBerdasarkan jurang perlindungan tadi, saya sedia menyediakan dua ilustrasi rasmi Great Eastern Takaful mengikut bajet selesa awak. Mohon kongsikan tarikh lahir dan jenis pekerjaan untuk penjanaan angka rasmi. — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Really enjoyed chatting today [Client Name], thanks for your time 🙏\n\nBased on the gap we mapped out, I’ll pull 2 official Great Eastern Life options—one "Essential" and one "Comprehensive"—both within your comfort zone. Just confirm your DOB & smoking status and I’ll share both tonight! — [Agent Name]',
          formal:
            'Thank you for your time today, [Client Name]. Based on the needs analysis we reviewed, I’ll gladly prepare two official Great Eastern Life quotations within your budget. Please confirm your date of birth and occupation for accurate official figures. — [Agent Name]',
        },
        bm: {
          casual:
            'Seronok bersembang hari ni [Client Name], terima kasih luangkan masa 🙏\n\nIkut jurang yang kita tengok tadi, saya sediakan 2 pilihan rasmi Great Eastern Life—pelan "Asas" dan "Komprehensif"—ikut bajet selesa awak. Sahkan tarikh lahir & status merokok ya, malam ni saya hantar! — [Agent Name]',
          formal:
            'Terima kasih atas masa awak hari ini, [Client Name]. Saya berbesar hati menyediakan dua sebut harga rasmi Great Eastern Life mengikut bajet awak. Mohon sahkan tarikh lahir dan pekerjaan untuk penjanaan rasmi. — [Agent Name]',
        },
      },
    },
  },
  {
    id: 'fu-gentle-nudge',
    category: 'followup',
    title: {
      en: 'Zero-Pressure Check-In (When They Went Quiet)',
      bm: 'Tanya Khabar Santai (Bila Prospek Senyap)',
    },
    situation: {
      en: 'Removes guilt and gives them an easy out—often gets an instant honest reply.',
      bm: 'Buang rasa serba salah dan beri jalan keluar mudah—selalunya dapat balasan jujur serta-merta.',
    },
    body: {
      takaful: {
        en: {
          casual:
            'Hey [Client Name] 😊 Just a quick gentle hello—no pressure at all! Did you get a chance to glance at the visual summary I sent, or has work been crazy this week? Totally okay if you want to pause for now, just checking in! — [Agent Name]',
          formal:
            'Hi [Client Name], just a polite check-in on the Takaful summary I shared earlier. No rush at all—please let me know if you’d like to adjust any numbers or revisit this another month. — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name] 😊 Saja nak tegur santai—tiada paksaan langsung ya! Sempat tengok ringkasan visual hari tu, atau minggu ni memang sibuk gila dengan kerja? Tak apa sangat kalau nak tangguh dulu, saja tanya khabar! — [Agent Name]',
          formal:
            'Assalamualaikum / Hai [Client Name], sekadar bertanya khabar mengenai ringkasan Takaful sebelum ini. Tidak tergesa-gesa—maklumkan jika awak ingin melaraskan angka atau menyambungnya bulan hadapan. — [Agent Name]',
        },
      },
      life: {
        en: {
          casual:
            'Hey [Client Name] 😊 Just checking in lightly—no rush at all! Did you manage to peek at the visual summary, or has life been super hectic? Totally fine to park it for now, just wanted to say hi! — [Agent Name]',
          formal:
            'Hi [Client Name], just a quick, polite follow-up on the protection summary I sent earlier. No rush—feel free to let me know if you’d like any adjustments or prefer to revisit later. — [Agent Name]',
        },
        bm: {
          casual:
            'Hai [Client Name] 😊 Saja jenguk sekejap—tak tergesa-gesa ya! Sempat tengok ringkasan visual tu, atau tengah sibuk sangat sekarang? Tak apa langsung kalau nak simpan dulu, saja bertanya khabar! — [Agent Name]',
          formal:
            'Hai [Client Name], sekadar membuat susulan santai mengenai ringkasan perlindungan sebelum ini. Maklumkan jika ada sebarang pelarasan yang awak inginkan. — [Agent Name]',
        },
      },
    },
  },
];
