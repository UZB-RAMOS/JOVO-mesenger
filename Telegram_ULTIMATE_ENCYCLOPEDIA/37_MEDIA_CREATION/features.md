# M37 — MEDIA CREATION & EDITING · funksiya kartalari

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home
10.0.26300) · hujjatlar oʻqilgan sana: **2026-11-28**
**Dalil:** E2 (rasmiy FAQ, API maqolalari va konstruktor sahifalari) · **E1 yoʻq** (sababi §M37-P)
**Yangi manbalar:** SRC-113 … SRC-119 · **Qayta ishlatilgan:** SRC-004, SRC-027, SRC-056
**Limitlar:** LIM-199 … LIM-205 · **Platforma matritsasi:** §M37-P (quyida)

> **Bu modulda hech narsa yuborilmadi.** Rasm, video, ovozli xabar va doira
> video **boshqalar koʻradigan** amal (T2), «View Once» va oʻz-oʻzini
> oʻchiradigan media esa **qaytarilmas** (T3). Hammasi **hujjat** asosida
> yozildi.
>
> ## Doira: M37 va qoʻshni modullar
>
> | Mavzu | Uy moduli |
> |---|---|
> | Media sifati, siqish, asl sifatda yuborish, xotira | **M09** |
> | Story tahrirchisi (matn, stiker, chizma) | **M12** |
> | Stiker yaratish, custom emoji | **M14** |
> | Ovozni matnga oʻgirish (transkripsiya) | **M22** |
> | Fayl yuklash mexanikasi (part, hash, file reference) | **M21/M09** |
> | Drag and drop, Desktop xususiyatlari | **M19** |
> | Albom (media group), izoh matnining formati | **M03** |
> | Pullik media (paid media) | **M27** |
> | **Rasm tahrirchisi, video tahrirchisi (qirqish, muqova, ovozsiz)** | **M37** |
> | **Ovozli xabar va doira video (yozish tomoni)** | **M37** |
> | **GIF (texnik tomoni va saqlangan GIF lar)** | **M37** |
> | **Spoiler media va oʻz-oʻzini oʻchiradigan media** | **M37** |
> | **Izohning joylashuvi (media ustida/ostida)** | **M37** |
>
> ## Metodologiya: bu modulda ham **uch qatlam** oʻqildi (VR-061)
>
> | Qatlam | Manba | Nimani berdi |
> |---|---|---|
> | **Foydalanuvchi** | `telegram.org/faq` (SRC-004) | tahrirchi **borligi**, «SD» tugmasi, doira video, «View Once», GIF soni |
> | **API maqolasi** | `api/files` (SRC-113), `api/gifs` (SRC-114) | `spoiler`, `ttl_seconds`, GIF = MPEG4, saqlangan GIF metodlari |
> | **Konstruktor** | `documentAttributeVideo` (SRC-115), `documentAttributeAudio` (SRC-116), `messages.sendMedia` (SRC-117), `message` (SRC-118) | **maydonlar**, `round_message`, `waveform`, `invert_media` |
>
> Agar faqat FAQ oʻqilganda edi, **waveform ning 5-bitligi** va
> **`video_start_ts`** koʻrinmasdi. Agar faqat API oʻqilganda edi,
> **«SD» tugmasi**, **«View Once»** va **GIF soni** yoʻqolardi.
> Eng muhimi: **izohning media ustida turishi** uchun uchala qatlamda ham
> **tavsif yoʻq** (M37-018) — bu modulning asosiy topilmasi.

---

## A. Rasm tahrirchisi

### M37-001 · Rasm tahrirchisi **bor**, lekin asboblari hujjatlanmagan
FAQ Telegramni tavsiflaganda tahrirchini **oʻz imkoniyati** sifatida sanaydi:
«a state of the art **photo editor**». [E2|SRC-004]

Tahrirchi **qayerda** ochilishi, **qanday asboblari** borligi (qirqish,
burish, chizish, matn, stiker, filtr) FAQ da **tushuntirilmagan**.

**Qidirilgan atamalar (VR-059):** `crop` · `draw` · `rotate` · `filter` ·
`brush` · `text` — sahifaning **oʻqilgan 60 %** qismida **topilmadi**.
Yagona yaqin soʻz — `drawings`, u ham **story** konteksida: «Add text,
stickers, **drawings**, music from your chats» (story yaratish savoli). [E2|SRC-004]

> **Xulosa:** «Telegram rasm tahrirchisida qirqish va chizish bor» degan
> da’vo **ushbu qatlamlardan tasdiqlanmaydi**. Funksiya ilovada boʻlishi
> mumkin, lekin **hujjat uni tavsiflamaydi** → `NOT VERIFIED` (M37-022, 1-band).
> Ilovadagi E1 kuzatuv bu bandni yopishi mumkin (3-mashq). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M12 (story tahrirchisi), M09 (sifat)

