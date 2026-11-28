# M17 — NOTIFICATIONS

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26 — ilovada koʻrildi (E1)**
**Manbalar:** E1 · SRC-037, SRC-038 · **Kartalar:** `features.md` (M17-001 … M17-016)

Bildirishnomalar **uch qavatdan** iborat: umumiy sozlamalar → chat toifalari → alohida chat
istisnolari. Ustiga Windows ning oʻz qoidalari qoʻshiladi. Shovqindan qutulishning yoʻli —
qaysi qavatda nimani oʻchirish kerakligini bilish. [E1]

---

## Boshlangʻich: shovqinni kamaytirish

1. **Oldindan koʻrishni sozlang.** `Settings › Notifications and Sounds` da namunaviy
   bildirishnoma ostidagi **Name** va **Text** belgilari xabar mazmuni ekranda koʻrinishini
   belgilaydi. Ochiq joyda ishlasangiz — **Text** ni oʻchiring. [E1]
2. **Toifalarni ajrating.** Private chats, Groups va Channels uchun alohida kalit bor —
   odatda guruh va kanallarni oʻchirib, shaxsiy chatlarni qoldirish yetarli. [E1]
3. **Reaksiyalarni oʻchiring.** Faol guruhlarda eng koʻp shovqin aynan reaksiyalardan
   keladi; ular alohida boshqariladi. [E1]
4. **Hodisalarni koʻrib chiqing.** «Contact joined Telegram» va «Pinned messages» — koʻpincha
   keraksiz. [E1]

## Oʻrta: hisoblagich va ekrandagi koʻrinish

1. **Badge counter** uchta sozlamadan iborat: ovozsiz chatlar umumiy hisobga kiradimi, papka
   hisoblagichlariga kiradimi va **xabarlar** sanaladimi yoki **chatlar**. Oxirgisi «nega
   belgida 127 turibdi?» degan savolga javob beradi. [E1]
2. **Joy va son:** bildirishnoma ekranning qaysi burchagida chiqishini tanlash mumkin, bir
   vaqtda **1 dan 5 tagacha** oynacha koʻrsatiladi. [E1·LIM-046]
3. **Istisnolar** — umumiy qoidadan farq qiladigan alohida chatlar; toifa ostida ularning
   soni koʻrsatiladi. [E1]

## Ilgʻor: Windows bilan integratsiya va texnik asos

1. **Windows bildirishnomalari.** `System integration` da ikkita kalit bor:
   **«Use Windows notifications»** (Telegram oʻz oynachalari oʻrniga tizimnikini ishlatadi) va
   **«Respect system Focus mode»** (Windows diqqat rejimiga boʻysunadi). [E1 · IMG-0002]
   Diqqat: tizim bildirishnomalariga oʻtilsa, joylashuv va son sozlamalari ta’sir qilmasligi
   mumkin (`NOT VERIFIED` — sinab koʻring).
2. **Maxsus tovushlar** serverga yuklanadi va qurilmalar orasida sinxronlanadi; **ovozli
   xabarni** ham tovush sifatida ishlatish mumkin. Tovush bitta chat yoki butun toifa uchun
   belgilanadi, platformalar uchun esa **alohida** maydonlar bor. [E2|SRC-037]
3. **Push qanday keladi.** Qurilma serverda roʻyxatdan oʻtadi (kamida 24 soatda bir marta
   yangilanadi); Apple/Google kanallaridan tashqari **«simple push»** varianti ham bor —
   u faqat «yangi narsa bor» signalini yuboradi, mazmunni emas. Maxfiylik uchun eng yaxshi
   model shu. [E2|SRC-038]
4. **Shifrlash.** Push payloadlari **MTProto v2** bilan shifrlanishi mumkin; web push uchun
   **P-256 ECDH** ishlatiladi — ya’ni toʻgʻri sozlangan mijozda Apple yoki Google xabar
   mazmunini koʻrmaydi. [E2|SRC-038]
5. **Xizmat bildirishnomalari** foydalanuvchiga koʻrinmaydi, lekin muhim: ular oʻqilgan
   holatini, oʻchirilgan xabarlarni, story hodisalarini va **seans bekor qilinganini**
   (`SESSION_REVOKE`) yetkazadi. [E2|SRC-038]

---

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** hamma bildirishnomani oʻchirib qoʻyish. Toʻgʻrisi — **toifa va istisno** bilan
  ishlash: guruhlar oʻchiq, muhim guruh istisno sifatida yoqiq (M17-003).
- **Xato:** «belgidagi son notoʻgʻri» deb oʻylash — bu `Count unread messages` sozlamasi
  (M17-007).
- **Xato:** ochiq ofisda **Text** yoqiq qolishi — xabar matni qulflanmagan ekranda chiqadi (M17-002).
- **Xato:** Windows Focus rejimi yoqiq boʻlsa-yu Telegram unga boʻysunmasa, aybni Windowsga
  qoʻyish — Telegramda buning **oʻz kaliti** bor (M17-008).
- **Maslahat:** noutbukda bildirishnoma sonini 5 dan 2–3 ga tushiring — ekran toʻlib
  ketmaydi (M17-009).
- **Maslahat:** muhim mijoz uchun alohida **tovush** yuklang: shunda ekranga qaramasdan
  kimdan kelganini bilasiz (M17-010).

## Bogʻliq modullar

- Sozlamalar umumiy koʻrinishi → **M16** · Desktop xususiyatlari → **M19**
- Papkalar va ovozsiz chatlar filtri → **M04** · Reaksiyalar → **M26**
- Qoʻngʻiroqlar → **M13** · Maxfiylik va seanslar → **M02** · Tahdid modeli → **M45**
- Push texnikasi va MTProto → **M41**, **M44** · Fayllar va tovush fayllari → **M09**
