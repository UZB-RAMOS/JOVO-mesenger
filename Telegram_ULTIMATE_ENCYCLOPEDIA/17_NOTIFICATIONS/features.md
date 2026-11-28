# M17 — NOTIFICATIONS · funksiya kartalari

**Tekshirilgan:** **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26 — faqat-oʻqish inspeksiya (E1)**
· rasmiy hujjatlar 2026-11-26
**Asosiy manbalar:** E1 (`Settings › Notifications and Sounds`) · SRC-037 (`api/ringtones`),
SRC-038 (`api/push-updates`)

> Inspeksiya paytida hech bir kalit bosilmadi va hech qanday sozlama oʻzgartirilmadi (T0).
> Istisnolar roʻyxati (chat nomlari koʻrinadigan ekran) **ataylab ochilmadi** (H7).
> Foydalanuvchining joriy qiymatlari bu faylga yozilmaydi (section 8.4).

---

### M17-001 · Global bildirishnoma sozlamalari
**Modul:** M17 · **Egasi (home):** M17 · **Xavf:** T2 · **Holat:** DRAFT

**Yoʻl:** `Settings › Notifications and Sounds › Global settings` [E1]

| Boshqaruv | Nima qiladi |
|---|---|
| **Desktop notifications** | ish stolidagi bildirishnoma oynachalarini yoqadi/oʻchiradi |
| **Flash the taskbar icon** | vazifalar panelidagi ikonkani miltillatadi |
| **Allow sound** | tovushga ruxsat beradi |
| **Volume** | bildirishnoma tovushi balandligi — **slayder** (foizda koʻrsatiladi) |

[E1 · Telegram Desktop 7.4.6]

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Tekshiruv usuli:** sahifa ochildi va aylantirildi; hech narsa bosilmadi (T0).

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M16 (sozlamalar), M19 (Desktop)

---

### M17-002 · Oldindan koʻrish: ism va matn (Message Preview)
**Xavf:** **T2 — maxfiylik** · **Holat:** DRAFT

Sozlamalar sahifasida **namunaviy bildirishnoma** koʻrsatiladi va uning ostida ikkita
belgilanadigan element bor: **Name** (kim yozgani) va **Text** (xabar matni). [E1]

**Toʻrtta kombinatsiya mumkin:**

| Name | Text | Bildirishnomada nima koʻrinadi |
|---|---|---|
| ✓ | ✓ | kim yozgani **va** xabar matni |
| ✓ | ✗ | faqat kim yozgani |
| ✗ | ✓ | faqat matn (kimdan kelgani yashirin) |
| ✗ | ✗ | faqat «yangi xabar» |

**Maxfiylik qoidasi:** ekran boshqalarga koʻrinadigan joyda ishlasangiz (ochiq ofis,
prezentatsiya, ekran ulashish), **Text** ni oʻchiring — aks holda xabar matni qulflanmagan
ekranda ham chiqadi (M45, M13-008).

**Platformalar**

| | Windows | Android | iOS | Web |
|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M45**, M02

---

### M17-003 · Chat turlari boʻyicha bildirishnomalar va istisnolar
**Xavf:** T2 · **Holat:** DRAFT

`Notifications for chats` boʻlimida **uch toifa** alohida boshqariladi, har birida kalit bor: [E1]
- **Private chats** · **Groups** · **Channels**

Har bir toifa ostida **«Click here to change»** yozuvi bor — ya’ni toifa ichida qoʻshimcha
sozlash mumkin. Agar toifada **istisnolar** boʻlsa, oʻsha yerda ularning **soni** koʻrsatiladi
(masalan «On, N exceptions»). [E1]

**Istisno (exception)** — bu bitta chat yoki kanal uchun umumiy qoidadan farqli sozlama:
masalan hamma guruh ovozsiz, lekin bitta guruh ovoz bilan.

> **Eslatma:** istisnolar roʻyxati ochilsa, unda **chat nomlari** koʻrinadi — shuning uchun
> inspeksiya paytida bu ekran **ochilmadi** (H7). Roʻyxatning ichki koʻrinishi `NOT VERIFIED·E5`.

**Platformalar**

| | Windows | Android | iOS | Web |
|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | NOT VERIFIED·E5 | NOT VERIFIED·E5 |

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M04 (papkalar), M03

---

### M17-004 · Reaksiya bildirishnomalari
**Xavf:** T2 · **Holat:** DRAFT

Alohida **Reactions** qatori bor va uning ostida qaysi hodisalar uchun bildirishnoma
kelishi yozilgan (masalan xabarlar va soʻrovnoma ovozlari). [E1]

**Nega muhim?** Faol guruhlarda reaksiya bildirishnomalari eng koʻp «shovqin» manbai —
ularni alohida oʻchirish mumkin, xabar bildirishnomalariga tegmasdan.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** **M26** (reaksiyalar), M12 (story reaksiyalari)