---

### M37-002 · «SD» tugmasi — tahrirchining **hujjatlangan yagona** boshqaruvi
Toʻliq sifat haqidagi savol tahrirchining **aniq** bir tugmasini nomlaydi:
«Tap the **’SD’ button** in the photo editor». [E2|SRC-004]

«Fayl sifatida» yuborish esa butunlay boshqa yoʻl: «the **original photo
with no compression at all**». [E2|SRC-004]

| Yoʻl | Natija |
|---|---|
| Oddiy yuborish | siqilgan (standart) |
| Tahrirchidagi **«SD»** tugmasi | sifat rejimini oʻzgartiradi |
| **«As a file»** | **umuman siqilmaydi** |

> **Egalik:** media sifati va siqish — **M09** mavzusi. Bu yerda faqat
> **tahrirchi ichidagi** boshqaruv qayd etiladi.

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M09

---

## B. Ovozli xabar

### M37-003 · Yozish: FAQ **aniq** harakatni koʻrsatadi
«**Tap and hold** the microphone icon to record a voice message.» [E2|SRC-004]

Shu savolning oʻzida qirqish ham eslatiladi (M37-008) va «view-once»
rejimi ham (M37-016).

**Maksimal uzunlik, format va tezlik** FAQ da **berilmagan**.
**Qidirilgan atamalar:** `maximum` · `limit` · `minute` · `length` —
ovozli xabar savolida **topilmadi**. [E2|SRC-004]

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M37-004, M22 (transkripsiya)

---

### M37-004 · `documentAttributeAudio` — ovozli xabar **flag bilan** ajratiladi
Joriy ta’rif (layer 225): [E2|SRC-116]

`documentAttributeAudio#9852f9c6 flags:# voice:flags.10?true duration:int title:flags.0?string performer:flags.1?string waveform:flags.2?bytes`

| Maydon | Turi | Hujjat nima deydi |
|---|---|---|
| `voice` | `flags.10?true` | «Whether this is a **voice message**» |
| `duration` | `int` | «Duration in seconds» |
| `title` | `flags.0?string` | «Name of song» |
| `performer` | `flags.1?string` | «Performer» |
| `waveform` | `flags.2?bytes` | «Waveform: consists in a series of **bitpacked 5-bit values**» [LIM-199] |

**Ikki xulosa:**
1. **Ovozli xabar alohida tur emas** — u **oddiy audio hujjat** + `voice`
   flagi. Shuning uchun «ovozli xabar» interfeys tushunchasi, API da esa
   **bitta bit**.
2. **Waveform — 5 bitli qiymatlar ketma-ketligi**, ya’ni har ustun
   **0–31** oraligʻida. **Nechta** qiymat saqlanishi va **qanday
   chastotada** olinishi **berilmagan**. [NOT VERIFIED·E5]

> **Versiya farqi:** `duration` audio uchun **barcha** qatlamlarda `int`
> (layer 23, 45, 46, 225) — videodan farqli (M37-007). [E2|SRC-116]

**Limitlar:** LIM-199 · **Rasmiy manbalar:** SRC-116

---

### M37-005 · «Oʻqilmagan media» — ovozli va doira xabar uchun alohida bayroq
`message` konstruktorida: `media_unread:flags.5?true` — «Whether there are
**unread media attachments** in this message». [E2|SRC-118]

> Ya’ni «tinglanmagan ovozli xabar» va «koʻrilmagan doira video» holati
> **xabar darajasidagi** alohida bayroq bilan yuritiladi — oddiy
> «oʻqildi» kursoridan **boshqa** mexanizm (→M03, M17).

**Rasmiy manbalar:** SRC-118 · **Bogʻliq:** M03, M17

---

## C. Doira video xabar

### M37-006 · Doira video — FAQ va API bir xil narsani **boshqacha** ataydi
FAQ: «record a **round video message**». [E2|SRC-004]
API: `round_message` — «Whether this is a **round video**». [E2|SRC-115]

> **Muhimi:** doira — **xabarning turi emas**, balki videoning **bayrogʻi**.
> Fayl oʻzi toʻrtburchak boʻlib qoladi; **doira — koʻrsatish usuli**.
> Hujjat qirqish yoki maskani eslatmaydi.

**Qidirilgan atamalar:** `circle` · `mask` · `square` — `documentAttributeVideo`
sahifasida **topilmadi**. [E2|SRC-115]

**Maksimal uzunlik (Telegramda 60 soniya deyiladi)** — **hujjatlanmagan**:
sahifada `duration` uchun **hech qanday chegara** yoʻq. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-115, SRC-004 · **Bogʻliq:** M13 (video qoʻngʻiroq)

---

### M37-007 · `documentAttributeVideo` — toʻliq maydonlar roʻyxati
Joriy ta’rif (layer 225): [E2|SRC-115]

