# M37 — Manbalar va tekshiruv yozuvi

**Sana:** 2026-11-28 · **Modul:** M37 MEDIA CREATION & EDITING

---

## 1. VR-056 oldindan tekshiruvi (registrda takror yaratmaslik)

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module=M37` | **0** yozuv → LIM-199 dan boshlandi |
| `sources.csv` da `used_in_modules` ichida M37 | **1** yozuv — **SRC-027** (`api/stickers`, M14 uchun qoʻshilgan) → **qayta ishlatildi**, yangi SRC **yaratilmadi** |
| `sources.csv` da `core.telegram.org/api/files` | **yoʻq** edi → SRC-113 yangi |
| `sources.csv` da `core.telegram.org/api/gifs` | **yoʻq** edi → SRC-114 yangi |
| `sources.csv` da `core.telegram.org/api` (indeks) | **yoʻq** edi → SRC-119 yangi |

---

## 2. Oʻqilgan manbalar (VR-053: hajm va oʻqilgan oraliq)

| SRC | URL | Hajmi | Qancha oʻqildi |
|---|---|---|---|
| **SRC-004** | `telegram.org/faq` | 133 187 belgi | **0 – 79 934 (≈60 %) verbatim**, qolgani faqat xulosa sifatida qaytdi — **dalil sifatida ishlatilmadi** |
| **SRC-113** | `core.telegram.org/api/files` | 55 910 belgi | **0 – 39 956 verbatim**, qolgan ≈16 000 belgi **oʻqilmadi** |
| **SRC-114** | `core.telegram.org/api/gifs` | 7 671 belgi | **toʻliq** |
| **SRC-115** | `core.telegram.org/constructor/documentAttributeVideo` | 9 621 belgi | **toʻliq** |
| **SRC-116** | `core.telegram.org/constructor/documentAttributeAudio` | 9 033 belgi | **toʻliq** |
| **SRC-117** | `core.telegram.org/method/messages.sendMedia` | 28 734 belgi | **toʻliq** |
| **SRC-118** | `core.telegram.org/constructor/message` | 25 455 belgi | **toʻliq** |
| **SRC-119** | `core.telegram.org/api` (indeks) | 27 573 belgi | **toʻliq** — havolalarni topish uchun (VR-044) |

> **VR-053 ogohlantirishi yana oʻzini oqladi.** `api/files` ni **qisqartma**
> (xulosa) shaklida oʻqigan vosita «bu sahifada `ttl_seconds`, `spoiler` va
> self-destruct **eslatilmagan**» dedi. **Verbatim matn esa uchalasini ham
> koʻrsatdi.** Agar qisqartmaga ishonilganda edi, M37-015 va M37-017
> **butunlay notoʻgʻri** yozilgan boʻlardi. Qoida: **qisqartma dalil emas.**

---

## 3. Uch qatlam jadvali (VR-061)

| Qatlam | Manba | Nimani **berdi** | Nimani **bermadi** |
|---|---|---|---|
| Foydalanuvchi | SRC-004 | tahrirchi borligi, «SD», «As a file», «tap and hold», doira video, «View Once», 350 mln GIF | tahrirchi asboblari, media spoileri, pleyer tezligi, PiP |
| API maqolasi | SRC-113, SRC-114 | `spoiler`, `ttl_seconds`, `video_cover`, GIF = MPEG4, saqlangan GIF metodlari, media group 10 | `documentAttribute*` tavsiflari (oʻqilgan qismda yoʻq), TTL qiymatlari |
| Konstruktor / metod | SRC-115 … SRC-118 | `round_message`, `voice`, `waveform`, `video_start_ts`, `video_codec`, `invert_media`, `media_unread`, `grouped_id` | izohning **joylashuvi**, qirqish, pleyer |

---

## 4. Tasdiqlangan asosiy da’volar (E2)

1. «a state of the art **photo editor**» — tahrirchi bor. [SRC-004]
2. «Tap the **’SD’ button** in the photo editor». [SRC-004]
3. «the **original photo with no compression at all**» («As a file»). [SRC-004]
4. «**Tap and hold** the microphone icon to record a voice message.» [SRC-004]
5. «record a **round video message**» + «**cut off the start or the end**». [SRC-004]
6. «Voice and video messages can also be sent in **view-once mode**»;
   «tap the **timer icon** and choose **’View Once’**». [SRC-004]
7. «The GIF tab lets you search over **350 million GIFs**»;
   «**Hold a GIF** to add a caption or edit it.» [SRC-004]
8. `documentAttributeVideo#43c57c48` — `round_message`, `supports_streaming`,
   `nosound`, `duration:double`, `w`, `h`, `preload_prefix_size`,
   `video_start_ts`, `video_codec` («h264», «h265», «av1»). [SRC-115]
