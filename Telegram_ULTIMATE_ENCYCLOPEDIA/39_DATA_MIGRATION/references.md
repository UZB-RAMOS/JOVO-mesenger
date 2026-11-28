# M39 — Manbalar va tekshiruv yozuvi

**Sana:** 2026-11-28 · **Modul:** M39 DATA MANAGEMENT & MIGRATION

---

## 1. VR-056 oldindan tekshiruvi

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module=M39` | **0** yozuv → LIM-212 dan boshlandi |
| `sources.csv` da M39 ni koʻrsatuvchi manba | **1** — **SRC-006** (`telegram.org/privacy`, M02/M03 yozgan) → **qayta ishlatildi** |
| `telegram.org/tos` | **SRC-017** allaqachon registrda (M10/M21) → **qayta ishlatildi**, takroriy SRC **yaratilmadi** |
| `api/takeout`, `api/import`, `api/channel`, `tos/eu-dsa` | registrda **yoʻq** edi → SRC-128 … SRC-131 |
| Takroriy limit tekshiruvi | **48 soat** (LIM-175, LIM-176) va **200 000** (LIM-001) allaqachon bor → **qayta ishlatildi**, yangisi yozilmadi |

---

## 2. Oʻqilgan manbalar (VR-053: hajm va oʻqilgan oraliq)

| SRC | URL | Hajmi | Qancha oʻqildi |
|---|---|---|---|
| **SRC-004** | `telegram.org/faq` | 133 187 belgi | **≈99,95 % verbatim** (ikki boʻshliq ≈66 belgi, ikkalasi havola ichida) |
| **SRC-006** | `telegram.org/privacy` | 41 357 belgi | **toʻliq** — lekin **oʻzbek tilida** (§6 ga qarang) |
| **SRC-017** | `telegram.org/tos` | 17 369 belgi | **koʻrinadigan matn** — **oʻzbekcha**; faqat DSA atamalari boʻyicha tekshirildi |
| **SRC-119** | `core.telegram.org/api` | 27 573 belgi | **toʻliq** (havolalarni topish uchun, VR-044) |
| **SRC-128** | `core.telegram.org/api/takeout` | 19 766 belgi | **toʻliq** |
| **SRC-129** | `core.telegram.org/api/import` | 7 377 belgi | **toʻliq** |
| **SRC-130** | `core.telegram.org/api/channel` | 23 707 belgi | **toʻliq** |
| **SRC-131** | `telegram.org/tos/eu-dsa` | 8 415 belgi | **toʻliq** |

---

## 3. Toʻrt qatlam jadvali (VR-061 ning kengaytmasi)

| Qatlam | Manba | Nimani **berdi** | Nimani **bermadi** |
|---|---|---|---|
| **Foydalanuvchi** | SRC-004 | akkaunt oʻchirish oqibatlari, 18 oy, raqam almashtirish, GDPR sarlavhasi | **eksport**, **import**, **tdata**, **supergruppaga oʻtish** |
| **Huquqiy** | SRC-006, SRC-017 | eksport **menyusi**, maʼlumot **joylashuvi**, 12 oy, oʻchirish oynalari | GDPR/DSA (oʻzbekcha matnda **yoʻq**) |
| **API** | SRC-128, SRC-129, SRC-130 | takeout bayroqlari, import oqimi, migratsiya metodi va markerlari | kutish muddati, import formati, **migratsiyada nima yoʻqolishi** |
| **Hudud** | SRC-131 | EU vakili, `@EURegulation`, 45 mln ostonasi, algoritm yoʻqligi | apellyatsiya tartibi, shaffoflik hisobotlari |

---

## 4. Tasdiqlangan asosiy da’volar (E2)

1. Eksport menyusi: «Sozlamalar > Kengaytirilgan sozlamalar > Telegram
   maʼlumotlarini eksport qilish»; avval **Desktop** oʻrnatiladi;
   **mobil varianti tasvirlanmagan**. [SRC-006]
2. `account.initTakeoutSession` bayroqlari va qoida: «must enable
   **exactly the data the user chose** to export»; `file_max_size`
   «always populated when `files` is populated». [SRC-128]
3. `message_megagroups` ni `message_chats` bilan **birga** — migratsiya
   qilingan supergruppalar uchun. [SRC-128]
4. `invokeWithTakeout` bilan **har soʻrov** oʻraladi;
   `invokeWithMessagesRange` — oraliq boʻyicha; bekor qilish —
   `finishTakeoutSession` **`success` bayrogʻisiz**. [SRC-128]
5. Takeout sahifalash: koʻp joyda **`limit=100`**; custom emoji «at most
   **100 IDs** per request»; xatolar `TAKEOUT_FILE_EMPTY`,
   `LOCATION_INVALID`, `VERSION_INVALID`, `LOCATION_NOT_AVAILABLE`,
   `FILE_REFERENCE_*`, `CHANNEL_PRIVATE`. [SRC-128]
6. Import oqimi: `checkHistoryImport` (**100 qator**) →
   `checkHistoryImportPeer` (`confirm_text`) → `initHistoryImport` →
   `uploadImportedMedia` → `startHistoryImport`; `imported` bayrogʻi. [SRC-129]
7. «**Typically**, history imports are allowed for private chats with a
   **mutual contact** or supergroups with **`change_info`**
   administrator rights.» [SRC-129]
8. Migratsiya: «To upgrade a basic group to a supergroup,
   **`messages.migrateChat`** can be used»; avtomatik trigger —
   **supergruppagagina xos amal**; natijada **ikki obyekt**;
   `messageActionChatMigrateTo`; `migrated_from_chat_id` va
   `migrated_from_max_id`; mijoz tarixlarni **birlashtiradi**. [SRC-130]
9. Egalik: `messages.editChatCreator` + «requires a valid **2FA
   password**»; `getFutureChatCreatorAfterLeave` — **7 kun**
   (kanal/supergruppa) yoki **darhol** (oddiy guruh). [SRC-130]
10. Chat turlari: oddiy guruh «**200 members** at max», supergruppa
    «up to **200,000**», kanal «**unlimited**», gigagroup
    `channels.convertToGigagroup` — **bir tomonlama**, taklif qilib
    boʻlmaydi. [SRC-130]
11. Akkaunt oʻchirish: «permanently removes all your messages and
    contacts»; «**orphaned** … admins **retain their rights**»;
    «**cannot be undone**»; kod «**via Telegram, not SMS**»;
    «their **copy** of the messages»; «you will appear as a **new
    user**»; «People, who have your phone number … **will be
    notified**». [SRC-004]
12. Faolsizlik: «at least **18 months**» (FAQ) va «kamida **18 oy**»
    (10.4), muddat **Sozlamalarda** oʻzgartiriladi. [SRC-004, SRC-006]
13. Metamaʼlumot: «maksimal **12 oy**» (5.2). [SRC-006]
14. Joylashuv: Oʻzbekistondan roʻyxatdan oʻtganlar maʼlumoti
    **Niderlandiyada** (4.1); kalitlar «**turli yurisdiksiya
    hududlarida**» (3.3.1). [SRC-006]
15. Huquqlar: nusxa soʻrash va **boshqa nazoratchiga oʻtkazish** (9.1);
    amalda **12-banddagi** eksport. [SRC-006]
16. EU DSA: **EDSR** «representative pursuant to **Article 13**»;
    **`@EURegulation`** «single point of contact»;
    `telegram.org/dsa-report`; «We may have to **dismiss your
    report**»; «does **not** use content recommendation algorithms»;
    «As of **August 2026** … **significantly fewer than 45 million**». [SRC-131]
17. Raqam almashtirish «keep **everything** … **all your Secret Chats on
    all devices**»; log out — bulut xabarlari **qoladi**, Maxfiy chatlar
    **yoʻqoladi**. [SRC-004]

---

## 5. `NOT VERIFIED` — qidirilgan atamalar bilan (VR-059)

| № | Band | Qidirilgan atamalar | Qayerda | Natija |
|---|---|---|---|---|
| 1 | Takeout **kutish muddati** | `TAKEOUT_INIT_DELAY` · wait · retry · delay | SRC-128 (toʻliq) | **eslatilmagan** |
| 2 | Import **formati**, **ilovalar** | format · WhatsApp · app · JSON · HTML | SRC-129 (toʻliq) | «foreign chat apps» dan boshqa **hech narsa** |
| 3 | Migratsiyada **yoʻqolish** | lost · kept · preserved · members · admins · invite link | SRC-130 (toʻliq) | **bitta jumla ham yoʻq** |
| 4 | Egalik: **xato kodlari**, qoʻshimcha shartlar | error · recent login · account age | SRC-130 (toʻliq) | **berilmagan** |
| 5 | Maxfiylik siyosatining **inglizcha** matni | `?setln=en` | SRC-006 | **ishlamadi** (§6.2) |
| 6 | DSA **apellyatsiya tartibi** | appeal · redress · complaint procedure | SRC-131 (toʻliq) | faqat «we will lift or update» |

**FAQ dagi manfiy natijalar** (99,95 % verbatim matnda qidirildi):
`export` · `import` · `tdata` · `retention` · `supergroup` (chat
maʼnosida) · `deleted forever` — **topilmadi**. [SRC-004]

---

## 6. Ikki metodologik xulosa

### 6.1 Yangi qatlam turi — **til va hudud** (VR-066)
Avval qatlam **manba turi** boʻyicha boʻlingan edi (FAQ ↔ API ↔ sxema),
M37 da esa **maydon ↔ tavsif** farqi qoʻshilgan edi (VR-062). Bu
modulda **uchinchi** tur ochildi:

| Savol | Oʻzbekcha sahifa | Inglizcha FAQ | Alohida sahifa |
|---|---|---|---|
| GDPR | **yoʻq** | **bor** (sarlavha + sana) | — |
| DSA | **yoʻq** | **yoʻq** | **bor** (`tos/eu-dsa`) |

> **Qoida:** «hujjatda yoʻq» xulosasiga **qaysi til** va **qaysi hudud**
> sahifasi ekani **qoʻshiladi**. Aks holda bir xil savolga ikki xil
> javob **koʻrinmay qoladi**.

### 6.2 Manbaning **tili tanlanmadi** — halol qayd
`telegram.org/privacy` **oʻzbekcha** qaytdi (41 357 belgi) va sahifaning
oʻz «English» havolasi (`?setln=en`) **bayt-bayt bir xil** oʻzbekcha
matnni qaytardi.

**Oqibati:** bu moduldagi Maxfiylik siyosati iqtiboslari **oʻzbekcha**,
va **inglizcha rasmiy matn tekshirilmagan**. Agar tarjima bilan asl
matn orasida farq boʻlsa — **hozircha aniqlanmagan** (5-band).
Bu **H15** talabi: tekshirilmagan narsa tekshirilgan deb koʻrsatilmaydi.

---

## 7. Oʻqilmagan / kuzatilmagan narsalar (halol roʻyxat)

- **`telegram.org/tos/eu`** — EU DSA sahifasi oʻzini uning **qismi**
  deb ataydi, lekin bu sahifa **oʻqilmadi**.
- **`telegram.org/deactivate`** — FAQ va Maxfiylik siyosati havola
  qiladi; VR-057 da u **302** bilan `my.telegram.org/delete` ga
  ketishi aniqlangan edi (SRC-005). Bu modulda **qayta ochilmadi**.
- **`telegram.org/dsa-report`** — DSA sahifasi havola qiladi, **ochilmadi**.
- **Eksport interfeysi** (Desktop oynasi) — **koʻrilmadi** (O-09; eksport
  **T2**). Shuning uchun format (HTML/JSON), sana oraligʻi va media
  chegarasi **yozilmadi** — ular **1-mashq** bilan yopiladi.
- **`tdata`** — **ataylab** ochilmadi, roʻyxatlanmadi (**H1**).
- **Skrinshot yoʻq:** eksport oynasi chat nomlarini koʻrsatadi (H7),
  eksportning oʻzi esa T2.

---

## 8. Manbalar roʻyxati

| SRC | URL | Nima uchun |
|---|---|---|
| SRC-004 | `https://telegram.org/faq` | akkaunt oʻchirish, 18 oy, raqam almashtirish, GDPR |
| SRC-006 | `https://telegram.org/privacy` | eksport menyusi, saqlash muddatlari, joylashuv, huquqlar |
| SRC-017 | `https://telegram.org/tos` | DSA atamalarining **yoʻqligi** |
| SRC-119 | `https://core.telegram.org/api` | indeks (VR-044) |
| SRC-128 | `https://core.telegram.org/api/takeout` | eksport mexanikasi |
| SRC-129 | `https://core.telegram.org/api/import` | import oqimi |
| SRC-130 | `https://core.telegram.org/api/channel` | migratsiya va egalik |
| SRC-131 | `https://telegram.org/tos/eu-dsa` | EU vakili va shikoyat yoʻli |

**Limitlar:** LIM-212 (18 oy) · LIM-213 (12 oy) · LIM-214 (import 100
qator) · LIM-215 (takeout 100) · LIM-216 (oddiy guruh 200) ·
LIM-217 (egalik 7 kun) · LIM-218 (45 mln ostonasi) ·
**qayta ishlatilgan:** LIM-001, LIM-175, LIM-176.
