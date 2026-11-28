# M37 — Media yaratish va tahrirlash (JOVO da bajarilgani)

Sana: 2026-11-28 · Modul manbasi: `Telegram_ULTIMATE_ENCYCLOPEDIA/37_MEDIA_CREATION/`

Bu hujjat **M37 seedlari** (rasm tahrirchisi, video tahrirchisi, ovoz yozish,
doira video, GIF, spoiler media, oʻz-oʻzini oʻchiradigan media, izohning
joylashuvi, pleyer, drag-and-drop) JOVO demo ilovasida **qanday** bajarilganini
va **nimalar bajarilmaganini** yozadi.

---

## 1. Holat jadvali

| M37 seedi | Holat | Qayerda |
|---|---|---|
| Rasm tahrirchisi (qirqish, chizish, burish, qaytarish) | ✅ | `apps/web/src/components/media/PhotoEditor.tsx` |
| Sifat tanlovi (siqilgan / asl) | ✅ | `PhotoEditor.tsx`, `apps/web/src/media.ts` (`compressImage`) |
| Video tahrirchisi: qirqish | 🟡 **metama’lumot** | `VideoEditor.tsx` + pleyer; fayl **qayta kodlanmaydi** |
| Video tahrirchisi: ovozsiz qilish | ✅ | `VideoEditor.tsx` → `mutedAudio` |
| Video tahrirchisi: muqova kadri | ✅ | `VideoEditor.tsx` → `COVER` biriktirmasi, `coverId` |
| Ovozli xabar yozish + toʻlqin shakli | ✅ | `VoiceRecorder.tsx`, `downsampleWaveform` |
| Doira video xabar (60 s) | ✅ | `RoundVideoRecorder.tsx` |
| GIF | 🟡 | `mediaRole=ANIMATION`, «GIF» belgisi; **GIF qidiruvi yoʻq** |
| Spoiler media | ✅ | `AttachmentView.tsx` + `spoiler` ustuni |
| Oʻz-oʻzini oʻchiradigan media (5/10/60 s, «bir marta koʻrish») | ✅ | `uploads.service.ts` + `AttachmentView.tsx` |
| Izoh media **ustida** | ✅ | `Message.captionAbove` |
| Pleyer: tezlik (1×/1.5×/2×) | ✅ | `AttachmentView.tsx` |
| Pleyer: alohida oyna (PiP) | ✅ | `requestPictureInPicture` |
| Drag and drop + clipboard’dan qoʻyish | ✅ | `Messenger.tsx` |
| Story tahrirchisi | 🔴 | Story modeli yoʻq (→M12 ishi) |
| Stiker yaratish | 🔴 | →M14 ishi |

---

## 2. Ma’lumotlar modeli

`prisma/migrations/20261127220000_add_media_creation_fields/`

`MessageAttachment` ga qoʻshilgan ustunlar:

| Ustun | Nima uchun |
|---|---|
| `mediaRole` (`VarChar(16)`) | `PLAIN` · `VOICE` · `VIDEO_NOTE` · `ANIMATION` · `COVER` |
| `durationMs`, `width`, `height` | pleyer va pufak oʻlchami |
| `waveform` (JSON matn) | 5-bitli peaklar (0–31) |
| `spoiler` | ochilmaguncha xiralashtiriladi |
| `ttlSeconds`, `viewOnce`, `viewedAt`, `destroyedAt` | oʻz-oʻzini oʻchirish |
| `trimStartMs`, `trimEndMs`, `mutedAudio` | video tahrirchisi natijasi |
| `coverId` (oʻz-oʻziga FK) | muqova kadri boshqa biriktirma sifatida |

`Message` ga: **`captionAbove`**.

> **Nega `mediaRole` enum emas:** yangi rol qoʻshish uchun migratsiya kerak
> boʻlmasin. Ruxsat etilgan qiymatlar `@jovo/shared` dagi `MEDIA_ROLES` da va
> `uploadMetaSchema` **zod** sxemasida tekshiriladi.

---

## 3. Telegram bilan solishtirma (nima **boshqacha**)

| Telegram (hujjatlangan) | JOVO da |
|---|---|
| Ovozli xabar = audio + `documentAttributeAudio.voice` bayrogʻi | `mediaRole = 'VOICE'` |
| Doira video = `documentAttributeVideo.round_message` | `mediaRole = 'VIDEO_NOTE'` |
| GIF = **ovozsiz MPEG4**, serverda oʻgiriladi, `documentAttributeAnimated` | GIF **oʻgirilmaydi**: `image/gif` oʻz holicha saqlanadi, `mediaRole = 'ANIMATION'` |
| `waveform` — «bitpacked 5-bit values» | **oʻsha 0–31 diapazon**, lekin JSON matn sifatida (bit-pack qilinmaydi) |
| `video_start_ts` — muqova kadri **vaqti** | muqova **alohida JPEG** sifatida yuklanadi (`COVER`) |
| Qirqish — mijoz faylni qayta kodlaydi (taxmin, M37-008) | qirqish **metama’lumot**: pleyer shu oraliqni ijro etadi |
| `ttl_seconds` — qiymatlari **hujjatlanmagan** | 5 / 10 / 60 soniya + «bir marta koʻrish» (30 s imkon oynasi) |
| `invert_media` — tavsifi **faqat webpage preview** haqida (M37-018) | `captionAbove` — **oʻz nomi bilan**, taxminga tayanmaydi |