`documentAttributeVideo#43c57c48 flags:# round_message:flags.0?true supports_streaming:flags.1?true nosound:flags.3?true duration:double w:int h:int preload_prefix_size:flags.2?int video_start_ts:flags.4?double video_codec:flags.5?string`

| Maydon | Turi | Hujjat nima deydi |
|---|---|---|
| `round_message` | `flags.0?true` | «Whether this is a round video» |
| `supports_streaming` | `flags.1?true` | «Whether the video supports **streaming**» |
| `nosound` | `flags.3?true` | «…a video file with **no audio tracks**» |
| `duration` | **`double`** | «Duration in seconds» |
| `w` / `h` | `int` | «Video width» / «Video height» |
| `preload_prefix_size` | `flags.2?int` | «Number of **bytes to preload** when preloading videos (particularly video stories).» |
| `video_start_ts` | `flags.4?double` | «…the **frame of the video** that should be used as static preview and thumbnail.» |
| `video_codec` | `flags.5?string` | «Codec used for the video, i.e. **"h264", "h265", or "av1"**» [LIM-205] |

> **Versiya farqi — eslab qolishga arziydi:** `duration` **ilgari `int`**
> edi (layer 23 va 66), joriy qatlamda esa **`double`**. Ya’ni video
> uzunligi endi **kasr soniya** bilan beriladi. [E2|SRC-115]

**Limitlar:** LIM-205 · **Rasmiy manbalar:** SRC-115 · **Bogʻliq:** M12 (video story), M09

---

## D. Video tahrirlash

### M37-008 · Qirqish — FAQ **tasvirlaydi**, API **maydon bermaydi**
FAQ ovozli va video xabar savolida yuborishdan **oldin** qirqishni
tavsiflaydi: «**cut off the start or the end**». [E2|SRC-004]

**«trim» soʻzining oʻzi** sahifaning koʻrinadigan matnida **yoʻq**
(u faqat havolaning ichida uchraydi — havola matni dalil emas). [E2|SRC-004]

**API tomonida esa qirqish uchun maydon yoʻq:** `documentAttributeVideo`
da `start`/`end`/`trim` **yoʻq** (qidirildi), `video_start_ts` esa
**faqat muqova kadri** uchun. [E2|SRC-115]

> **Xulosa:** qirqish — **mijoz** amali: mijoz faylni **qayta kodlaydi**
> va serverga **allaqachon qirqilgan** fayl boradi. **Lekin buni hujjat
> aytmaydi** — bu xulosa maydon **yoʻqligidan** chiqarilgan taxmin, shuning
> uchun `NOT VERIFIED` (M37-022, 4-band). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-004, SRC-115

---

### M37-009 · Muqova (cover) — **ikki** mexanizm, bitta cheklov
Yuklashda: `inputMediaUploadedDocument` da **`video_cover`** va
**`video_timestamp`** maydonlari bor. [E2|SRC-113]
Atributda: **`video_start_ts`** — «the frame of the video that should be
used as **static preview and thumbnail**». [E2|SRC-115]

Hujjat muqova haqida **bitta aniq cheklov** beradi:

> «Custom video covers aren’t supported in **self-destructing messages**,
> and aren’t yet supported in **secret chats**.» [E2|SRC-113]

> Ya’ni muqova **oʻz-oʻzini oʻchiradigan media bilan ishlamaydi** —
> M37-016/017 bilan **toʻgʻridan-toʻgʻri** bogʻliq cheklov.

**Eskiz (thumbnail) saqlanishi:** `document` da `thumbs:Vector<PhotoSize>`
va **`video_thumbs:Vector<VideoSize>`**; `photo` da `sizes` va
`video_sizes`. [E2|SRC-113]

**Rasmiy manbalar:** SRC-113, SRC-115 · **Bogʻliq:** M09

---

### M37-010 · Ovozsiz video — **ikki joyda**, ikki xil nom
| Qayerda | Nomi | Hujjat nima deydi |
|---|---|---|
| Atribut | `nosound` (`flags.3`) | «a video file with no audio tracks» [E2|SRC-115] |
| Yuklash | `nosound_video` | `inputMediaUploadedDocument` bayrogʻi [E2|SRC-113] |

**Ikkisining farqi hech qayerda tushuntirilmagan.** `nosound_video` uchun
sahifada **tavsif yoʻq** — faqat sxema qatorida koʻrinadi.
[NOT VERIFIED·E5] (M37-022, 5-band)

> Shuning uchun «videoni ovozsiz qilish» **tugmasi** haqida bu loyihada
> da’vo qilinmaydi: hujjat **bayroqni** koʻrsatadi, **interfeysni** emas.

**Rasmiy manbalar:** SRC-115, SRC-113

---

## E. GIF