---

### M17-005 · Hodisalar: kontakt qoʻshilishi va mahkamlangan xabarlar
**Xavf:** T2 · **Holat:** DRAFT

`Events` boʻlimida ikkita alohida kalit bor: [E1]
- **Contact joined Telegram** — telefon kitobingizdagi odam Telegramga qoʻshilganda xabar beradi;
- **Pinned messages** — chatda xabar mahkamlanganda xabar beradi.

**Maslahat:** koʻp guruhda boʻlsangiz, «Pinned messages» ni oʻchirish shovqinni sezilarli
kamaytiradi.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M01 (kontaktlar), M03 (pin)

---

### M17-006 · Qoʻngʻiroqlarni shu qurilmada qabul qilish →M13
`Calls` boʻlimida **«Accept calls on this device»** kaliti bor. [E1]
Oʻchirilsa, qoʻngʻiroqlar boshqa qurilmalarda jiringlaydi — bu bildirishnoma emas, **marshrutlash**
sozlamasi. Qoʻngʻiroqlarning oʻzi — **M13**.

---

### M17-007 · Badge counter (oʻqilmaganlar hisoblagichi)
**Xavf:** T1 · **Holat:** DRAFT

`Badge counter` boʻlimida **uchta** sozlama bor: [E1]

| Sozlama | Ta’siri |
|---|---|
| **Include muted chats in unread count** | ovozi oʻchirilgan chatlar umumiy hisobga kiradimi |
| **Include muted chats in folder counters** | ular papka hisoblagichlariga kiradimi |
| **Count unread messages** | **xabarlar soni** sanaladimi yoki **chatlar soni** |

**Amaliy ma’no:** oxirgisi eng koʻp chalkashlik keltiradi — oʻchirilsa, belgida «3 ta chat»,
yoqilsa «127 ta xabar» koʻrinadi.

**Rasmiy manbalar:** — (E1) · **Bogʻliq:** M04 (papkalar), M19

---

### M17-008 · Tizim integratsiyasi: Windows bildirishnomalari va Focus rejimi †
**Xavf:** T2 · **Holat:** DRAFT

`System integration` boʻlimida ikkita kalit bor: [E1 · IMG-0002]

| Sozlama | Ma’nosi |
|---|---|
| **Use Windows notifications** | Telegramning oʻz oynachalari oʻrniga **Windows tizim bildirishnomalari** ishlatiladi (Action Center ga tushadi) |
| **Respect system Focus mode** | Windows **Focus / Diqqatni jamlash** rejimi yoqilganda Telegram unga **boʻysunadi** |

Bu — promptdagi **† «Windows focus rejimlari bilan oʻzaro ta’sir»** seedining javobi:
funksiya **mavjud** va alohida kalit bilan boshqariladi. [E1]

**Muhim bogʻliqlik:** «Use Windows notifications» yoqilsa, bildirishnomaning koʻrinishi,
joylashuvi va soni **Windows tomonidan** boshqariladi — ya’ni M17-009 dagi sozlamalar
ta’sir qilmasligi mumkin. Bu hujjatda tasdiqlanmagan → `NOT VERIFIED·E5`, sinab koʻrish kerak.

![Notifications and Sounds: Windows bildirishnomalari (1) va Focus rejimiga boʻysunish (2)](screenshots/17_system_integration_win_v7.4.6_001.png)

**Platformalar**

| | Windows | macOS/Linux | Android | iOS | Web |
|---|---|---|---|---|---|
| Mavjudligi | **AVAILABLE·E1** | NOT VERIFIED·E5 | — (mobil OS oʻzi boshqaradi) | — | NOT VERIFIED·E5 |

**Skrinshotlar:** IMG-0002 · **Rasmiy manbalar:** — (E1) · **Bogʻliq:** M19, M16-012

---

### M17-009 · Ekrandagi joyi va bir vaqtdagi soni
**Xavf:** T1 · **Holat:** DRAFT

- **Location on the screen** — monitor rasmi koʻrsatiladi va bildirishnoma **qaysi burchakda**
  chiqishi tanlanadi (toʻrt burchak). [E1]
- **Notifications count** — bir vaqtda nechta oynacha koʻrinishi: **1 dan 5 gacha**. [E1·LIM-046]

**Limitlar:** LIM-046 (1–5 ta bir vaqtda koʻrinadigan bildirishnoma)

**Rasmiy manbalar:** — (E1) · **Skrinshotlar:** IMG-0002

---

### M17-010 · Maxsus bildirishnoma tovushlari (Custom Notification Sounds)
**Xavf:** T2 · **Holat:** DRAFT

**Ilovada:** `Allow sound` va tovush balandligi koʻrindi (M17-001). Maxsus tovush tanlash
ekrani **ochilmadi** → Desktopdagi aniq yoʻl `NOT VERIFIED·E5`.

