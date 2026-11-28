# Loyiha holati

Yangilangan: 2026-11-18 (Asia/Tashkent)

## Phase 8: Boy matn + Saqlangan xabarlar (2026-11-22)

**Rich text**: yangi `apps/web/src/richtext.tsx` parseri — `**bold** __italic__ ~~strike~~ \`code\`
||spoiler|| ` va avto-havola (URL). Spoiler bosilsa ochiladi. Composer'da formatlash paneli
(Type tugmasi → B/I/S/kod/spoiler, tanlangan matnni o'raydi). Xabar pufagida `RichText` bilan
render; `white-space: pre-wrap`. Parser 4 unit-test bilan (`richtext.test.tsx`).
**Saqlangan xabarlar**: `GET /api/chats/saved` (get-or-create SAVED chat), `list`/`get` SAVED
sarlavhasini "Saqlangan xabarlar" qiladi; menyuda "Saqlangan xabarlar" va xabar menyusida "Saqlash"
(saved chatga forward). Tekshiruv: typecheck, lint, 19 test, build — PASS. Backend E2E: saved
get-or-create, saqlash (forward), saved chatda ko'rinishi.

## Phase 7: Bildirishnomalar (2026-11-22)

Brauzer bildirishnomalari qo'shildi (frontend; socket hodisalaridan, migratsiyasiz).
Aktiv bo'lmagan chat yoki fokusda bo'lmagan oynada yangi xabar kelsa, Notification API orqali
bildirishnoma ko'rsatiladi (bosilsa oyna fokuslanadi). **Ruxsat siyosatiga amal**: bildirishnomalar
faqat Sozlamalardagi toggle orqali, o'zbekcha tushuntirishdan keyin yoqiladi; brauzer so'rovi faqat
shunda chiqadi; rad etish/bloklash graceful ishlanadi. `notificationsEnabled` store'da persist qilinadi.
Hujjat title'ida o'qilmagan xabarlar soni ko'rsatiladi (`(N) JOVO Messenger`). Tekshiruv: typecheck,
lint, 15 test, build — PASS. Haqiqiy Web Push (yopiq ilova, VAPID kalitlari + service worker push) —
keyingi bosqich.

## Phase 6: Kanallar (2026-11-22)

Broadcast kanallar qo'shildi. `Chat.username` ustuni (migratsiya `20261122100000_add_chat_username`,
public kanal manzili uchun unique). `POST /api/chats/channel` (username berilsa public; yaratuvchi OWNER),
`POST/DELETE /api/chats/:id/subscribe`, `GET /api/chats/discover?search=`. `send()` CHANNEL'da faqat
OWNER/ADMIN'ga ruxsat beradi (subscriber → 403). `get()` `canPost` va `username` qaytaradi; `list`/`get`
kanalni qo'llaydi (type, obunachilar soni, peer=null). Web: "Yangi kanal" va "Kanal topish" dialoglari,
kanal header (obunachi soni + @manzil), obunachi uchun read-only composer (obunani bekor qilish bilan).
Tekshiruv: typecheck, lint, 15 test, build — PASS. Backend E2E: yaratish, owner post 201,
subscriber post 403, discover, subscribe (count 1→2).

## Phase 4: Pin + Forward (2026-11-21)