### M37-011 · GIF — aslida **GIF emas**
Sahifaning markaziy jumlasi: «GIFs are actually **MPEG4 (h264) videos
without sound**». [E2|SRC-114]

- Yuklangan GIF fayllarni **server oʻzi** MPEG4 ga **oʻgiradi**. [E2|SRC-114]
- Yuklashda koʻrsatiladigan atribut — **`documentAttributeAnimated#11b58939`**
  (boshqa GIF ga xos atribut sanalmagan). [E2|SRC-114]
- **MIME qiymati** (masalan `video/mp4`) sahifada **berilmagan** —
  faqat `mime_type:string` maydoni koʻrinadi. [NOT VERIFIED·E5]

> Shuning uchun «Telegram GIF ni GIF sifatida saqlaydi» degan tasavvur
> **notoʻgʻri**: saqlanadigan narsa — **ovozsiz MPEG4**. Bu M37-019
> (pleyer) uchun ham muhim: GIF **video elementi** bilan ijro etiladi.

**Rasmiy manbalar:** SRC-114

---

### M37-012 · Saqlangan GIF lar — metodlar va **sonsiz** limit
| Nima | Metod / konstruktor |
|---|---|
| Qoʻshish yoki olib tashlash | `messages.saveGif#327a30cb id:InputDocument unsave:Bool` |
| Roʻyxatni olish | `messages.getSavedGifs#5cf09635 hash:long` |
| Javob | `messages.savedGifs#84a02a0d` / `messages.savedGifsNotModified#e8025ca2` |
| Boshqa sessiyaga xabar | `updateSavedGifs#9375341e` |

[E2|SRC-114]

**Qoidalar:** [E2|SRC-114]
- GIF **yuklash** uni saqlanganlar roʻyxatiga **avtomatik qoʻshadi**;
- roʻyxat oʻzgarsa, boshqa sessiyalar `updateSavedGifs` oladi va keshni
  yangilashi kerak;
- limitdan oshsa, **server eng eskisini oʻchiradi**, mijoz esa toast
  koʻrsatishi kerak; non-Premium limitidan oshganda **Premium oynasi**
  ochilishi kutiladi.

**Limit:** `appConfig.saved_gifs_limit_default` va
`saved_gifs_limit_premium` — **son berilmagan** [LIM-203]. [E2|SRC-114]

**Qayta yuklamaslik:** `messages.getDocumentByHash` orqali serverdagi
nusxani topish mumkin. [E2|SRC-114]

**Limitlar:** LIM-203 · **Rasmiy manbalar:** SRC-114 · **Bogʻliq:** M10, M15

---

### M37-013 · GIF qidiruvi — **inline soʻrov**, lekin inline interfeys emas
Qidiruv `config.gif_search_username` da nomlangan **botga inline soʻrov**
yuborish orqali bajariladi (`peer=inputPeerEmpty`). [E2|SRC-114]

Sahifa interfeys haqida **alohida** ogohlantiradi:

> «the usual inline query UI should **not** be used for the GIF search UI» [E2|SRC-114]

Interfeys **stiker qidiruviga oʻxshash** boʻlishi, saqlangan GIF lardan
boshlanishi va **emoji toifalari** bilan ishlashi kerak. [E2|SRC-114]

**FAQ tomoni:** «The GIF tab lets you search over **350 million GIFs**»
[LIM-204]. [E2|SRC-004]

**Manfiy natija:** `messages.getInlineBotResults` bu sahifada
**eslatilmagan** — faqat «inline query» iborasi ishlatilgan. [E2|SRC-114]

**Limitlar:** LIM-204 · **Rasmiy manbalar:** SRC-114, SRC-004 · **Bogʻliq:** M07, M26

---

### M37-014 · GIF ga izoh — FAQ da bor, API sahifasida yoʻq
FAQ: «**Hold a GIF** to add a caption or edit it.» [E2|SRC-004]

`api/gifs` esa izohni **umuman** muhokama qilmaydi; sahifada faqat umumiy
`caption_length_max` konfiguratsiya kaliti uchraydi, **soni berilmagan**. [E2|SRC-114]

**Rasmiy manbalar:** SRC-004, SRC-114 · **Bogʻliq:** M03 (izoh matni), M37-018

---

## F. Spoiler media

### M37-015 · Spoiler — **media uchun** bayroq, FAQ esa faqat **matn** haqida gapiradi
Yuklash konstruktorlarida: [E2|SRC-113]

| Konstruktor | Bayroq |
|---|---|
| `inputMediaUploadedPhoto#7d8375da` | `spoiler:flags.2?true` |
| `inputMediaUploadedDocument#037c9330` | `spoiler:flags.5?true` |

**FAQ da esa** «spoiler» soʻzi **matn formatlash** savolida uchraydi:
«hidden under a **spoiler**, monospace, a link or a quote». [E2|SRC-004]