**Protokol tomonida (E2):** [E2|SRC-037]
- Tovush fayli serverga **yuklanadi** va saqlanadi; saqlangan tovushlar barcha qurilmalar
  orasida **sinxronlanadi** (boshqa qurilmada roʻyxat oʻzgarsa, ilova xabar oladi).
- **Mavjud ovozli xabarni** toʻgʻridan-toʻgʻri bildirishnoma tovushiga aylantirish mumkin —
  bunda server uni konvertatsiya qilib, yangi hujjat qaytaradi.
- Tovush **bitta chat uchun** yoki **chatlar toifasi uchun** belgilanadi.
- Platformalar uchun **alohida maydonlar** bor (iOS, Android va boshqalar) — ya’ni bitta
  akkauntda turli qurilmalarda turli tovush boʻlishi mumkin.
- Toʻrt xil qiymat: **standart tovush**, **tovushsiz**, **yuklangan tovush**, **tizim
  (lokal) tovushi**.

**Limitlar (hammasi server sozlamasi, aniq sonlar hujjatda yoʻq):** [E2|SRC-037]
- `ringtone_duration_max` — maksimal **davomiylik** (soniya) — LIM-043
- `ringtone_saved_count_max` — saqlash mumkin boʻlgan **tovushlar soni** — LIM-044
- `ringtone_size_max` — konvertatsiyadan keyingi maksimal **fayl hajmi** (bayt) — LIM-045

**Rasmiy manbalar:** SRC-037 · **Bogʻliq:** M09 (fayllar), M16

---

### M17-011 · Ovozi oʻchirilgan chatlar (Muted Chats)
**Xavf:** T2 · **Holat:** DRAFT

Chatni «ovozsiz» qilish — bildirishnoma qoidasining eng koʻp ishlatiladigan shakli.
Bu modulda uning **bildirishnomaga ta’siri** yoritiladi; chat roʻyxatidagi filtr va
tartiblash — **M04**.

**Uch joyda koʻrinadi:**
1. Chat turlari boʻyicha umumiy qoida (M17-003);
2. Alohida chat uchun **istisno** (M17-003);
3. **Badge counter** sozlamalari — ovozsiz chatlar hisobga kiradimi (M17-007). [E1]

**Protokol tomonida:** ovozsizlik va tovush sozlamalari **bitta usul** bilan yangilanadi —
ya’ni ular bir tizimning qismlari. [E2|SRC-037]

**Rasmiy manbalar:** SRC-037 · **Bogʻliq:** **M04**, M03

---

### M17-012 · Push bildirishnomalar qanday keladi (texnik asos)
**Xavf:** T0 · **Holat:** DRAFT

Ilova yopiq boʻlganda xabar **push** orqali keladi. Asosiy qoidalar: [E2|SRC-038]
- Qurilma serverda **roʻyxatdan oʻtkaziladi** (token turi va token bilan); hujjat bu soʻrovni
  **kamida 24 soatda bir marta** yoki ilova qayta ishga tushganda takrorlashni tavsiya qiladi; [E2|SRC-038·LIM-047]
- obunani bekor qilish uchun alohida usul bor;
- Apple (APNS) va Google (GCM/FCM) uchun sertifikat yoki kalit **ilova sozlamalarida** koʻrsatiladi;
- **«Simple push»** turi ham bor — u ochiq **UnifiedPush** kabi tizimlar bilan ishlaydi: server
  shunchaki «yangi narsa bor» signalini yuboradi, ilova esa MTProto orqali oʻzi yangilanishlarni
  oladi. [E2|SRC-038]

**Nega bu muhim?** «Simple push» modeli — **maxfiylikka eng yaxshi** variant: push xizmatiga
xabar mazmuni umuman bormaydi.

**Limitlar:** LIM-047 · **Rasmiy manbalar:** SRC-038 · **Bogʻliq:** M41, M44, M48

---

### M17-013 · Push shifrlash
**Xavf:** T0 · **Holat:** DRAFT

Push bildirishnomalar **shifrlanishi mumkin**: [E2|SRC-038]
- FCM va APNS VoIP uchun qurilma roʻyxatdan oʻtishda **maxfiy kalit** uzatiladi; payload
  **MTProto v2** bilan shifrlanadi;
- FCM payloadi JSON boʻlib, ichida base64url bilan kodlangan shifrlangan MTProto payloadi
  turadi;
- **Web push** uchun esa **P-256 egri chiziqli Diffie–Hellman** ishlatiladi.

**Amaliy xulosa:** toʻgʻri sozlangan mijozda Apple/Google serverlari bildirishnoma **mazmunini**
koʻrmaydi. Bu — M45 (tahdid modeli) uchun muhim fakt.