> **Diqqat:** JOVO — **Telegram emas**. Yuqoridagi jadval Telegram
> hujjatidan **gʻoyalarni** oladi, lekin JOVO oʻz sxemasi va oʻz
> nomlari bilan ishlaydi.

---

## 4. Oʻz-oʻzini oʻchiradigan media — xavfsizlik qoidalari

1. **Yuboruvchi oʻz mediasini sarflamaydi.** `markViewed` faqat
   `uploaderId !== userId` boʻlganda taymerni boshlaydi.
2. **Faqat chat a’zosi ocha oladi** — `assertCanRead` biriktirmani xabariga,
   xabarni esa `ChatMember` ga bogʻlaydi.
3. **Fayl oʻchadi, faqat yozuv emas.** `StorageService.remove()` baytlarni
   diskdan oʻchiradi; takror chaqiruv xato bermaydi.
4. **Dangasa (lazy) majburlash.** Muddati oʻtgan biriktirmaga soʻrov kelsa,
   `serve()` faylni **oʻsha zahoti** oʻchiradi va `410 Gone` qaytaradi —
   fon vazifasi (cron) kerak emas, imzolangan eski URL ham ishlamaydi.
5. **Yoʻnaltirib boʻlmaydi.** Taymerli yoki «bir marta koʻrish» media
   `POST /api/chats/forward` da **rad etiladi** — aks holda nusxa oʻchirilgan
   faylga ishora qilardi.

---

## 5. API

| Metod | Nima qiladi |
|---|---|
| `POST /api/uploads` | fayl + **multipart matn maydonlari** (`mediaRole`, `durationMs`, `waveform`, `spoiler`, `ttlSeconds`, `viewOnce`, `trimStartMs`, `trimEndMs`, `mutedAudio`, `coverId`, `width`, `height`) |
| `PATCH /api/uploads/:id` | **yuborilmagan** biriktirmaning sozlamasini oʻzgartirish (spoiler, taymer). `ttlSeconds: 0` — taymerni **oʻchiradi** |
| `POST /api/uploads/:id/view` | ochish; qabul qiluvchi uchun taymerni boshlaydi, `expiresAt` qaytaradi |
| `POST /api/uploads/:id/destroy` | koʻruvchi yopdi → baytlarni **hoziroq** oʻchirish |
| `GET /api/uploads/file` | imzolangan URL; oʻchirilgan yoki muddati oʻtgan media → **410** |

---

## 6. Tekshiruv

**Avtomatik:** `npm run typecheck` · `npm run lint` · `npm test`
(**37 test**, shundan **13 tasi yangi**: `apps/api/src/uploads/uploads.service.test.ts`
va `apps/web/src/media.test.ts`) · `npm run build` — **hammasi PASS**.

**Brauzerda (2026-11-28, localhost:5173):** rasm tahrirchisi ochildi →
chizish va burish ishladi → yuklandi → biriktirma menyusida **spoiler** va
**5 soniyalik taymer** qoʻyildi → izoh **media ustida** boʻlib yuborildi →
pufakda muhrlangan «5 soniya» koʻrindi → ochildi → spoiler ostidagi media
bosilganda ochildi. Video pufagida **tezlik** va **PiP** tugmalari
koʻrsatildi.

**Tekshirilmagani:** brauzer paneli **mikrofon va kamerani bloklaydi**,
shuning uchun **ovoz va doira video yozuvining oʻzi** sinalmadi — faqat
ruxsat rad etilgandagi xatti-harakat koʻrildi («Mikrofon ruxsati berilmadi»).
Bu oqimlarni **haqiqiy brauzerda** qoʻlda sinash kerak.

---

## 7. Keyingi qadamlar (bajarilmagan)

- Ovozli xabarni **matnga oʻgirish** (→M22).
- GIF **qidiruvi** (Telegramda inline bot orqali; JOVO da bot yoʻq).
- Video **haqiqatan qirqish** (serverda `ffmpeg` bilan qayta kodlash).
- Story tahrirchisi (→M12) va stiker yaratish (→M14) — model hali yoʻq.
- Bir nechta mediani **albom** qilib yuborish (`grouped_id` ekvivalenti, →M03).