> **Ya’ni:** media spoileri **API da bor**, **foydalanuvchi hujjatida esa
> tasvirlanmagan**. Qanday koʻrsatilishi (xiralashtirish, animatsiya),
> qaysi media turlariga qoʻllanishi va qabul qiluvchi uni **qanday
> ochishi** — hech qayerda yozilmagan. [NOT VERIFIED·E5] (M37-022, 6-band)

**Rasmiy manbalar:** SRC-113, SRC-004 · **Bogʻliq:** M03 (matn spoileri)

---

## G. Oʻz-oʻzini oʻchiradigan media

### M37-016 · «View Once» va oʻz-oʻzini oʻchirish — FAQ tomoni
| Nima | FAQ soʻzlari |
|---|---|
| Bir marta koʻrish | «tap the **timer icon** and choose **’View Once’**» [E2|SRC-004] |
| Ovozli/video xabar | «Voice and video messages can also be sent in **view-once mode**» [E2|SRC-004] |
| Oʻz-oʻzini oʻchirish taymeri | «you can also set a **self-destruct timer**» [E2|SRC-004] |
| Maxfiy chatlar | «Secret Chats with **self-destructing** messages, photos, and videos» [E2|SRC-004] |

> Ya’ni FAQ **uchta** boshqa-boshqa mexanizmni eslatadi: **View Once**,
> **self-destruct taymeri** va **Maxfiy chat**. Ularning farqi
> tushuntirilmagan — avtomatik oʻchirish (auto-delete) **M03** da,
> Maxfiy chat **M02** da.

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M02, M03

---

### M37-017 · `ttl_seconds` — API tomoni va **hujjatlanmagan chegaralar**
Ikkala yuklash konstruktorida ham bor: [E2|SRC-113]

- `inputMediaUploadedPhoto#7d8375da … ttl_seconds:flags.1?int`
- `inputMediaUploadedDocument#037c9330 … ttl_seconds:flags.1?int`

**Xato kodi:** `TTL_MEDIA_INVALID` (400) — «Invalid media **Time To Live**
was provided.» [E2|SRC-117]

**Nima berilmagan:**
- ruxsat etilgan **qiymatlar** (5/10/60 kabi) — **yoʻq**;
- **maksimal** qiymat — **yoʻq**;
- taymer **qachon boshlanishi** (yuborilganda? ochilganda?) — **yoʻq**;
- «View Once» ning `ttl_seconds` dagi ifodasi — **yoʻq**.
[NOT VERIFIED·E5] (M37-022, 7-band)

**Bitta hujjatlangan oʻzaro ta’sir:** oʻz-oʻzini oʻchiradigan xabarlarda
**maxsus video muqovasi ishlamaydi** (M37-009). [E2|SRC-113]

**Xabar darajasida:** `message.ttl_period` (`flags.25?int`) — `date`
va `ttl_period` yigʻindisiga yetganda xabar serverda oʻchiriladi va mijoz
uni **mahalliy** ham oʻchirishi kerak. Bu **butun xabar** uchun, media
uchun emas (→M03). [E2|SRC-118]

**Rasmiy manbalar:** SRC-113, SRC-117, SRC-118 · **Bogʻliq:** M03, M02

---

## H. Izoh va uning joylashuvi

### M37-018 · «Izoh media ustida» — **eng muhim manfiy topilma**
`messages.sendMedia` da izoh **alohida maydon emas**: [E2|SRC-117]

| Maydon | Hujjat nima deydi |
|---|---|
| `media` | «Attached media» |
| **`message`** | «**Caption**» |
| `entities` | «Message entities for styled text» |

Ya’ni **xabar matni = media izohi**.

Endi joylashuv. Sxemada `invert_media` bayrogʻi bor — `messages.sendMedia`
da `flags.16?true`, `message` konstruktorida `flags.27?true`. **Ikkala
sahifada ham tavsif bir xil:** [E2|SRC-117] [E2|SRC-118]

> «If set, any eventual **webpage preview** will be shown **on top of the
> message** instead of at the bottom.»

> **Diqqat:** rasmiy tavsif **faqat havola koʻrinishi (webpage preview)**
> haqida gapiradi. Unda **«caption»**, **«media»** yoki **«above the
> media»** soʻzlari **yoʻq**.
>
> **Shuning uchun:** «`invert_media` izohni media ustiga koʻtaradi» degan
> keng tarqalgan tushuntirish **oʻqilgan qatlamlarda tasdiqlanmagan**.
> Bayroq **bor**, uning **media izohiga** ta’siri esa
> **hujjatlanmagan** → `NOT VERIFIED` (M37-022, 8-band). [NOT VERIFIED·E5]

**Qidirilgan atamalar (VR-059):** `caption above` · `above the media` ·
`invert` · `caption position` — `messages.sendMedia` va `message`
sahifalarida **faqat yuqoridagi bitta jumla** topildi. [E2|SRC-117, SRC-118]