**Rasmiy manbalar:** SRC-038 · **Bogʻliq:** **M45**, M41

---

### M17-014 · Bildirishnoma tuzilmasi (loc_key, loc_args)
**Xavf:** T0 · **Holat:** DRAFT

Har bir push bildirishnomasi JSON obyekti boʻlib, asosiy maydonlari: [E2|SRC-038]
- **`loc_key`** — bildirishnoma **turi** (katta harfli satr, masalan matnli chat xabari);
- **`loc_args`** — shablonga qoʻyiladigan **argumentlar** (oʻqiladigan matn hosil qilish uchun);
- **`custom`** — qoʻshimcha ma’lumot;
- **`user_id`** — bildirishnoma **qaysi akkauntga** tegishli ekani (bir nechta akkaunt ishlab
  turganda muhim).

**Muhim nuans:** hujjatga koʻra, `loc_key`, `custom` va internet ulanishi **yetarli** —
ya’ni ilova bildirishnomani oʻzidagi ma’lumot asosida ham yasashi mumkin; `loc_args` faqat
foydalanuvchi yoki chat lokal keshda boʻlmaganda kerak boʻladi. [E2|SRC-038]

**Rasmiy manbalar:** SRC-038 · **Bogʻliq:** M01 (koʻp akkaunt), M41

---

### M17-015 · Xizmat bildirishnomalari (koʻrinmaydigan, lekin muhim)
**Xavf:** T0 · **Holat:** DRAFT

Ba’zi push xabarlari foydalanuvchiga **koʻrsatilmaydi** — ular ilovaning ichki holatini
yangilaydi. Hujjatda sanalganlari: [E2|SRC-038]

| Turi | Nima qiladi |
|---|---|
| `DC_UPDATE` | ma’lumot markazi (DC) manzilini yangilash |
| `MESSAGE_DELETED` | xabar oʻchirilgani |
| `READ_HISTORY`, `READ_REACTION`, `READ_STORIES` | oʻqilgan deb belgilash |
| `STORY_DELETED`, `STORY_NOTEXT`, `STORY_LIVE`, `STORY_HIDDEN_AUTHOR` | story hodisalari |
| `GEO_LIVE_PENDING` | jonli joylashuv holati |
| **`SESSION_REVOKE`** | **seans bekor qilingani** — xavfsizlik uchun muhim |
| `MESSAGE_MUTED` | ovozsiz chatdagi xabar |
| `MESSAGE_ANNOUNCEMENT` | xizmat e’loni |

**Xavfsizlik ma’nosi:** `SESSION_REVOKE` — seansingiz tugatilganda qurilma buni **darhol**
biladi; shuning uchun begona seansni tugatish tez ta’sir qiladi (M02, M45).

**Rasmiy manbalar:** SRC-038 · **Bogʻliq:** **M02**, **M45**, M12

---

### M17-016 · Mobil bildirishnomalar va rejalashtirish
**Xavf:** — · **Holat:** DRAFT · **Dalil darajasi: `NOT VERIFIED·E5`**

| Seed | Holat | Izoh |
|---|---|---|
| Mobile Notifications | `NOT VERIFIED·E5` | mobil ilovada koʻrilmagan; push texnikasi M17-012 da (E2), lekin UI boshqacha |
| Notification Scheduling | `NOT VERIFIED·E5` | Desktopda **topilmadi**; promptda ham «where supported» deb yozilgan |
| Desktopda maxsus tovush tanlash yoʻli | `NOT VERIFIED·E5` | ekran ochilmadi |
| Istisnolar roʻyxatining ichki koʻrinishi | `NOT VERIFIED·E5` | chat nomlari koʻrinadi, ataylab ochilmadi (H7) |

**Keyingi qadam:** mobil E1 (foydalanuvchi skrinshoti) yoki TG/faq.

**Rasmiy manbalar:** — · **Bogʻliq:** M22/M40

---

## Seed qoplamasi (section 15)
Private Chat / Group / Channel Notifications → M17-003 · Muted Chats → M17-011 →M04 ·
Custom Notification Sounds → M17-010 · Notification Exceptions → M17-003 · Desktop
Notifications → M17-001 + M17-008 · Mobile Notifications → M17-016 (`NOT VERIFIED`) ·
Notification Previews / Message Preview → M17-002 · Badge Counter → M17-007 ·
Notification Scheduling → M17-016 (`NOT VERIFIED`) · † Windows focus rejimlari → **M17-008 (E1 bilan tasdiqlandi)**.
**Qoʻshimcha topilgan:** reaksiya bildirishnomalari (M17-004), hodisalar (M17-005),
qoʻngʻiroq marshrutlash (M17-006), ekrandagi joy va son (M17-009), push shifrlash (M17-013),
bildirishnoma tuzilmasi (M17-014), xizmat bildirishnomalari va `SESSION_REVOKE` (M17-015).
