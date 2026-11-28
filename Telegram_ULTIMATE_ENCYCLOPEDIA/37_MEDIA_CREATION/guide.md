# M37 — MEDIA CREATION & EDITING · qoʻllanma

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home 10.0.26300) · hujjatlar: **2026-11-28** · **Dalil:** E2 (E1 yoʻq — O-09)
**Kartalar:** `features.md` (M37-001 … M37-023) · **Manbalar:** `references.md`

> Bu modulda **hech narsa yuborilmadi**: media yuborish — T2, «View Once»
> esa **qaytarilmas** (T3). Mashqlar `practical_examples.md` da
> **Saqlangan xabarlar** uchun yozilgan.

---

## Boshlangʻich — nimani qayerdan topish mumkin

### Rasm: tahrirchi va sifat
FAQ Telegram tahrirchisini **borligini** tasdiqlaydi («a state of the art
photo editor»), lekin **asboblarini sanamaydi**. Hujjatlangan yagona
boshqaruv — sifat tugmasi:

| Nima qilmoqchisiz | FAQ nima deydi |
|---|---|
| Sifatni oshirish | tahrirchidagi **«SD»** tugmasi |
| Umuman siqmaslik | **«As a file»** — «the original photo with **no compression at all**» |

Ya’ni «asl sifat» uchun ikki yoʻl bor va ular **bir xil emas**: biri
tahrirchi ichida, ikkinchisi yuborish usuli (M37-002 · batafsil →**M09**).

### Ovozli xabar
«**Tap and hold** the microphone icon» — FAQ shu bitta jumla bilan
cheklanadi. **Maksimal uzunlik berilmagan.** Yuborishdan oldin
**«cut off the start or the end»** mumkin (M37-003, M37-008).

### Doira video
«record a **round video message**». API da bu **alohida xabar turi emas**,
balki videoning **bayrogʻi** — `round_message` (M37-006).

---

## Oʻrta — media qanday saqlanadi

### Ovozli xabar = audio + bitta bit
`documentAttributeAudio` da `voice` bayrogʻi boʻlsa — bu ovozli xabar.
Shu atributda **`waveform`** ham bor:

> «Waveform: consists in a series of **bitpacked 5-bit values**»

Ya’ni toʻlqin shakli — har biri **0–31** oraligʻidagi qiymatlar ketma-ketligi
(M37-004, LIM-199). **Nechta** qiymat saqlanishi **hujjatlanmagan**.

### Video atributi — toʻqqizta maydon
`round_message` · `supports_streaming` · `nosound` · `duration` · `w` · `h` ·
`preload_prefix_size` · `video_start_ts` · `video_codec`.

Ikkita nozik joy:
1. **`duration` endi `double`** — ilgari (layer 23 va 66) `int` edi.
   Audio uchun esa **hamon `int`** (M37-007).
2. **`video_start_ts`** — «the **frame of the video** that should be used as
   static preview and thumbnail», ya’ni **muqova kadri** (M37-009).

### GIF — ovozsiz MPEG4
«GIFs are actually **MPEG4 (h264) videos without sound**». Yuklangan GIF
faylni **server** MPEG4 ga oʻgiradi, atribut esa
`documentAttributeAnimated` (M37-011).

GIF **yuklash** uni saqlanganlar roʻyxatiga **avtomatik** qoʻshadi; limitdan
oshsa, **server eng eskisini oʻchiradi** (M37-012). Limit soni —
`appConfig` kalitida, **raqam berilmagan** (LIM-203).

### Spoiler va taymer — bayroqlar
| Nima | Qayerda |
|---|---|
| Spoiler | `inputMediaUploadedPhoto.spoiler` (`flags.2`), `inputMediaUploadedDocument.spoiler` (`flags.5`) |
| Oʻz-oʻzini oʻchirish | ikkalasida ham `ttl_seconds` (`flags.1`) |

Xato kodi `TTL_MEDIA_INVALID` borligi — qiymatlar **tekshirilishini**
koʻrsatadi, lekin **qanday qiymatlar toʻgʻri ekani yozilmagan** (M37-017).

---

## Ilgʻor — uch qatlam va ikkita «javobi yoʻq» savol

### 1. Izoh media **ustida** turadimi?
Bu modulning asosiy topilmasi (M37-018).

- `messages.sendMedia` da izoh alohida maydon emas: **`message` = «Caption»**.
- Sxemada `invert_media` bayrogʻi bor. **Lekin uning rasmiy tavsifi:**

  > «If set, any eventual **webpage preview** will be shown on top of the
  > message instead of at the bottom.»

- Tavsifda **«caption»** ham, **«media»** ham **yoʻq**.

> **Shuning uchun** «izohni media ustiga koʻtarish — `invert_media`» degan
> tushuntirish bu loyihada **qilinmaydi**. Interfeysda bunday sozlama
> boʻlishi mumkin, ammo **rasmiy tavsif uni tasdiqlamaydi**.
> Bu — hujjat **bor** boʻlib turib ham javob **bermaydigan** holat.

### 2. Pleyer tezligi va «alohida oyna»
FAQ ning oʻqilgan qismida `playback speed` ham, `picture-in-picture` ham
**yoʻq**; API esa pleyer bilan **umuman** shugʻullanmaydi. Pleyerga
tegishli yagona maydonlar — `supports_streaming` va
`preload_prefix_size` (M37-019).

### Muqova va oʻz-oʻzini oʻchirish **birga ishlamaydi**
`api/files` ning aniq jumlasi:

> «Custom video covers aren’t supported in **self-destructing messages**,
> and aren’t yet supported in **secret chats**.»

Ya’ni M37-009 va M37-017 bir-birini **cheklaydi** — bu hujjatlangan
yagona oʻzaro ta’sir (koʻpchiligi esa **yozilmagan**).

### Nega «yoʻq» ham natija
Bu modulda **toʻqqizta** band `NOT VERIFIED` boʻlib qoldi (M37-022), va
ularning **har biri uchun qidirilgan atamalar qayd etilgan**. Shunisi
muhim: «hujjatlanmagan» degan xulosa **uch qatlamni** (FAQ · API maqolasi ·
konstruktor) tekshirgandan **keyin** chiqariladi, aks holda u
**taxmin** boʻlib qoladi (VR-061).
