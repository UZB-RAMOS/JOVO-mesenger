# M37 — Nazorat savollari (quiz)

10 savol · javob kaliti va qisqa izoh oxirida.

---

**1.** Telegram FAQ rasm tahrirchisining **asboblarini** sanaydimi?
a) ha, qirqish va chizishni sanaydi · b) **yoʻq — faqat «a state of the art photo editor» deydi** ·
c) faqat filtrlarni sanaydi · d) tahrirchi haqida umuman gapirmaydi

**2.** Rasmni **umuman siqmasdan** yuborish uchun FAQ qaysi yoʻlni koʻrsatadi?
a) tahrirchidagi «SD» tugmasi · b) **«As a file» — «the original photo with no compression at all»** ·
c) Premium obuna · d) sozlamalardagi «HD» bayrogʻi

**3.** API da ovozli xabar oddiy audiodan nima bilan farq qiladi?
a) alohida konstruktor bilan · b) MIME turi bilan ·
c) **`documentAttributeAudio` dagi `voice` bayrogʻi bilan** · d) fayl kengaytmasi bilan

**4.** `waveform` qanday saqlanadi?
a) JSON massiv · b) **bitpacked 5-bitli qiymatlar ketma-ketligi (0–31)** ·
c) 8-bitli baytlar · d) PNG rasm

**5.** Doira video API da qanday ifodalanadi?
a) alohida media turi · b) `documentAttributeRound` atributi ·
c) **`documentAttributeVideo` dagi `round_message` bayrogʻi** · d) faqat mijoz tomonida

**6.** `documentAttributeVideo.duration` ning turi joriy qatlamda (225) qanday?
a) `int`, hamisha shunday boʻlgan · b) **`double` — ilgari `int` edi** ·
c) `string` · d) `long`

**7.** `video_start_ts` nima uchun?
a) videoni shu joydan boshlab qirqish uchun · b) reklama uchun ·
c) **statik koʻrinish va eskiz sifatida ishlatiladigan kadrni koʻrsatish uchun** · d) oqimni boshlash nuqtasi

**8.** Telegram GIF larni qanday saqlaydi?
a) GIF fayl sifatida · b) WebP sifatida ·
c) **ovozsiz MPEG4 (h264) video sifatida** · d) APNG sifatida

**9.** Saqlangan GIF lar limiti nechta?
a) 200 · b) 500 (Premium 1000) ·
c) **soni hujjatda berilmagan — faqat `appConfig` kalitlari koʻrsatilgan** · d) cheksiz

**10.** `invert_media` bayrogʻining **rasmiy tavsifi** nima deydi?
a) izohni media ustiga koʻtaradi · b) mediani teskari aylantiradi ·
c) **havola koʻrinishi (webpage preview) xabarning ustida koʻrsatiladi** ·
d) spoilerni yoqadi

---

## Javob kaliti

| № | Javob | Izoh | Karta |
|---|---|---|---|
| 1 | **b** | FAQ tahrirchini **maqtaydi**, lekin asboblarini sanamaydi; `crop`, `draw`, `rotate`, `filter` atamalari oʻqilgan qismda **topilmadi** | M37-001 |
| 2 | **b** | «SD» tugmasi — tahrirchi ichidagi sifat boshqaruvi; **siqmaslik** esa «As a file» yoʻli | M37-002 |
| 3 | **c** | Ovozli xabar — **oddiy audio hujjat + bitta bit** (`voice`, `flags.10`) | M37-004 |
| 4 | **b** | «consists in a series of **bitpacked 5-bit values**»; **nechta** qiymat saqlanishi **berilmagan** | M37-004, LIM-199 |
| 5 | **c** | Doira — **bayroq**, xabar turi emas; fayl toʻrtburchak boʻlib qolaveradi | M37-006 |
| 6 | **b** | Layer 23 va 66 da `int`, joriy 225 da **`double`** — kasr soniya | M37-007 |
| 7 | **c** | «the frame of the video that should be used as **static preview and thumbnail**» — ya’ni **muqova** | M37-009 |
| 8 | **c** | «GIFs are actually **MPEG4 (h264) videos without sound**»; yuklangan fayl serverda oʻgiriladi | M37-011 |
| 9 | **c** | `saved_gifs_limit_default` / `saved_gifs_limit_premium` — **raqamsiz**; limitdan oshsa server **eng eskisini oʻchiradi** | M37-012, LIM-203 |
| 10 | **c** | Tavsif **faqat webpage preview** haqida; «caption» soʻzi **yoʻq** → «izoh media ustida» **hujjatlanmagan** | M37-018 |

**Eslatma:** 1, 9 va 10-savollar bu modulning asosiy saboqini koʻrsatadi —
**hujjatda yozilmagan narsa** ham natija, lekin u faqat **uch qatlam**
(FAQ · API maqolasi · konstruktor) tekshirilgandan keyin shunday deb
yoziladi (VR-061). 10-savol esa eng nozigi: bayroq **bor**, tavsifi esa
**boshqa narsa** haqida.