9. `documentAttributeAudio#9852f9c6` — `voice:flags.10`, `duration:int`,
   `title`, `performer`, `waveform` («bitpacked **5-bit** values»). [SRC-116]
10. `inputMediaUploadedPhoto#7d8375da` — `ttl_seconds:flags.1?int`,
    `spoiler:flags.2?true`; `inputMediaUploadedDocument#037c9330` —
    `spoiler:flags.5?true`, `thumb`, `video_cover`, `video_timestamp`,
    `nosound_video`, `ttl_seconds`. [SRC-113]
11. «Custom video covers aren’t supported in **self-destructing messages**,
    and aren’t yet supported in **secret chats**.» [SRC-113]
12. «maximum **10** per media group». [SRC-113]
13. «GIFs are actually **MPEG4 (h264) videos without sound**»;
    `documentAttributeAnimated#11b58939`. [SRC-114]
14. `messages.saveGif#327a30cb`, `messages.getSavedGifs#5cf09635`,
    `updateSavedGifs#9375341e`; `saved_gifs_limit_default` /
    `saved_gifs_limit_premium` — **raqamsiz**. [SRC-114]
15. «the usual inline query UI should **not** be used for the GIF search UI». [SRC-114]
16. `messages.sendMedia`: `media` = «Attached media», **`message` = «Caption»**;
    `invert_media` (`flags.16`) = «any eventual **webpage preview** will be
    shown on top of the message instead of at the bottom». [SRC-117]
17. Xato kodlari: `MEDIA_CAPTION_TOO_LONG`, `MEDIA_EMPTY`, `MEDIA_FILE_INVALID`,
    `PHOTO_EXT_INVALID`, `PHOTO_INVALID_DIMENSIONS`, `VIDEO_CONTENT_TYPE_INVALID`,
    **`TTL_MEDIA_INVALID`** («Invalid media Time To Live was provided»). [SRC-117]
18. `message` konstruktori: `media_unread` (`flags.5`), `grouped_id`
    («indicate an **album** or media group»), `ttl_period` (`flags.25`),
    `invert_media` (`flags.27`, **ayni tavsif**). [SRC-118]

---

## 5. `NOT VERIFIED` — qidirilgan atamalar bilan (VR-059)

| № | Band | Qidirilgan atamalar | Qaysi sahifada |
|---|---|---|---|
| 1 | Tahrirchi asboblari | `crop` · `draw` · `rotate` · `filter` · `brush` · `text` | SRC-004 (oʻqilgan 60 %) |
| 2 | Waveform qiymatlari soni | `waveform` · `samples` · `peaks` | SRC-116 (toʻliq) |
| 3 | Doira videoning maksimal uzunligi | `duration` · `maximum` · `limit` | SRC-115 (toʻliq), SRC-004 |
| 4 | Qirqish qayerda bajariladi | `trim` · `cut` · `start` · `end` | SRC-004, SRC-115 |
| 5 | `nosound` va `nosound_video` farqi | `nosound` · `audio track` · `mute` | SRC-113 (oʻqilgan qism), SRC-115 |
| 6 | Media spoileri interfeysi | `spoiler` · `hidden` · `blur` | SRC-004, SRC-113, SRC-114 |
| 7 | `ttl_seconds` qiymatlari va boshlanishi | `ttl` · `seconds` · `view once` · `timer` | SRC-113, SRC-117 |
| 8 | `invert_media` izohga ta’sir qiladimi | `caption above` · `above the media` · `invert` · `caption position` | SRC-117, SRC-118 (ikkalasi toʻliq) |
| 9 | Pleyer tezligi va picture-in-picture | `playback speed` · `speed` · `picture-in-picture` | SRC-004 (oʻqilgan 60 %) |