**Yonma-yon turgan xato kodi:** `MEDIA_CAPTION_TOO_LONG` (400) — izohning
chegarasi **bor**, soni esa bu sahifada **berilmagan** (→M25). [E2|SRC-117]

**Rasmiy manbalar:** SRC-117, SRC-118 · **Bogʻliq:** M03, M25

---

## I. Media pleyeri

### M37-019 · Tezlik va «alohida oyna» — **hujjatlarda yoʻq**
**Qidirilgan atamalar (VR-059):** `playback speed` · `speed` ·
`picture-in-picture` — FAQ ning **oʻqilgan 60 %** qismida
**topilmadi** (`speed` faqat «focus on speed and security» iborasida
uchraydi, pleyerga aloqasi yoʻq). [E2|SRC-004]

API tomonida pleyer **umuman** mavzu emas — u **mijoz** interfeysi.
Pleyerga tegishli **yagona** hujjatlangan maydonlar: [E2|SRC-115]
- `supports_streaming` — video **oqim** bilan koʻrilishi mumkinligi;
- `preload_prefix_size` — **oldindan yuklanadigan baytlar** soni
  («particularly video stories»).

> **Xulosa:** ijro tezligi va «picture-in-picture» — **ilova xususiyati**,
> va bu qatlamlarda **hujjatlanmagan**. Ularni **E1 kuzatuv** bilan
> yopish kerak (2-mashq). [NOT VERIFIED·E5] (M37-022, 9-band)

**Rasmiy manbalar:** SRC-115, SRC-004 · **Bogʻliq:** M12, M19

---

## J. Drag and drop

### M37-020 · Faylni tortib tashlash →**M19**
«Drag and Drop» — **M19 (Telegram Desktop)** modulining seedi; shuning
uchun bu yerda **faqat stub** beriladi: Desktop da fayl biriktirishning
bir yoʻli sifatida **M19** da yoziladi.

Bu modulda oʻqilgan qatlamlarda (`api/files`, `api/gifs`, FAQ ning
oʻqilgan qismi) drag and drop **eslatilmagan**. [E2|SRC-113, SRC-114]

**Bogʻliq:** M19

---

## K. Stublar — boshqa modullarga

### M37-021 · Qisqa havolalar (takrorlanmaydi)
| Mavzu | Uy moduli | Bu yerda nima qayd etildi |
|---|---|---|
| Story tahrirchisi (matn, stiker, chizma, musiqa) | **M12** | FAQ: «Add text, stickers, drawings, music from your chats» [E2|SRC-004] |
| Stiker yaratish | **M14** | `api/stickers` allaqachon registrda (SRC-027) |
| Ovozni matnga oʻgirish | **M22** | `api/transcribe` (SRC-056) |
| Media sifati, siqish, asl sifat, xotira | **M09** | M37-002 dagi «SD» va «As a file» |
| Albom (media group) — bitta xabarda bir nechta media | **M03** | `grouped_id` «indicate an **album** or media group» [E2|SRC-118]; **maksimum 10** [LIM-200] [E2|SRC-113] |
| Pullik media | **M27** | `api/paid-media` (SRC-073) |
| Fayl yuklash mexanikasi (part, hash, file reference) | **M21/M09** | LIM-201, LIM-202 |
| Himoyalangan kontent (saqlashni taqiqlash) | **M38/M45** | `api/content-protection` indeksda koʻrindi [E2|SRC-119] |

---

## L. Qarzlar daftari

### M37-022 · `NOT VERIFIED` roʻyxati (9 band)
| № | Nima aniqlanmadi | Qidirilgan atamalar | Qaysi dalil yopadi |
|---|---|---|---|
| 1 | Rasm tahrirchisining **asboblari** | crop · draw · rotate · filter · brush · text | ilovadagi **E1** kuzatuv |
| 2 | Waveform dagi **qiymatlar soni** va chastotasi | waveform · samples · peaks | API maqolasi yoki manba kodi (E3) |
| 3 | Doira videoning **maksimal uzunligi** | duration · maximum · limit · 60 | FAQ/API yangilanishi yoki E1 |
| 4 | Qirqish **qayerda** bajariladi (mijoz qayta kodlaydimi) | trim · cut · start · end | API maqolasi yoki E3 |
| 5 | `nosound` va **`nosound_video`** farqi | nosound · audio track · mute | `api/files` ning oʻqilmagan qismi |
| 6 | Media **spoileri** interfeysi va qamrovi | spoiler · hidden · blur | FAQ yangilanishi yoki E1 |
| 7 | `ttl_seconds` ning **ruxsat etilgan qiymatlari** va boshlanish nuqtasi | ttl · seconds · view once · timer | API maqolasi (hozircha yoʻq) |
| 8 | **`invert_media` izohga ta’sir qiladimi** | caption above · above the media · invert | API tavsifining yangilanishi yoki E1 |
| 9 | Pleyer **tezligi** va **picture-in-picture** | playback speed · speed · picture-in-picture | ilovadagi **E1** kuzatuv |

