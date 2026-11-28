# M39 — DATA MANAGEMENT & MIGRATION · qoʻllanma

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home
10.0.26300) · hujjatlar: **2026-11-28** · **Dalil:** E2 (E1 yoʻq — O-09)
**Kartalar:** `features.md` (M39-001 … M39-027) · **Manbalar:** `references.md`

> Bu modulda **hech narsa eksport qilinmadi**, **import qilinmadi**,
> **migratsiya bajarilmadi**, **akkaunt oʻchirilmadi** va **`tdata`
> ochilmadi** (H1).

---

## Boshlangʻich — eng kerakli uchta javob

### 1. Maʼlumotimni qanday saqlab olaman?
**FAQ bu haqda jim** — «export» soʻzi u yerda **umuman yoʻq**. Yagona
hujjatlangan yoʻl **Maxfiylik siyosatining 12-bandida**:

```
Sozlamalar > Kengaytirilgan sozlamalar > Telegram maʼlumotlarini eksport qilish
```

Shart: **Telegram Desktop** kompyuterga oʻrnatilgan boʻlishi kerak.
**Mobil varianti hujjatda tasvirlanmagan** (M39-001).

### 2. Akkauntni oʻchirsam nima boʻladi?
| Nima | FAQ javobi |
|---|---|
| Xabarlar va kontaktlar | **butunlay** oʻchadi |
| Yaratgan guruh/kanallaringiz | **egasiz qoladi**, adminlar **huquqini saqlaydi** |
| Suhbatdoshlardagi nusxalar | **qoladi** — «their copy of the messages» |
| Qaytarish | **imkonsiz** |
| Tasdiqlash kodi | **Telegram orqali keladi, SMS emas** |
| Qayta roʻyxatdan oʻtsangiz | **yangi foydalanuvchi** boʻlasiz |

(M39-014, M39-015)

### 3. Hech kirmasam, akkaunt oʻzi oʻchadimi?
**Ha — 18 oydan keyin** (standart; Sozlamalarda oʻzgartiriladi).
**Chalkashtirmang:** suiisteʼmolga qarshi **metamaʼlumot** esa
**12 oy** saqlanadi — bu **boshqa** mexanizm (M39-016, M39-017).

---

## Oʻrta — eksport, import va migratsiya ichidan

### Takeout seansi: «aynan tanlangani»
`account.initTakeoutSession` bayroqlari — `contacts`, `message_users`,
`message_chats`, `message_megagroups`, `message_channels`, `files` +
`file_max_size`. Hujjatning talabi qat’iy: bayroqlar **foydalanuvchi
tanlagan narsani aynan** yoqishi kerak (M39-002).

Har soʻrov **`invokeWithTakeout`** bilan oʻraladi; seans
`account.finishTakeoutSession` bilan yopiladi, **`success` bayrogʻisiz
chaqirilsa — bekor qilingan** hisoblanadi (M39-003).

> **Eng oson eʼtibordan qoladigan joy:** `message_megagroups` ni
> `message_chats` bilan **birga** qoʻyish kerak — aks holda **ilgari
> oddiy guruh boʻlgan** supergruppalar eksportga **tushmaydi**
> (M39-004).

### Import: besh qadam va bitta «Typically»
`checkHistoryImport` (**100 qator**) → `checkHistoryImportPeer`
(`confirm_text`) → `initHistoryImport` → `uploadImportedMedia` →
`startHistoryImport`. Import qilingan xabarlar **`imported`** bayrogʻini
oladi (M39-006).

Kim import qila oladi? «**Typically**, … **mutual contact** or
supergroups with **`change_info`**» — «typically» soʻzi borligi uchun bu
**qat’iy qoida deb yozilmadi** (M39-007). Qaysi ilovalardan, qanday
formatda — **hujjatda yoʻq** (M39-008).

### Migratsiya: trigger **amal**, son emas
`messages.migrateChat`, va mijozlar **avtomatik** migratsiya qilishi
kerak — **admin supergruppagagina xos amalni** bajarmoqchi boʻlganda.
Aʼzo soni boʻyicha avtomatik migratsiya **yozilmagan** (M39-009).

Migratsiyadan keyin **ikki chat** qoladi: eskisida `migrated_to`,
yangisida `migrated_from_chat_id`; foydalanuvchi
**`messageActionChatMigrateTo`** xizmat xabarini koʻradi, mijoz esa
**ikki tarixni birlashtiradi** (M39-010).

> **Hujjat nima demaydi:** migratsiyada **nima yoʻqolishi**. Aʼzolar,
> adminlar, invayt havolalari haqida **bitta jumla ham yoʻq** — shuning
> uchun «hech narsa yoʻqolmaydi» deb **yozilmadi** (M39-011).

---

## Ilgʻor — joylashuv, huquq va **til qatlami**

### Maʼlumotingiz qayerda
Oʻzbekistondan roʻyxatdan oʻtganlar maʼlumoti **Niderlandiyadagi**
data-markazlarda; **shifrlash kalitlari** esa «**turli yurisdiksiya
hududlaridagi**» boshqa markazlarda saqlanadi (M39-019).

### Huquqlar amalda qanday ishlaydi
Maxfiylik siyosati 9.1 **nusxa olish** va **boshqa nazoratchiga
oʻtkazish** huquqini beradi; amalda bu huquq **Desktop eksporti** orqali
bajariladi (M39-020). Ya’ni **huquq** huquqiy qatlamda, **tugma** esa
Desktopda.

### EU DSA — † seed **tasdiqlandi**
`telegram.org/tos/eu-dsa` **haqiqiy sahifa**: EU vakili **EDSR**
(Article 13), foydalanuvchilar uchun yagona nuqta **`@EURegulation`**
boti, shikoyat uchun `telegram.org/dsa-report`, va
«**significantly fewer than 45 million**» oylik faol qabul qiluvchi
(2026-08 holatiga). Sahifa shuni ham aytadi: Telegram **tavsiya
algoritmlarini ishlatmaydi** (M39-021).

### Bu modulning asosiy saboqi: **qatlam faqat manba turi emas**
| Savol | Oʻzbekcha sahifa | Inglizcha FAQ |
|---|---|---|
| GDPR eslatiladimi? | **yoʻq** | **ha, alohida sarlavha** |
| DSA eslatiladimi? | **yoʻq** | — (alohida EU sahifasi bor) |

Bitta savol, **ikki til** — **ikki boshqa javob**. Shuning uchun
«hujjatda yoʻq» degan xulosaga endi **qaysi til va qaysi hudud**
sahifasi ekani ham qoʻshiladi (M39-022, VR-066).

**Halol qayd:** `telegram.org/privacy` **ingliz tilida ochilmadi** —
`?setln=en` ham **bir xil oʻzbekcha** matn qaytardi, shuning uchun bu
moduldagi iqtiboslar **oʻzbekcha** va inglizcha matn **tekshirilmagan**
(M39-023).

### `tdata` — koʻchirish usuli **emas**
FAQ da `tdata` **umuman eslatilmaydi**. Loyiha qoidasi (**H1**) esa
qat’iy: bu papka **hech qachon** ochilmaydi va nusxalanmaydi — unda
**jonli seans kalitlari** bor. Qurilma almashtirishning hujjatlangan
yoʻli — **oʻsha raqam bilan kirish** (M39-024, M39-025).

> **Teskari juftlik:** raqamni almashtirsangiz Maxfiy chatlar **qoladi**;
> chiqib ketsangiz (log out) **yoʻqoladi**.