---

## 6. Ikki metodologik xulosa

### 6.1 Bayroq **bor**, tavsifi esa **boshqa narsa** haqida
`invert_media` — bu loyihadagi **birinchi** holat: maydon **topildi**,
sahifa **toʻliq** oʻqildi, lekin tavsif **boshqa** hodisani (webpage
preview) tasvirlaydi. Shuning uchun uni «izoh media ustida» funksiyasining
dalili **deb boʻlmaydi** — garchi ikkalasi bogʻliq boʻlishi juda ehtimol
boʻlsa ham. **Ehtimollik dalil emas.** (M37-018)

### 6.2 Qisqartma **uchinchi marta** xato berdi
M36 da (`updatePeerLocated`) va M35 da boʻlgani kabi, bu yerda ham
qisqartirilgan oʻqish **manfiy** natija berdi (`ttl_seconds`, `spoiler`,
self-destruct «yoʻq» deb koʻrsatildi), verbatim matn esa ularni
**topdi**. VR-053 qoidasi kuchda qoladi va **kuchaytirildi**: manfiy
xulosa **faqat verbatim** matn asosida yoziladi.

---

## 7. Oʻqilmagan / kuzatilmagan narsalar (halol roʻyxat)

- `api/files` ning **oxirgi ≈16 000 belgisi** — PhotoSize turlari (`s`,
  `m`, `x`, `y`, `i` kabi), `videoSize` turlari va `documentAttribute*`
  tavsiflari **shu yerda boʻlishi mumkin**. Shuning uchun M37 da ular
  haqida **hech narsa** yozilmadi. Keyingi qadam: `api/files.md`
  (sahifaning mashina oʻqiydigan varianti) yoki offset bilan qayta oʻqish.
- `telegram.org/faq` ning **oxirgi ≈40 %** qismi (Gifts/Stars dan keyin) —
  shuning uchun 1, 6 va 9-qarzlar «butun FAQ da yoʻq» emas, balki
  «**oʻqilgan qismda** yoʻq» deb yozildi.
- **Skrinshot yoʻq:** media yuborish T2, «View Once» T3; chatdagi media
  esa boshqa odamlarning mazmuni (H7). Shuning uchun mashqlar
  **skrinshotsiz** yozildi va `image_sources.csv` ga yozuv qoʻshilmadi.
- `core.telegram.org/schema` bu modul uchun **qayta oʻqilmadi** — kerakli
  konstruktorlar **alohida sahifalarda** toʻliq oʻqildi (SRC-115 … SRC-118).

---

## 8. Manbalar roʻyxati

| SRC | URL | Nima uchun |
|---|---|---|
| SRC-004 | `https://telegram.org/faq` | tahrirchi, sifat, ovozli/doira xabar, View Once, GIF |
| SRC-027 | `https://core.telegram.org/api/stickers` | stiker yaratish stubi (→M14) |
| SRC-056 | `https://core.telegram.org/api/transcribe` | transkripsiya stubi (→M22) |
| SRC-113 | `https://core.telegram.org/api/files` | spoiler, ttl_seconds, video_cover, media group |
| SRC-114 | `https://core.telegram.org/api/gifs` | GIF = MPEG4, saqlangan GIF lar, qidiruv |
| SRC-115 | `https://core.telegram.org/constructor/documentAttributeVideo` | video atributi |
| SRC-116 | `https://core.telegram.org/constructor/documentAttributeAudio` | ovozli xabar va waveform |
| SRC-117 | `https://core.telegram.org/method/messages.sendMedia` | izoh, invert_media, xato kodlari |
| SRC-118 | `https://core.telegram.org/constructor/message` | media_unread, grouped_id, ttl_period, invert_media |
| SRC-119 | `https://core.telegram.org/api` | indeks — havolalar manbai (VR-044) |

**Limitlar:** LIM-199 (waveform 5 bit) · LIM-200 (media group 10) ·
LIM-201 (fayl qismi 512 KB) · LIM-202 (10 MB chegarasi) ·
LIM-203 (saqlangan GIF limiti — raqamsiz) · LIM-204 (350 mln GIF) ·
LIM-205 (video kodeklari).
