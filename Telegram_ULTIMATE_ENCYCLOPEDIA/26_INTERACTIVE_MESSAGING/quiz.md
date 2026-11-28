# M26 — test (12 savol)

1. Reaksiyaning qanday **uch** turi bor?
2. Bitta xabarga reaksiya qoʻyishda qanday **uchta** chegara bir vaqtda ishlaydi?
3. Mijoz reaksiyalarni qancha vaqtda bir marta qayta soʻraydi?
4. Pullik reaksiya yuborilganda Stars **qayerga** tushadi va kanal nima qilishi kerak?
5. Pullik reaksiya yuborgan odam yetakchilar jadvalida **koʻrinmasligi** mumkinmi?
6. Admin bitta a’zoning reaksiyalari bilan nima qila oladi?
7. `show_previews=false` boʻlganda reaksiya push bildirishnomasi qanday keladi?
8. **Ochiq javobli** soʻrovnoma nima va variantni kim oʻchira oladi?
9. Obunachi-only soʻrovnomada ovoz berish uchun qanday **ikki** shart kerak?
10. Davlat boʻyicha cheklangan soʻrovnomada foydalanuvchi davlati **qayerdan** olinadi?
11. Cheklist yaratish kimga ochiq va bandni oʻchirganda bajarilgan holat nima boʻladi?
12. Dice natijasini kim hal qiladi?

---

## Javoblar kaliti

1. `reactionEmoji` (oddiy emoji) · `reactionCustomEmoji` (maxsus emoji, Premium) ·
   `reactionPaid` (**pullik**, Stars). [M26-001 · SRC-063]
2. (a) bitta foydalanuvchining bitta xabarga qoʻyadigan reaksiyalari
   (`reactions_user_max_default`, Premiumda koʻproq) · (b) xabardagi **turli**
   reaksiyalar soni (`reactions_uniq_max`) · (c) guruh/kanalning **oʻz** chegarasi
   (`reactions_limit`). [M26-002 · LIM-066, LIM-067]
3. **15–30 soniyada** bir marta, faqat **koʻrinib turgan** va **oʻzi yubormagan**
   xabarlar uchun, va faqat `message.reactions` oʻrnatilgan boʻlsa.
   [M26-004 · LIM-064]
4. Stars **kanalning balansiga** oʻtadi. Kanal adminlari buni avval **yoqishi** kerak
   (`paid_enabled`); foydalanuvchi `paid_reactions_available` flagidan biladi.
   [M26-005 · SRC-063]
5. **Ha.** `PaidReactionPrivacy` orqali koʻrinmaslikni tanlash mumkin — hatto
   **allaqachon yuborilgan** reaksiya uchun ham (`togglePaidReactionPrivacy`).
   Standart qiymat **serverda** saqlanadi. [M26-006 · SRC-063]
6. Ikki narsa: **bitta xabardagi** barcha reaksiyalarini oʻchirish
   (`deleteParticipantReaction`) yoki chatdagi **barcha xabarlardagi** reaksiyalarini
   bir amalda oʻchirish (`deleteParticipantReactions`). [M26-009 · SRC-063]
7. Push **`REACT_HIDDEN`** yoki **`REACT_STORY_HIDDEN`** turida keladi — qaysi story
   va qanday reaksiya ekani **koʻrsatilmaydi**. [M26-010 · SRC-063]
8. `poll.open_answers` qoʻyilgan soʻrovnoma: foydalanuvchilar **yangi variant**
   qoʻshishi mumkin. Oʻchirishni **variantni qoʻshgan** odam yoki **soʻrovnoma egasi**
   qiladi; egasi boʻlmagan odam esa faqat `poll_answer_delete_period` **soniya ichida**
   oʻchira oladi. [M26-015 · LIM-071]
9. (a) **hozir a’zo** boʻlish (`channel.left` oʻrnatilmagan) va
   (b) soʻrovnoma joylanishidan **kamida 24 soat (86400 s) oldin** qoʻshilgan boʻlish.
   Forward qilingan soʻrovnomada **asl** joylangan sana ishlatiladi.
   [M26-017 · LIM-063]
10. Foydalanuvchining **telefon raqamidan** — `phone_country_iso2` parametri, va uni
    **serverning oʻzi** raqamdan keltirib chiqaradi. Ya’ni bu **joylashuv** boʻyicha
    cheklov **emas**. [M26-018 · SRC-064]
11. Yaratish — **Premium** foydalanuvchilarga. Bandni oʻchirishda roʻyxatning
    oʻzgartirilgan nusxasi yuboriladi va **ID lar oʻzgarmasa**, qolgan bandlarning
    **bajarilgan holati saqlanadi**. [M26-021, M26-022 · SRC-066]
12. **Server.** Natija tasodifiy tarzda server tomonida hosil qilinadi va
    `messageMediaDice` bilan birga keladi; mijoz faqat mos animatsiyani koʻrsatadi.
    [M26-024 · SRC-067]