> Toʻliq kontekst va oʻqilmagan sahifa qismlari `references.md` da.

---

## M. Uch qatlamning qisqa hisoboti

### M37-023 · Qaysi savolga qaysi qatlam javob berdi
| Savol | FAQ | API maqolasi | Konstruktor |
|---|---|---|---|
| Rasm tahrirchisi bormi? | **ha** | — | — |
| Sifatni qanday tanlash? | **«SD» / «As a file»** | — | — |
| Ovozli xabar qanday yoziladi? | **tap and hold** | — | — |
| Ovozli xabar qanday **saqlanadi**? | — | — | **`voice` + `waveform`** |
| Doira video qanday belgilanadi? | nomi | — | **`round_message`** |
| Muqova kadri qayerdan? | — | **`video_cover`** | **`video_start_ts`** |
| GIF nima? | «GIF tab» | **ovozsiz MPEG4** | `documentAttributeAnimated` |
| Spoiler media bormi? | **yoʻq** (faqat matn) | **ha, bayroq** | — |
| «View Once» qayerda? | **ha** | `ttl_seconds` | — |
| Izoh media **ustida** turadimi? | **yoʻq** | **yoʻq** | **yoʻq** (faqat preview haqida) |
| Ijro tezligi va PiP? | **yoʻq** | **yoʻq** | **yoʻq** |

> **Saboq:** bu modulda uch qatlam **bir-birini toʻldirdi**, lekin
> **uchtasi ham** javob bermagan **ikkita** savol qoldi (izoh joylashuvi
> va pleyer imkoniyatlari). «Hujjatlanmagan» xulosasi aynan shunday —
> **uch qatlamni** tekshirgandan keyin — chiqariladi (VR-061).

---

## M37-P · Platforma matritsasi (Appendix A.1 talabi)

**Qoida (§5.2):** har funksiya uchun **Windows · macOS/Linux · Android · iOS ·
Web (A/K)** katakchasi boʻladi; katakcha formati `LABEL·E#` (E2–E4 uchun
`|SRC-###`). **Bir platformaning holati boshqasiga koʻchirilmaydi.**

> **Bu modulda platforma holati nega `NOT VERIFIED`?** Uch sababdan:
> 1. **FAQ platforma nomlarini aytmaydi** — «a state of the art photo
>    editor», «tap and hold the microphone icon» kabi jumlalarda Windows,
>    Android yoki iOS **eslatilmagan** (SRC-004, 99,95 % verbatim oʻqildi).
> 2. **API hujjatlari mijozga bogʻliq emas** — ular **serverda** nima
>    qabul qilinishini yozadi, qaysi ilovada **tugma borligini** emas.
> 3. **E1 kuzatuv olinmadi** — ilovada tekshirish uchun computer-use
>    ruxsati yoʻq (**O-09**), media yuborish esa **T2/T3**.
>
> Shuning uchun quyidagi jadval **halol** boʻlib qoladi: hujjat qatlami
> tasdiqlangan, mijoz qatlami esa **tasdiqlanmagan**. Parite **taxmin
> qilinmadi** (H4).