Xabar amallari kengaytirildi. **Pin**: mavjud `MessagePin` ustiga `POST/DELETE /api/messages/:id/pin`
va `GET /api/chats/:id/pins`; guruhda faqat OWNER/ADMIN qadaydi; realtime `chat:pins`; header ostida
qadalgan xabar paneli (bosilsa xabarga o'tadi). **Forward**: `forwardedFrom` ustuni qo'shildi
(migratsiya `20261121100000_add_message_forwarded_from`); `POST /api/chats/forward` manba xabar matni
va biriktirmalarini nusxalab maqsad chatga yuboradi, "Yo'naltirilgan: <kim>" yorlig'i bilan;
action-menyuda Yo'naltirish dialogi (chat tanlash). Tekshiruv: typecheck, lint, 15 test, build — PASS.
Backend E2E: pin→list→forward (forwardedFrom to'g'ri)→unpin.

## Phase 5: Guruhlar (2026-11-20)

Guruh suhbatlari qo'shildi (mavjud `Chat.type=GROUP` + `ChatMember.role` ustiga, migratsiyasiz):
`POST /api/chats/group` (yaratuvchi OWNER), `GET/POST /api/chats/:id/members`,
`DELETE /api/chats/:id/members/:userId`. Rollar: OWNER/ADMIN a'zo qo'sha/chiqara oladi,
egani chiqarib bo'lmaydi, self-leave bor. Gateway qo'shilgan a'zolarni socket roomga ulaydi va
`chat:refresh` yuboradi; `list`/`get` guruhni qo'llab-quvvatlaydi (type, memberCount, peer=null).
Web: "Yangi guruh" dialogi (nom + ko'p a'zo tanlash), guruh header (a'zolar soni), info-panelda
a'zolar ro'yxati (rol badge), a'zo qo'shish va guruhdan chiqish. `list()` ketma-ket qilindi
(PGlite parallel querylarda ulanishni uzadi). Tekshiruv: typecheck, lint, 15 test (3 RBAC), build — PASS.
Backend E2E: yaratish, rollar, egani himoya, non-member 403, owner xabar yuborishi.

## Phase 3: Media/fayl yuklash (2026-11-20)

Xavfsiz rasm + fayl biriktirish qo'shildi. `MessageAttachment` modeli + migratsiya
(`20261120160000_add_message_attachments`), `StorageService` (disk driver + HMAC-imzolangan,
muddatli serve URL — presigned-URL modeli), `POST /api/uploads` (multipart) va `GET /api/uploads/file`.
Validatsiya: 25 MB limit, MIME allowlist, rasm uchun magic-byte tekshiruvi. `ChatsService` xabarga
biriktirmalarni bog'laydi va DTOʼda imzolangan URL qaytaradi (socket oqimi orqali). Web: composerʼda
biriktirish tugmasi, XHR progress, pending preview, xabar pufagida rasm/fayl ko'rsatish va lightbox.
Tekshiruv: typecheck, lint, 12 test, build — PASS. **Backend curl E2E**: yuklash→serve (200, bytes mos),
soxta imzo→403, rasm spoof→400. **Browser E2E**: composerʼdan rasm yuklash→yuborish→pufakda ko'rinishi
va lightbox tasdiqlandi. Disk saqlash `.data/uploads` (gitignored); S3/MinIO — hujjatlashtirilgan scale-out.

## Phase 2: +998 telefon OTP (2026-11-20)

Parolsiz telefon + OTP autentifikatsiya qo'shildi (email/parol oqimi saqlangan holda):
`uzPhoneSchema` (+998 va 9 raqam, shared'da test bilan), `SmsService` + **Eskiz.uz** adapteri
(token yo'q bo'lsa dev-kod rejimi), yangi endpointlar `POST /api/auth/phone/{register,request-code,verify}`,
va AuthPage'da Telefon/Email toggle + country-prefix (🇺🇿 +998) UI. Phone verify sessiya yaratib
avtomatik login qiladi. Mavjud `VerificationChallenge` (identity-agnostik) ishlatildi — **migratsiya shart emas**.
Brauzerda register → OTP (dev-kod) → auto-login E2E tasdiqlandi. Tekshiruv: typecheck, lint, 12 test, build — PASS.
Real SMS uchun `.env`: `SMS_PROVIDER=eskiz`, `ESKIZ_EMAIL`, `ESKIZ_PASSWORD`.

## Rebrand: Sfera → JOVO (2026-11-18)

Mahsulot **JOVO Messenger** nomiga to‘liq ko‘chirildi. O‘zgargan joylar: npm workspace scope `@sfera/*` → `@jovo/*` (relink qilindi), UI brend matnlari va tagline, yangi original JOVO logotipi (`apps/web/public/logo.svg` — kichik "j" belgisi), `index.html`/manifest/service worker, i18n (uz/ru/en), Docker Compose va volume nomlari, `.env`/`.env.example` DB/bucket identifikatorlari, seed demo hisoblari (`*@jovo.local` / `JOVO1234`, `@bob_jovo`), cookie nomi `jovo_refresh`, BullMQ queue `jovo-jobs`, localStorage kalitlari. Lokal PGlite ma'lumot katalogi `.data/sfera-pg` ataylab o‘zgartirilmadi (mavjud lokal bazani saqlab qolish uchun). Tekshiruv: typecheck, lint, 10 test, va to‘rtala workspace build — barchasi PASS.

## Boshlang‘ich audit

Repository katalogi bo‘sh va Git repository emas edi. Saqlanishi kerak bo‘lgan mavjud kod yoki user change topilmadi. Monorepo, original branding, migratsiya va hujjatlar noldan yaratildi.

## Hozir ishlaydigan qism

- Phase 0 foundation: workspace, strict TypeScript, lint/test/build, Compose, Postgres/Redis/MinIO, Docker API/web/worker, Prisma migratsiya va seed.
- Phase 1 vertical slice: register → development OTP → login → user search → direct chat → realtime message → typing/read → reload persistence arxitekturasi.
- Telegram-uslubidagi, lekin original JOVO brendidagi responsive desktop/mobile UI: ikki/uch panelli shell, hamburger menyu, chat ichida qidiruv, profil paneli, emoji picker, dark/light va Uzbek/Russian/English sozlamalari.
- Menyudagi “Akkauntlar” bo‘limi: Alice va Bobur Rahimov akkauntlarini bir qurilmada saqlash va parolni saqlamasdan tez almashish.
- Seed’da Sirojiddin demo akkaunti va Alisa bilan saqlanadigan direct chat qo‘shildi; akkaunt switcher’ga login orqali ulanadi.
- V2 messaging slice: reply preview, sender-only edit, sender-only hamma uchun o‘chirish va realtime emoji reaksiyalar.

## Verifikatsiya natijasi

| Tekshiruv | Natija |
|---|---|
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm test` | PASS — 10 test |
| `npm run build` | PASS |
| `npm audit --omit=dev` | PASS — 0 production vulnerability |
| Prisma generate + migration SQL | PASS |
| API production start | PASS |
| `/api/health/live` | PASS — HTTP 200 |
| `/api/health/ready` | PASS — lokal PGlite bilan HTTP 200 |
| Login → search → direct chat → message | PASS — real browser va seed hisoblari bilan |
| Telegram-uslubidagi desktop shell QA | PASS — menyu, chat qidiruvi, profil paneli va emoji composer |
| Alice ↔ Bobur akkaunt almashish | PASS — real browserda ikkala akkaunt ham menyuda ko‘rindi va almashdi |
| Alisa ↔ Sirojiddin chat va akkaunt ulash | PASS — ikkala inbox va account-switcher real browserda tekshirildi |
| V2 reply/edit/reaction ikki akkaunt QA | PASS — Alice’dagi natija Bobur oynasida saqlangan holatda ko‘rindi |
| Browser desktop/mobile QA | PASS; 700px breakpoint va to‘liq ekran chat oqimi |

## Lokal ishga tushirish

Docker va alohida PostgreSQL bo‘lmagan kompyuterlar uchun `npm run dev:local` qo‘shildi. U PGlite socket serverini ishga tushiradi, Prisma migratsiya/seed’ni qo‘llaydi va web/API’ni bir buyruqda ochadi. PGlite development uchun; production va to‘liq worker/media infratuzilmasida Docker/PostgreSQL/Redis/MinIO oqimi saqlanadi.

## Ma’lum cheklovlar

- Registration endpoint’da account-level OTP cap bor; IP/device global rate limiter hali qo‘shilmagan.
- Inbox unread hisoblash MVP’da har chat uchun count ishlatadi; katta inbox uchun agregat/query optimizatsiyasi zarur.
- Russian/English auth sahifalari hali tarjima qilinmagan.
- Redis Socket adapter hali ulanmagan; bitta API instance real-time uchun yetarli.
- MinIO container bor, media upload hali yo‘q.
- Worker faqat fail-closed skelet; scheduled message va media scanning implementatsiyasi yo‘q.

## Keyingi slice

1. Ikki mustaqil browser context bilan realtime receive/read E2E’ni avtomatlashtirish.
2. IP/device rate limiting va login audit.
3. Reply/edit/delete/reaction/pin authorization + integration test.
4. Secure attachment upload (signed URL, MIME/magic bytes, quota, scan hook).
