# M38 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Kanal postining izohlar boʻlimi texnik jihatdan nima?
a) kanalning ichki treadi · b) alohida izoh bazasi ·
c) **bogʻlangan guruhga avto-forward qilingan postning treadi** ·
d) bot tomonidan yuritiladigan roʻyxat

**2.** Bitta postning izohlarini qanday oʻchirish mumkin?
a) kanal sozlamasidan · b) **guruhdagi avto-forward xabarini oʻchirish bilan** ·
c) `channels.setDiscussionGroup` ni qayta chaqirib · d) mumkin emas

**3.** Muhokama guruhini ulashdan **oldin** nima majburiy?
a) guruhni ommaviy qilish · b) **`togglePreHistoryHidden` — tarixni ochish** ·
c) antispamni yoqish · d) hech narsa

**4.** Username**siz** foydalanuvchini qanday eslatish mumkin?
a) `messageEntityMention` bilan · b) mumkin emas ·
c) **`inputMessageEntityMentionName` (`user_id`) bilan** · d) telefon raqami bilan

**5.** `channelParticipantsMentions` filtri kimlarni qaytaradi?
a) faqat guruh a’zolarini · b) faqat adminlarni ·
c) **a’zo boʻlmagan, lekin izoh yozgan kanal foydalanuvchilarini ham** ·
d) faqat oxirgi 10 kishini

**6.** Telegram antispami nima qiladi?
a) xabarni belgilaydi · b) **spam xabarlarni oʻchiradi** ·
c) foydalanuvchini bloklaydi · d) adminni ogohlantiradi

**7.** Bloklash nechta roʻyxatdan iborat?
a) bitta · b) **ikkita — asosiy va story roʻyxati (`my_stories_from`)** ·
c) uchta · d) har chat uchun alohida

**8.** Fakt-tekshiruv yorligʻini kim qoʻshadi?
a) Telegram moderatorlari · b) kanal egasi ·
c) **mustaqil fakt-tekshiruvchilar** · d) foydalanuvchilar ovozi bilan

**9.** Himoyalangan kontent haqidagi hujjat nimani **aytmaydi**?
a) nimani toʻsishini · b) qaysi bayroq ishlatilishini ·
c) **chetlab oʻtish yoki majburlash chegaralari haqida — ogohlantirish umuman yoʻq** ·
d) kim yoqa olishini

**10.** «Jamoalar» (Communities) qaysi qatlamda hujjatlangan?
a) faqat API maqolasida · b) **faqat FAQ da — API indeksida havola yoʻq** ·
c) ikkalasida · d) hech qayerda

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **c** | «simply the message thread of the **automatically forwarded** channel message in the linked discussion supergroup» | M38-004 |
| 2 | **b** | «by **removing the auto-forwarded channel post message** from the discussion group» | M38-006 |
| 3 | **b** | Oddiy guruh avval **supergruppaga** oʻtkaziladi, soʻng tarix ochiladi — ya’ni ulash **tarixni ochadi** | M38-005 |
| 4 | **c** | `messageEntityMention` ni **server** oʻzi yaratadi va u faqat `@username` uchun | M38-009 |
| 5 | **c** | Izoh boʻlimida yozgan odam guruh a’zosi boʻlmasligi mumkin — M38-004 ning natijasi | M38-011 |
| 6 | **b** | «automatically **deleting** spam messages»; xato oʻchirish **admin jurnalidan** qaytariladi | M38-017 |
| 7 | **b** | Asosiy roʻyxat yozish, status, rasm va storyni toʻsadi; story roʻyxati **faqat** storyni | M38-018 |
| 8 | **c** | «created, deleted and edited by **independent fact-checkers**»; matn `need_check` bilan keyin olinadi | M38-020 |
| 9 | **c** | `bypass`, `cannot prevent`, `determined`, `limitation` — **hech biri yoʻq**; jumla **mijozga** qoʻyilgan talab | M38-022 |
| 10 | **b** | M36 ning **teskarisi**: u yerda sxema bor, maqola yoʻq edi; bu yerda FAQ bor, API yoʻq | M38-014 |

**Eslatma:** 9 va 10-savollar bu modulning asosiy saboqini beradi —
**qaysi qatlamda yoʻqligini** aytmasdan «hujjatlanmagan» deyish
ma’lumot yoʻqotadi (VR-061, VR-062).