| # | Funksiya | Hujjat qatlami (nima tasdiqlangan) | Windows | macOS/Linux | Android | iOS | Web (A/K) |
|---|---|---|---|---|---|---|---|
| 1 | Rasm tahrirchisi (M37-001) | AVAILABLE·E2\|SRC-004 (mavjudligi) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 2 | «SD» tugmasi va sifat (M37-002) | AVAILABLE·E2\|SRC-004 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 3 | Ovozli xabar yozish (M37-003) | AVAILABLE·E2\|SRC-004 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 4 | `voice` + `waveform` (M37-004) | AVAILABLE·E2\|SRC-116 (**API**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 5 | `media_unread` (M37-005) | AVAILABLE·E2\|SRC-118 (**API**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 6 | Doira video xabar (M37-006) | AVAILABLE·E2\|SRC-004 + SRC-115 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 7 | Video atributi maydonlari (M37-007) | AVAILABLE·E2\|SRC-115 (**API**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 8 | Qirqish (M37-008) | AVAILABLE·E2\|SRC-004 (**interfeys**; API maydoni **yoʻq**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 9 | Muqova (`video_cover`, `video_start_ts`) (M37-009) | AVAILABLE·E2\|SRC-113 + SRC-115 (**API**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 10 | `nosound` / `nosound_video` (M37-010) | LIMITED·E2\|SRC-115 (**tavsif yarim**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 11 | GIF = ovozsiz MPEG4 (M37-011) | AVAILABLE·E2\|SRC-114 (**server**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 12 | Saqlangan GIF lar (M37-012) | AVAILABLE·E2\|SRC-114 (**API**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 13 | GIF qidiruvi (M37-013) | AVAILABLE·E2\|SRC-114 + SRC-004 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 14 | GIF izohi (M37-014) | AVAILABLE·E2\|SRC-004 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 15 | Spoiler media (M37-015) | AVAILABLE·E2\|SRC-113 (**API**; FAQ **jim**) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 16 | «View Once» va taymer (M37-016, M37-017) | AVAILABLE·E2\|SRC-004 + SRC-113 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 17 | Izoh media **ustida** (M37-018) | **NOT VERIFIED·E5** (bayroq bor, tavsifi boshqa narsa haqida) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 18 | Pleyer tezligi va PiP (M37-019) | **NOT VERIFIED·E5** (uch qatlamda ham yoʻq) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |
| 19 | Drag and drop (M37-020) | →**M19** (Desktop seedi) | NOT VERIFIED·E5 | NOT VERIFIED·E5 | N/A (sensorli ekran) | N/A (sensorli ekran) | NOT VERIFIED·E5 |

**Matritsani yopish yoʻli:** **O-09** (computer-use ruxsati) hal boʻlsa,
Windows ustuni **bitta seansda** E1 ga oʻtadi (2 va 4-mashqlar aynan shu
uchun yozilgan); Android/iOS ustunlari esa **foydalanuvchi yuborgan
skrinshot** bilan (§6.3 Guided Mode) yopiladi.

---

## M37-A · Appendix A.1 moslik qaydi

Prompt A.1 kartaning **majburiy maydonlarini** sanaydi. Quyida M37 uchun
har biri **bor** yoki **N/A (sabab bilan)** deb belgilandi — §2 «Done
criteria» talabi shu.

| A.1 maydoni | M37 da | Izoh |
|---|---|---|
| Modul · Egasi (home) | **bor** | sarlavhadagi doira jadvali |
| Xavf darajasi (T0–T3) | **bor** | sarlavha ogohlantirishi: media yuborish **T2**, «View Once» **T3** |
| Holat (DRAFT/REVIEWED/FINAL) | **bor** | `checklist.md`: **DONE (core, E2)**; §11.3 mustaqil review **bu modulga talab qilinmaydi** |
| Tekshirilgan (versiya + sana) | **bor** | §5.5 shtampi yuqorida (v7.4.6 x64, 2026-11-28) |
| Nima bu? / Nima uchun foydali? | **bor** | har kartaning birinchi xatboshisi |
| Qayerda? (aniq yoʻl) | **N/A** | hujjatlar **menyu yoʻlini bermaydi**; E1 esa O-09 sababli olinmadi. Yagona hujjatlangan yoʻl — «SD» tugmasi (M37-002) |
| Qanday sozlanadi? (qadamlar) | **N/A** | shu sabab; qadamlar `practical_examples.md` da **mashq** sifatida berilgan |
| Mavjud variantlar jadvali | **qisman** | variantlari bor funksiyalarda bor (TTL, sifat, kodeklar); API bayroqlarida — **N/A** |
| Tavsiya etilgan sozlama | **N/A** | M37 **sozlama moduli emas**; tavsiyalar M02/M09 da |
| Maxfiylik va xavfsizlik | **bor** | M37-016, M37-017 (oʻz-oʻzini oʻchirish), M37-009 (muqova cheklovi) |
| **Platformalar matritsasi** | **bor** | **§M37-P** (bu bosqichda qoʻshildi) |
| Limitlar | **bor** | LIM-199 … LIM-205 |
| Tekshiruv usuli | **bor** | `references.md` §2 (hajm va oʻqilgan oraliq) va §5 (qidirilgan atamalar) |
| Mashq | **bor** | `practical_examples.md` — **4 mashq**, har birida kutilgan natija va tekshirish usuli |
| Rasmiy manbalar · Skrinshotlar · Bogʻliq funksiyalar | **bor** / **yoʻq** / **bor** | skrinshot yoʻq: T2/T3 va H7 (sabab `checklist.md` da) |

> **Loyiha boʻyicha ogohlantirish (H15).** Bu moslik qaydi **M37 uchun**
> qoʻshildi. Tekshiruv shuni koʻrsatdiki, **A.1 ning platforma
> matritsasi va bir qancha maydonlari loyihadagi boshqa modullarda ham
> yoʻq** (M16 da 3 ta jadval, M34 da 1 ta, qolganlarida 0). Bu —
> **spetsifikatsiya bilan amaliyot orasidagi farq**, va u **O-11**
> sifatida `REPORTS/open_questions.md` ga yozildi. Jimgina hal
> qilinmadi (§0.1).
