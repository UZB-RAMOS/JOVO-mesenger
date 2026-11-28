# M25 — LIMITS & RESTRICTIONS · limitlar registri

**Generatsiya sanasi:** 2026-11-28 · **Manba:** ASSETS/limits.csv (223 yozuv)
**Generator:** _SYSTEM/tools/generate_limits_module.ps1 · **Manbalar:** SRC-004, SRC-006, SRC-007, SRC-009, SRC-010, SRC-011, SRC-013, SRC-019, SRC-023, SRC-024, SRC-025, SRC-026, SRC-027, SRC-028, SRC-029, SRC-031, SRC-032, SRC-033, SRC-036, SRC-037, SRC-038, SRC-040, SRC-041, SRC-052, SRC-053, SRC-054, SRC-056, SRC-057, SRC-059, SRC-063, SRC-064, SRC-065, SRC-066, SRC-071, SRC-072, SRC-073, SRC-074, SRC-075, SRC-076, SRC-079, SRC-081, SRC-087, SRC-088, SRC-090, SRC-093, SRC-096, SRC-097, SRC-098, SRC-099, SRC-100, SRC-101, SRC-103, SRC-104, SRC-105, SRC-106, SRC-108, SRC-112, SRC-113, SRC-114, SRC-115, SRC-116, SRC-122, SRC-124, SRC-126, SRC-127, SRC-128, SRC-129, SRC-130, SRC-131, SRC-132

> **Modulning qoidasi (section 15).** Bu modul **generatsiya qilinadi**: bu yerda
> qoʻlda fakt yozilmaydi. Har bir qator `ASSETS/limits.csv` dan keladi va oʻz
> dalil darajasi hamda manbasini saqlaydi. Registr oʻzgarsa, skript qayta ishga
> tushiriladi va bu fayl **toʻliq** yangilanadi.
>
> Shuning uchun bu faylni **qoʻlda tahrirlamang** — tahrir keyingi generatsiyada
> yoʻqoladi. Tuzatish **registrda** qilinadi.

---

### M25-001 · Registr qanday oʻqiladi

Har bir limit yozuvi quyidagi maydonlarga ega:

| Maydon | Ma’nosi |
|---|---|
| `lim_id` | barqaror identifikator (boshqa modullar shu id ga havola qiladi) |
| `subject` | nima cheklanadi |
| `value` / `unit` | qiymat va oʻlchov birligi |
| `applies_to` | aynan nimaga tegishli (kontekst) |
| `plan` | `all` / `free` / `premium` / `business` |
| `platform` | `all` yoki aniq platforma (masalan `windows`) |
| `src_id` / `evidence` | manba va dalil darajasi (E1…E6) |
| `module` | uy moduli — toʻliq tushuntirish shu yerda |

**Qiymatning uch koʻrinishi bor va ularni aralashtirmaslik kerak:**

1. **Aniq son** (masalan `512`, `2 GB`, `24000`) — rasmiy hujjatda soʻzma-soʻz.
2. **Server sozlamasi** (`config:…` yoki `appConfig:…`) — chegaraning **borligi**
   hujjatlangan, lekin **soni** mijozga server konfiguratsiyasi bilan beriladi.
   Bunday yozuvlarda son `NOT VERIFIED`.
3. **Diapazon yoki tavsif** (`1-5`, `-100..100`, `5-7`) — hujjatda shunday berilgan.

**Bogʻliq:** har bir qatorning uy moduli; metodologiya — section 5 (dalil darajalari)

---

### M25-002 · Registr statistikasi (2026-11-28)

| Koʻrsatkich | Qiymat |
|---|---|
| Jami yozuv | **223** |
| Aniq son bilan | **175** |
| Server sozlamasi (kalit bilan) | **48**  |
| - shundan hujjatdagi **standart** qiymati bor | **38** |
| - standart obyektda topilmadi | **2** |
| E2 (rasmiy hujjat) | 219 |
| E1 (ilovada kuzatilgan) | 3 |
| E6 (eskirgan hujjat) | 1 |
| Turli manba | 70 |
| Qamrab olingan modul | 34 |

**Eng muhim xulosa:** registrning **ta’sirli qismi** aniq son **emas** — chegaraning
borligi hujjatlangan, soni esa serverdan keladi. Shuning uchun «Telegramda limit
X ga teng» degan har qanday da’vo **sanasi va manbasi** bilan berilishi kerak.

---

### M25-003 · Server sozlamasidagi chegaralar (48 ta)

Bu qatorlarda **jonli son yoʻq** — hujjat konfiguratsiya **kalitini** beradi.
Mijoz uni `help.getConfig` / `help.getAppConfig` orqali oladi, shuning uchun
qiymat vaqt oʻtishi va hisob turiga qarab **oʻzgaradi**.

**Lekin standart qiymat bor (O-10, VR-046):** `api/config` sahifasi **standart
(default) obyektni** ham beradi — kalit ishlash vaqtida mavjud boʻlmasa, shu qiymat
ishlatiladi. Quyidagi **Standart** ustuni aynan shu qiymat; u **jonli server
qiymati emas** va **narx kafolati emas**.

| LIM | Nima cheklanadi | Konfiguratsiya kaliti | Standart (SRC-087) | Reja | Uy moduli | Manba |
|---|---|---|---|---|---|---|
| LIM-017 | Quick reply shortcuts per account | `appConfig:quick_replies_limit` | 100 | business | M11 | SRC-019 |
| LIM-018 | Messages per quick reply shortcut | `appConfig:quick_reply_messages_limit` | 20 | business | M11 | SRC-019 |
| LIM-019 | Active story slots | `config:story_expiring_limit` | story_expiring_limit_default=1 va _premium=100 | all | M12 | SRC-023 |
| LIM-020 | Stories pinned to top of profile | `config:stories_pinned_to_top_count_max` | 3 | all | M12 | SRC-023 |
| LIM-021 | Story viewers list retention (non-Premium) | `config:story_viewers_expire_period` | 86400 | free | M12 | SRC-023 |
| LIM-022 | Suggested reaction media areas per story | `config:stories_suggested_reactions_limit` | stories_suggested_reactions_limit_default=1 va _premium=5 | all | M12 | SRC-023 |
| LIM-023 | In-call message length | `config:group_call_message_length_limit` | 128 | all | M13 | SRC-026 |
| LIM-024 | In-call message overlay lifetime | `config:group_call_message_ttl` | 10 | all | M13 | SRC-026 |
| LIM-025 | Paid live story comment maximum | `config:stars_groupcall_message_amount_max` | 35000 | all | M13 | SRC-026 |
| LIM-035 | Favorite stickersets | `config:stickers_faved_limit` | stickers_faved_limit_default=5 va _premium=10 | free+premium | M14 | SRC-027 |
| LIM-036 | Recent stickers | `config:stickers_recent_limit` | **topilmadi** | all | M14 | SRC-027 |
| LIM-039 | Free global post searches | `config:daily free slots` | **topilmadi** | premium | M15 | SRC-031 |
| LIM-043 | Custom ringtone duration | `config:ringtone_duration_max` | 5 | all | M17 | SRC-037 |
| LIM-044 | Saved ringtones | `config:ringtone_saved_count_max` | 100 | all | M17 | SRC-037 |
| LIM-045 | Ringtone file size | `config:ringtone_size_max` | 307200 | all | M17 | SRC-037 |
| LIM-054 | Free transcriptions per week | `config:transcribe_audio_trial_weekly_number` | 0 | free | M22 | SRC-056 |
| LIM-055 | Free transcription max duration | `config:transcribe_audio_trial_duration_max` | 300 | free | M22 | SRC-056 |
| LIM-066 | Reactions per message per user | `appConfig:reactions_user_max_default` | reactions_user_max_default=1 va _premium=3 | free | M26 | SRC-063 |
| LIM-067 | Unique reactions per message | `appConfig:reactions_uniq_max` | 11 | all | M26 | SRC-063 |
| LIM-068 | Reactions allowed in a chat set | `appConfig:reactions_in_chat_max` | 100 | all | M26 | SRC-063 |
| LIM-069 | Paid reactions per post | `appConfig:stars_paid_reaction_amount_max` | 10000 | all | M26 | SRC-063 |
| LIM-070 | Countries per country-restricted poll | `appConfig:poll_countries_max` | 12 | all | M26 | SRC-064 |
| LIM-071 | Window to delete an own added poll answer | `appConfig:poll_answer_delete_period` | 300 | all | M26 | SRC-064 |
| LIM-072 | Items per checklist | `appConfig:todo_items_max` | 30 | premium | M26 | SRC-066 |
| LIM-073 | Checklist title length | `appConfig:todo_title_length_max` | 255 | premium | M26 | SRC-066 |
| LIM-074 | Checklist item length | `appConfig:todo_item_length_max` | 200 | premium | M26 | SRC-066 |
| LIM-081 | Maximum price of one paid message | `appConfig:stars_paid_message_amount_max` | 35000 | all | M27 | SRC-074 |
| LIM-082 | Maximum price of one paid post | `appConfig:stars_paid_post_amount_max` | 25000 | all | M27 | SRC-073 |
| LIM-083 | Maximum star subscription price | `appConfig:stars_subscription_amount_max` | 10000 | all | M27 | SRC-075 |
| LIM-084 | Minimum balance for revenue withdrawal | `appConfig:stars_revenue_withdrawal_min` | 1000 | all | M27 | SRC-071 |
| LIM-085 | Maximum stars per withdrawal | `appConfig:stars_revenue_withdrawal_max` | 25000000 | all | M27 | SRC-071 |
| LIM-086 | Purchase price of 1000 stars in USD | `appConfig:stars_usd_sell_rate_x1000` | 1410 | all | M27 | SRC-071 |
| LIM-087 | Withdrawal value of 1000 stars in USD | `appConfig:stars_usd_withdraw_rate_x1000` | 1300 | all | M27 | SRC-071 |
| LIM-091 | Gift conversion window | `appConfig:stargifts_convert_period_max` | 604800 | all | M28 | SRC-079 |
| LIM-092 | Gift message length | `appConfig:stargifts_message_length_max` | 128 | all | M28 | SRC-079 |
| LIM-093 | Gifts pinned to a profile | `appConfig:stargifts_pinned_to_top_limit` | 6 | all | M28 | SRC-079 |
| LIM-094 | Minimum resale price in stars | `appConfig:stars_stargift_resale_amount_min` | 125 | all | M28 | SRC-079 |
| LIM-095 | Maximum resale price in stars | `appConfig:stars_stargift_resale_amount_max` | 100000 | all | M28 | SRC-079 |
| LIM-096 | Resale commission in stars | `appConfig:stars_stargift_resale_commission_permille` | 800 | all | M28 | SRC-079 |
| LIM-097 | Resale commission in TON | `appConfig:ton_stargift_resale_commission_permille` | 900 promille = 90% sotuvchiga | all | M28 | SRC-079 |
| LIM-189 | Minimum age to view sensitive content | `config:verify_age_min` | — | all | M35 | SRC-108 |
| LIM-197 | Contact note length | `config:contact_note_length_limit` | — | all | M36 | SRC-032 |
| LIM-203 | Saved GIFs limit | `appConfig:saved_gifs_limit_default / saved_gifs_limit_premium` | — | free and premium | M37 | SRC-114 |
| LIM-206 | Antispam minimum group size | `appConfig:telegram_antispam_group_size_min` | — | all | M38 | SRC-124 |
| LIM-207 | Telegram Antispam bot id | `appConfig:telegram_antispam_user_id` | — | all | M38 | SRC-124 |
| LIM-209 | Fact-check text length | `appConfig:factcheck_length_limit` | — | all | M38 | SRC-126 |
| LIM-210 | No-forwards request expiry | `appConfig:no_forwards_request_expire_period` | — | all | M38 | SRC-122 |
| LIM-211 | Similar channels shown | `appConfig:recommended_channels_limit_default / recommended_channels_limit_premium` | — | free and premium | M38 | SRC-127 |

**Amaliy ma’nosi:** bu chegaralarni **sinab** bilib olish mumkin (ilova chegaraga
yetganda aniq xabar beradi), lekin **hujjatdan** aniq sonni olish mumkin emas.
Mashqlar orqali topilgan sonlar registrga **sana bilan** yoziladi.

---

### M25-004 · Rejaga bogʻliq chegaralar (free / premium / business)

**$plan** — 5 yozuv:

| LIM | Nima | Qiymat | Uy moduli |
|---|---|---|---|
| LIM-008 | File upload size | 2 GB | M09 |
| LIM-021 | Story viewers list retention (non-Premium) | server sozlamasi | M12 |
| LIM-054 | Free transcriptions per week | server sozlamasi | M22 |
| LIM-055 | Free transcription max duration | server sozlamasi | M22 |
| LIM-066 | Reactions per message per user | server sozlamasi | M26 |

**$plan** — 8 yozuv:

| LIM | Nima | Qiymat | Uy moduli |
|---|---|---|---|
| LIM-009 | File upload size | 4 GB | M09 |
| LIM-039 | Free global post searches | server sozlamasi | M15 |
| LIM-056 | Real-time translation detection threshold | 8 messages | M33 |
| LIM-057 | Real-time translation detection rate | 35 percent | M33 |
| LIM-058 | Real-time translation foreign-language share | 65 percent | M33 |
| LIM-072 | Items per checklist | server sozlamasi | M26 |
| LIM-073 | Checklist title length | server sozlamasi | M26 |
| LIM-074 | Checklist item length | server sozlamasi | M26 |

**$plan** — 4 yozuv:

| LIM | Nima | Qiymat | Uy moduli |
|---|---|---|---|
| LIM-015 | Business opening-hours intervals | 28 intervals | M11 |
| LIM-016 | Business address length | 96 UTF-8 characters | M11 |
| LIM-017 | Quick reply shortcuts per account | server sozlamasi | M11 |
| LIM-018 | Messages per quick reply shortcut | server sozlamasi | M11 |

**$plan** — 1 yozuv:

| LIM | Nima | Qiymat | Uy moduli |
|---|---|---|---|
| LIM-035 | Favorite stickersets | server sozlamasi | M14 |

Qolgan yozuvlar `all` — reja turidan qat’i nazar amal qiladi.

**Bogʻliq:** M10 (Premium), M11 (Business)

---

### M25-005 · Telegram Premium (→M10)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-012 | Pinned chats retained after a Premium lapse | 5 | chats | pinned chats once Premium ends | premium-lapse | [E2 · SRC-011] |
| LIM-013 | Bio characters retained after a Premium lapse | 70 | characters | profile bio once Premium ends | premium-lapse | [E2 · SRC-011] |
| LIM-014 | Public usernames threshold after a Premium lapse | 10 | usernames | creating new public usernames once Premium ends | premium-lapse | [E2 · SRC-011] |

**Izohlar:**
- **LIM-012:** RT-B2 CORRECTION (VR-060): the source states only that your first 5 pinned chats remain and additional ones are unpinned. The FREE limit is not stated on faq_premium. The PREMIUM figure (10 pinned chats) is on telegram.org/faq (SRC-004), not here - see VR-060
- **LIM-013:** RT-B2 CORRECTION (VR-060): the source states only that the first 70 characters remain visible and the rest are hidden until resubscribing. Neither a free nor a Premium bio length is stated on any fetched page
- **LIM-014:** RT-B2 CORRECTION (VR-060): the source states only that you cannot create new public usernames unless you own fewer than 10. Neither a free nor a Premium username count is stated on any fetched page

**Toʻliq tushuntirish:** modul **M10**

---

### M25-006 · Telegram Business (→M11)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-015 | Business opening-hours intervals | 28 | intervals | business work hours | business | [E2 · SRC-019] |
| LIM-016 | Business address length | 96 | UTF-8 characters | business location address | business | [E2 · SRC-019] |
| LIM-017 | Quick reply shortcuts per account | `appConfig:quick_replies_limit` | shortcuts | quick replies | business | [E2 · SRC-019] |
| LIM-018 | Messages per quick reply shortcut | `appConfig:quick_reply_messages_limit` | messages | quick reply | business | [E2 · SRC-019] |

**Izohlar:**
- **LIM-015:** verbatim: list of time intervals (max 28)
- **LIM-016:** verbatim: max 96 UTF-8 chars; mandatory when setting location
- **LIM-017:** server-configured value; exceeding returns 400 QUICK_REPLIES_TOO_MUCH - numeric value NOT VERIFIED; hujjatdagi standart: 100 (SRC-087)
- **LIM-018:** server-configured value; exceeding returns 400 REPLY_MESSAGES_TOO_MUCH - numeric value NOT VERIFIED; hujjatdagi standart: 20 (SRC-087)

**Toʻliq tushuntirish:** modul **M11**

---

### M25-007 · Guruhlar (→M05)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-001 | Group members max | 200000 | members | group | all | [E2 · SRC-004] |

**Izohlar:**
- **LIM-001:** verbatim FAQ (What is Telegram / Who is Telegram for)

**Toʻliq tushuntirish:** modul **M05**

---

### M25-008 · Kanallar (→M06)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-002 | Channel subscribers | unlimited | subscribers | channel | all | [E2 · SRC-007] |
| LIM-003 | Channel owner manual invites | 200 | subscribers | channel | all | [E2 · SRC-007] |

**Izohlar:**
- **LIM-002:** verbatim: unlimited subscribers
- **LIM-003:** owner can manually invite only first 200 subscribers (not a cap)

**Toʻliq tushuntirish:** modul **M06**

---

### M25-009 · Xabarlar (→M03)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-175 | Window to delete a message for all participants | 48 | hours | cloud chats in general | all | [E2 · SRC-006] |
| LIM-176 | Admin-log retention of deleted or edited originals | 48 | hours | supergroups and channels | all | [E2 · SRC-006] |

**Izohlar:**
- **LIM-175:** privacy section 10.2 second bullet. SCOPE CAUTION (VR-058): the same section's third bullet says one-on-one chats have NO time limit since version 5.5, and one-on-one chats are a subset of cloud chats. The page does not state whether this 48-hour window still applies to one-on-one chats; the project treats the more specific bullet as governing
- **LIM-176:** privacy section 10.2 fourth bullet. This is RETENTION for the admin log, NOT a deletion or edit window - the figure is often confused with LIM-175

**Toʻliq tushuntirish:** modul **M03**

---

### M25-010 · Fayllar va bulut (→M09)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-008 | File upload size | 2 | GB | single file | free | [E2 · SRC-004] |
| LIM-009 | File upload size | 4 | GB | single file | premium | [E2 · SRC-004] |
| LIM-010 | GIFs retained after a Premium lapse | 200 | gifs | saved gifs once Premium ends | premium-lapse | [E2 · SRC-011] |
| LIM-011 | Device local footprint | 100 | MB | app on device | all | [E2 · SRC-004] |

**Izohlar:**
- **LIM-008:** verbatim up to 2 GB each
- **LIM-009:** verbatim 4 GB each with Premium
- **LIM-010:** RT-B2 CORRECTION (VR-060): the source states only a POST-LAPSE threshold - any GIFs past 200 will be hidden. It does NOT state a free-tier limit of 200, and no fetched page gives a Premium GIF figure. The free limit itself is NOT VERIFIED
- **LIM-011:** verbatim less than 100 MB on device

**Toʻliq tushuntirish:** modul **M09**

---

### M25-011 · Storylar (→M12)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-019 | Active story slots | `config:story_expiring_limit` | stories | active stories per peer | all | [E2 · SRC-023] |
| LIM-020 | Stories pinned to top of profile | `config:stories_pinned_to_top_count_max` | stories | profile top | all | [E2 · SRC-023] |
| LIM-021 | Story viewers list retention (non-Premium) | `config:story_viewers_expire_period` | seconds | after story expiry | free | [E2 · SRC-023] |
| LIM-022 | Suggested reaction media areas per story | `config:stories_suggested_reactions_limit` | areas | one story | all | [E2 · SRC-023] |

**Izohlar:**
- **LIM-019:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: story_expiring_limit_default=1 va _premium=100 (SRC-087)
- **LIM-020:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 3 (SRC-087)
- **LIM-021:** full list always available to Premium only; hujjatdagi standart: 86400 (1 kun) (SRC-087)
- **LIM-022:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: stories_suggested_reactions_limit_default=1 va _premium=5 (SRC-087)

**Toʻliq tushuntirish:** modul **M12**

---

### M25-012 · Qoʻngʻiroqlar (→M13)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-023 | In-call message length | `config:group_call_message_length_limit` | UTF-8 characters | group call message | all | [E2 · SRC-026] |
| LIM-024 | In-call message overlay lifetime | `config:group_call_message_ttl` | seconds | message overlay in call panel | all | [E2 · SRC-026] |
| LIM-025 | Paid live story comment maximum | `config:stars_groupcall_message_amount_max` | stars | one paid comment | all | [E2 · SRC-026] |
| LIM-026 | Voice data chunk size | 1 | KB | one encrypted voice packet | all | [E6 · SRC-025] |
| LIM-027 | Call key verification emoji table | 333 | emoji | key verification fingerprint | all | [E2 · SRC-033] |
| LIM-028 | Diffie-Hellman prime size | 2048 | bits | call key exchange | all | [E2 · SRC-024] |

**Izohlar:**
- **LIM-023:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 128 (SRC-087)
- **LIM-024:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 10 (SRC-087)
- **LIM-025:** minimum is set by the story owner; maximum is server-configured; hujjatdagi standart: 35000 (SRC-087)
- **LIM-026:** from the legacy pre-7.0 document; not restated in the current one
- **LIM-027:** CORRECTED 2026-11-25 (red-team RT-08): figure is in E2E Group Calls not video-calls; four emoji shown; legacy voice-calls page also states 333 (E6)
- **LIM-028:** client must verify it is a safe prime

**Toʻliq tushuntirish:** modul **M13**

---

### M25-013 · Stikerlar va emoji (→M14)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-029 | Sticker side length | 512 | pixels | one side exactly; other side 512 or less | all | [E2 · SRC-028] |
| LIM-030 | Custom emoji resolution | 100x100 | pixels | custom emoji | all | [E2 · SRC-028] |
| LIM-031 | Animated sticker canvas | 512x512 | pixels | TGS canvas | all | [E2 · SRC-028] |
| LIM-032 | Sticker animation/video duration | 3 | seconds | animated and video stickers | all | [E2 · SRC-028] |
| LIM-033 | Sticker animation frame rate | 60 | FPS | TGS animation | all | [E2 · SRC-028] |
| LIM-034 | TGS typical file size | 30 | KB | TGS file | all | [E2 · SRC-028] |
| LIM-035 | Favorite stickersets | `config:stickers_faved_limit` | stickersets | favorites | free+premium | [E2 · SRC-027] |
| LIM-036 | Recent stickers | `config:stickers_recent_limit` | stickers | recent list | all | [E2 · SRC-027] |
| LIM-037 | Emoji translation-platform URL validity | 30 | seconds | login URL | all | [E2 · SRC-029] |

**Izohlar:**
- **LIM-029:** applies to static animated and video stickers
- **LIM-030:** must be exact
- **LIM-031:** verbatim: the canvas size must be 512x512 pixels
- **LIM-032:** must not exceed
- **LIM-033:** smooth 60 FPS animations
- **LIM-034:** descriptive ("less than 30 KB") - not stated as a hard cap
- **LIM-035:** separate higher limit for Premium (stickers_faved_limit_premium); numeric value NOT VERIFIED; hujjatdagi standart: stickers_faved_limit_default=5 va _premium=10 (SRC-087)
- **LIM-036:** server-configured; numeric value NOT VERIFIED; api/config standart obyektida bu kalit TOPILMADI (2026-11-26) - NOT VERIFIED boʻlib qoladi
- **LIM-037:** URL valid for 30 seconds after generation

**Toʻliq tushuntirish:** modul **M14**

---

### M25-014 · Qidiruv (→M15)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-038 | Phone number resolution rate | 1 | call per 3 seconds | contacts.resolvePhone | all | [E2 · SRC-032] |
| LIM-039 | Free global post searches | `config:daily free slots` | searches per day | global post search | premium | [E2 · SRC-031] |
| LIM-040 | Messages per peer in global search results | 1 | message | Chats tab result row | all | [E2 · SRC-031] |

**Izohlar:**
- **LIM-038:** client-side ratelimiting/debounce required by the docs
- **LIM-039:** Premium users get a free daily amount then each search costs stars; numeric value NOT VERIFIED; DIQQAT: config:daily free slots - haqiqiy kalit nomi emas - loyihada qoʻyilgan oʻrinbosar; api/config standart obyektida mos kalit TOPILMADI (2026-11-26)
- **LIM-040:** max one message per peer

**Toʻliq tushuntirish:** modul **M15**

---

### M25-015 · Koʻrinish va sozlamalar (→M16)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-041 | Wallpaper blur preprocessing | 450x450 | pixels | blurred image wallpaper | all | [E2 · SRC-036] |
| LIM-042 | Wallpaper pattern intensity | -100..100 | value | pattern wallpaper | all | [E2 · SRC-036] |

**Izohlar:**
- **LIM-041:** downscaled to fit 450x450 then box-blurred with radius 12
- **LIM-042:** negative values invert the pattern over the fill

**Toʻliq tushuntirish:** modul **M16**

---

### M25-016 · Bildirishnomalar (→M17)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-043 | Custom ringtone duration | `config:ringtone_duration_max` | seconds | uploaded notification sound | all | [E2 · SRC-037] |
| LIM-044 | Saved ringtones | `config:ringtone_saved_count_max` | ringtones | saved notification sounds | all | [E2 · SRC-037] |
| LIM-045 | Ringtone file size | `config:ringtone_size_max` | bytes | uploaded notification sound | all | [E2 · SRC-037] |
| LIM-046 | Simultaneous desktop notifications | 1-5 | popups | notifications shown at once | all | [E1 · ilovada kuzatilgan] |
| LIM-047 | Device re-registration interval | 24 | hours | push device token | all | [E2 · SRC-038] |

**Izohlar:**
- **LIM-043:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 5 (SRC-087)
- **LIM-044:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 100 (SRC-087)
- **LIM-045:** post-conversion size; numeric value NOT VERIFIED; hujjatdagi standart: 307200 (300 KB) (SRC-087)
- **LIM-046:** Notifications count selector observed in Telegram Desktop 7.4.6
- **LIM-047:** docs recommend repeating account.registerDevice at least once every 24 hours

**Toʻliq tushuntirish:** modul **M17**

---

### M25-017 · Tarmoq va ma’lumot markazlari (→M18)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-048 | DC redirection concentration | 95 | percent | redirects during auth | all | [E2 · SRC-040] |

**Izohlar:**
- **LIM-048:** verbatim: 95% of all redirection cases occur when invoking auth.sendCode

**Toʻliq tushuntirish:** modul **M18**

---

### M25-018 · Telegram Desktop (→M19)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-049 | Account slots in keyboard shortcuts | 6 | accounts | Telegram Desktop shortcut list | all | [E1 · ilovada kuzatilgan] |
| LIM-050 | Pinned-chat shortcuts | 8 | chats | Ctrl+1..Ctrl+8 | all | [E1 · ilovada kuzatilgan] |

**Izohlar:**
- **LIM-049:** Account #1 to #6 rows observed in 7.4.6; real account cap NOT VERIFIED
- **LIM-050:** same keys serve folders when folders exist

**Toʻliq tushuntirish:** modul **M19**

---

### M25-019 · Ishlab chiquvchi platformasi (→M21)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-051 | Gateway verification code price | 0.01 | USD | one delivered code | all | [E2 · SRC-054] |
| LIM-052 | SMS cost comparison | 50 | times more | SMS vs Gateway code | all | [E2 · SRC-054] |
| LIM-053 | Bots per TDLib instance | 24000 | active bots | one TDLib instance in Bot API | all | [E2 · SRC-053] |

**Izohlar:**
- **LIM-051:** marketing page figure; re-check per section 5.5
- **LIM-052:** verbatim: SMS verification can cost up to 50 times more per code
- **LIM-053:** verbatim: In the Telegram Bot API, each TDLib instance handles more than 24,000 active bots simultaneously (the page writes 24,000 with a thousands separator - see VR-035)

**Toʻliq tushuntirish:** modul **M21**

---

### M25-020 · Qulaylik va transkripsiya (→M22)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-054 | Free transcriptions per week | `config:transcribe_audio_trial_weekly_number` | messages | voice transcription | free | [E2 · SRC-056] |
| LIM-055 | Free transcription max duration | `config:transcribe_audio_trial_duration_max` | seconds | one trial transcription | free | [E2 · SRC-056] |

**Izohlar:**
- **LIM-054:** non-premium weekly trial; numeric value NOT VERIFIED; hujjatdagi standart: 0 (standart obyektda 0; jonli server qiymati boshqa - VR-046) (SRC-087)
- **LIM-055:** non-premium trial limit; numeric value NOT VERIFIED; hujjatdagi standart: 300 (SRC-087)

**Toʻliq tushuntirish:** modul **M22**

---

### M25-021 · Tarjima (→M33)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-056 | Real-time translation detection threshold | 8 | messages | language recognition before offering translation | premium | [E2 · SRC-057] |
| LIM-057 | Real-time translation detection rate | 35 | percent | messages with detected language | premium | [E2 · SRC-057] |
| LIM-058 | Real-time translation foreign-language share | 65 | percent | detected messages in a foreign language | premium | [E2 · SRC-057] |
| LIM-150 | Plural forms per language pack string | 6 | plural categories | langPackStringPluralized | all | [E2 · SRC-096] |
| LIM-151 | Bot API language_code parameter length | 2 | letters | setMyCommands and related bot methods | all | [E2 · SRC-097] |
| LIM-152 | App projects on the translation platform | 9 | projects | translations.telegram.org | all | [E2 · SRC-098] |
| LIM-153 | Bot command lookup steps in groups | 12 | lookup steps | group and supergroup chats | all | [E2 · SRC-097] |

**Izohlar:**
- **LIM-056:** model must run on at least 8 messages M33-013 uy kartasi; detection runs locally on the device
- **LIM-057:** at least 35% of processed messages detected M33-013 uy kartasi
- **LIM-058:** at least 65% must be foreign M33-013 uy kartasi; foreign excludes the system language
- **LIM-150:** zero one two few many are optional (flags 0-4) and other_value is required; which categories apply is set by plural_code. How the client selects a category is NOT documented
- **LIM-151:** two-letter ISO 639-1 code (or an empty string on the getters). CONFLICT: User.language_code is documented as an IETF language tag instead, so uz-UZ must be reduced to uz
- **LIM-152:** Android iOS TDesktop macOS Android X WebK WebA Unigram Emoji
- **LIM-153:** 6 steps in private chats; at each step the language-specific scope is checked before the language-neutral one; the first list which is set is returned

**Toʻliq tushuntirish:** modul **M33**

---

### M25-022 · Autentifikatsiya va kirish (→M34)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-154 | Login code length | 5-7 | decimal digits | login codes | all | [E2 · SRC-059] |
| LIM-155 | Future auth tokens stored by a client | 20 | tokens | client-side token database | all | [E2 · SRC-059] |
| LIM-156 | Daily login attempts per phone number | 5 | attempts | one phone number per day | all | [E2 · SRC-059] |
| LIM-157 | QR login token lifetime | 30 | seconds | auth.exportLoginToken | all | [E2 · SRC-099] |
| LIM-158 | SRP PBKDF2 iterations | 100000 | iterations | 2FA password hashing | all | [E2 · SRC-013] |
| LIM-159 | SRP prime size | 2048 | bits | 2FA key exchange | all | [E2 · SRC-013] |
| LIM-160 | Random bytes appended to salt1 | 32 | bytes | setting a 2FA password | all | [E2 · SRC-013] |
| LIM-161 | Password and session freshness timer | 24 | hours | password reset and sensitive actions | all | [E2 · SRC-013] |
| LIM-162 | Server-side password reset wait | 7 | days | account.resetPassword | all | [E2 · SRC-013] |
| LIM-163 | Passkeys per account | 5 | passkeys | one account | all | [E2 · SRC-087] |
| LIM-164 | Unconfirmed session autoconfirm period | 604800 | seconds | new authorizations | all | [E2 · SRC-087] |
| LIM-165 | Maximum age of an autologin token | 10000 | seconds | autologin_domains | all | [E2 · SRC-100] |
| LIM-166 | OAUTH_REQUEST push validity | 60 | seconds | oauth push notifications | all | [E2 · SRC-100] |
| LIM-167 | Domains with automatic login | 9 | domains | autologin_domains | all | [E2 · SRC-087] |
| LIM-168 | Domains with manual url authorization | 5 | domains | url_auth_domains | all | [E2 · SRC-087] |
| LIM-169 | Gateway verification code length | 4-8 | digits | sendVerificationMessage | all | [E2 · SRC-103] |
| LIM-170 | Gateway message time-to-live | 30-3600 | seconds | sendVerificationMessage ttl | all | [E2 · SRC-103] |
| LIM-171 | Gateway price per verification code | 0.01 | USD | one verification code | all | [E2 · SRC-054] |
| LIM-172 | Gateway callback delivery retries | 10 | attempts | callback_url | all | [E2 · SRC-103] |
| LIM-173 | Gateway payload size | 128 / 256 | bytes | sendVerificationMessage payload | all | [E2 · SRC-103] |
| LIM-174 | OIDC access token lifetime | 3600 | seconds | oauth.telegram.org token endpoint | all | [E2 · SRC-101] |

**Izohlar:**
- **LIM-154:** verbatim: a sequence of 5 to 7 decimal digits; passed to account.invalidateSignInCodes without the dash characters
- **LIM-155:** at most 20 tokens; sent in codeSettings.logout_tokens and can skip the login code entirely when 2FA is off
- **LIM-156:** EXAMPLE VALUE ONLY - the page writes e.g. 5 and says it is subject to change; exceeding it returns a FLOOD error until the next day
- **LIM-157:** page says usually 30 seconds; the QR code must then be regenerated automatically
- **LIM-158:** PBKDF2 with HMAC-SHA512 inside passwordKdfAlgoSHA256SHA256PBKDF2HMACSHA512iter100000SHA256ModPow
- **LIM-159:** safe prime with 2^2047 < p < 2^2048; values padded to 2048 bits; g is one of 2 3 4 5 6 or 7
- **LIM-160:** verbatim: append 32 sufficiently random bytes to the salt1
- **LIM-161:** PASSWORD_TOO_FRESH_%d and SESSION_TOO_FRESH_%d; gives the real owner a 24-hour window against a stolen session
- **LIM-162:** server-side timer before a password reset completes
- **LIM-163:** passkeys_account_passkeys_max documented default; note settings_display_passkeys defaults to false, so the UI is hidden unless the server enables it
- **LIM-164:** authorization_autoconfirm_period documented default = 7 days. An unconfirmed session confirms itself after this, so an unseen login notice becomes permanent
- **LIM-165:** older tokens must be refetched with help.getConfig
- **LIM-166:** verbatim: only valid for 60 seconds
- **LIM-167:** documented default list: instantview, translations, bugs, suggestions, themes, promote and ads on telegram.org plus contest.dev and contest.com
- **LIM-168:** documented default list: web.telegram.org, web.t.me, k.t.me, z.t.me, a.t.me
- **LIM-169:** code_length is an integer 4 to 8; a self-supplied code must be fully numeric and 4 to 8 characters
- **LIM-170:** expired messages are refunded if not delivered or read within the ttl
- **LIM-171:** stated as up to 50x cheaper than SMS; codes sent to your own phone number are always free
- **LIM-172:** up to 10 times with increasing delays if the receiver does not return HTTP 200
- **LIM-173:** CONTRADICTION within one source (section 5.7): documented as 0-128 bytes for the parameter but 0-256 bytes for the RequestStatus field. Neither was chosen; live behaviour NOT VERIFIED
- **LIM-174:** expires_in 3600 in the page example; no separate freshness window is specified for the id_token beyond exp

**Toʻliq tushuntirish:** modul **M34**

---

### M25-023 · Telegram Passport va verifikatsiya (→M35)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-177 | Telegram Passport file size | 10 | MB | one passport document file | all | [E2 · SRC-104] |
| LIM-178 | Passport data padding | 32-255 | bytes | each encrypted passport element | all | [E2 · SRC-104] |
| LIM-179 | Passport secret size | 32 | bytes | passport_secret / data_secret / credentials_secret | all | [E2 · SRC-105] |
| LIM-180 | Passport secret KDF iterations | 100000 | iterations | encrypting passport_secret with the 2FA password | all | [E2 · SRC-105] |
| LIM-181 | Passport KDF salt sizes | 8 / 32 | bytes | server salt / client salt | all | [E2 · SRC-105] |
| LIM-182 | Passport secret fingerprint | 8 | bytes | passport secret fingerprint | all | [E2 · SRC-105] |
| LIM-183 | Passport scope version | 1 | version | tg://passport scope | all | [E2 · SRC-104] |
| LIM-184 | Passport document types | 13 | document types | secureValueType constructors | all | [E2 · SRC-104] |
| LIM-185 | Verified platform accounts required | 2 | platforms | verification application | all | [E2 · SRC-106] |
| LIM-186 | Press article links required | 2 | links | verification application | all | [E2 · SRC-106] |
| LIM-187 | AES key and IV size | 32 / 16 | bytes | passport AES256-CBC | all | [E2 · SRC-105] |
| LIM-188 | Wikipedia substitution in a verification application | 1 | substitution | missing verified account OR missing press link | all | [E2 · SRC-106] |
| LIM-189 | Minimum age to view sensitive content | `config:verify_age_min` | age | age-gated content in jurisdictions requiring verification | all | [E2 · SRC-108] |

**Izohlar:**
- **LIM-177:** files are JPG when decrypted; verbatim: Files (JPG format when decrypted, max. 10 MB)
- **LIM-178:** random padding; the first byte holds the padding length INCLUDING itself
- **LIM-179:** each is a 32-byte number whose bytes sum to 239 modulo 255 - the same shape for all three secret layers
- **LIM-180:** PBKDF2-HMAC-SHA512; the SAME iteration count as 2FA SRP (LIM-158)
- **LIM-181:** 8-byte server salt plus 32 random client-salt bytes
- **LIM-182:** computed as long(slice(SHA256(passport_secret) 0 8))
- **LIM-183:** field v - verbatim: Scope version, must be 1; also each type may be used only once in the entire array
- **LIM-184:** PersonalDetails Passport DriverLicense IdentityCard InternalPassport Address UtilityBill BankStatement RentalAgreement PassportRegistration TemporaryRegistration Phone Email
- **LIM-185:** at least 2 of 7 listed platforms, each bio linking to the Telegram chat; a qualifying Wikipedia page can substitute for 1
- **LIM-186:** preferably a well-known long-standing publisher and written in English; must mention the subject but need not link to Telegram
- **LIM-187:** key = slice(hash 0 32), iv = slice(hash 32 16); applies to the passport, data and credentials layers
- **LIM-188:** VR-061: the page grants this TWICE - once for a missing verified account and once for a missing press link. Conditions are the same both times: undisputed, meets Wikipedia Notability Guidelines, and links to the Telegram chat. Previously only the first case was documented, which made the 2-press-article rule look non-negotiable
- **LIM-189:** VR-061: the key is documented but NO numeric value is given on the page - verbatim: Contains the minimum age required to view sensitive content. The only number on the page is the 18+ spoiler label, which is not stated to be the same thing

**Toʻliq tushuntirish:** modul **M35**

---

### M25-024 · Joylashuv va kontaktlar (→M36)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-190 | Live location sharing durations | 15min / 1h / 8h / until stopped | options | live location in the interface | all | [E2 · SRC-004] |
| LIM-191 | Live location heading range | 1-360 | degrees | inputMediaGeoLive heading | all | [E2 · SRC-112] |
| LIM-192 | Phone resolution rate limit | 1 per 3 | calls per seconds | contacts.resolvePhone | all | [E2 · SRC-032] |
| LIM-193 | Recent locations per chat participant | 1 | location message | messages.getRecentLocations | all | [E2 · SRC-112] |
| LIM-194 | Map preview dimensions | 16-1024 | pixels | inputWebFileGeoPointLocation w and h | all | [E2 · SRC-112] |
| LIM-195 | Map preview zoom | 13-20 | zoom level | inputWebFileGeoPointLocation zoom | all | [E2 · SRC-112] |
| LIM-196 | Map preview scale | 1-3 | scale factor | inputWebFileGeoPointLocation scale | all | [E2 · SRC-112] |
| LIM-197 | Contact note length | `config:contact_note_length_limit` | characters | contacts.updateContactNote | all | [E2 · SRC-032] |
| LIM-198 | Venue object fields | 6 | fields | inputMediaVenue and messageMediaVenue | all | [E2 · SRC-096] |

**Izohlar:**
- **LIM-190:** FAQ verbatim: share your live location for 15 minutes, 1 hour, 8 hours - or until you turn it off. These are INTERFACE options: api/live-location gives no default, minimum or maximum for the period field, so the 8-hour figure is NOT an API ceiling (M36-002)
- **LIM-191:** verbatim: a direction in degrees (1-360). Note the range starts at 1, not 0; absence of a heading is expressed by omitting the optional field
- **LIM-192:** verbatim: allowing at most 1 call every 3 seconds. PHONE_NOT_OCCUPIED covers both no account AND privacy blocking - deliberately indistinguishable
- **LIM-193:** up to 1 location message per chat participant - only the latest live location is kept, not a history
- **LIM-194:** fetched with upload.getWebFile
- **LIM-195:** —
- **LIM-196:** —
- **LIM-197:** no numeric value on the page. Notes are only visible to you. The FAQ does not mention contact notes at all (searched note, notes, rename, nickname, contact name, only for you)
- **LIM-198:** geo/geo_point, title, address, provider, venue_id, venue_type. Declared in the schema (layer 225) but NO API article documents venues, so the allowed provider values are undocumented

**Toʻliq tushuntirish:** modul **M36**

---

### M25-025 · Media yaratish va tahrirlash (→M37)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-199 | Voice message waveform value width | 5 | bits per value | documentAttributeAudio waveform | all | [E2 · SRC-116] |
| LIM-200 | Media group size | 10 | media per group | messages sent with the same grouped_id | all | [E2 · SRC-113] |
| LIM-201 | Upload file part content size | 512 | KB | upload.saveFilePart and saveBigFilePart | all | [E2 · SRC-113] |
| LIM-202 | Big-file upload threshold | 10 | MB | upload.saveBigFilePart vs upload.saveFilePart | all | [E2 · SRC-113] |
| LIM-203 | Saved GIFs limit | `appConfig:saved_gifs_limit_default / saved_gifs_limit_premium` | GIFs | messages.saveGif | free and premium | [E2 · SRC-114] |
| LIM-204 | GIF search catalogue size | over 350 million | GIFs | the GIF tab | all | [E2 · SRC-004] |
| LIM-205 | Documented video codecs | h264 / h265 / av1 | codec names | documentAttributeVideo video_codec | all | [E2 · SRC-115] |

**Izohlar:**
- **LIM-199:** verbatim: Waveform: consists in a series of bitpacked 5-bit values, so each peak is 0-31. The NUMBER of values stored and the sampling rate are NOT documented
- **LIM-200:** verbatim: maximum 10 per media group. Albums are owned by M03; registered here because the number comes from the api/files page read for M37
- **LIM-201:** FILE_PART_TOO_BIG: The size limit (512 KB) for the content of the file part has been exceeded. Also part_size % 1024 = 0 and 524288 % part_size = 0. Transport mechanics belong to M21/M09
- **LIM-202:** verbatim guidance: use upload.saveBigFilePart in case the full size of the file is more than 10 MB and upload.saveFilePart for smaller files
- **LIM-203:** NO numeric value is printed. Behaviour instead: past the non-Premium limit the client should open the Premium modal; adding again makes the server delete the oldest GIF
- **LIM-204:** FAQ verbatim: The GIF tab lets you search over 350 million GIFs. A marketing figure from the user-facing layer, not an API limit
- **LIM-205:** verbatim: Codec used for the video, i.e. h264, h265, or av1. The wording i.e. suggests examples rather than an exhaustive list

**Toʻliq tushuntirish:** modul **M37**

---

### M25-026 · Ijtimoiy aloqalar va moderatsiya (→M38)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-206 | Antispam minimum group size | `appConfig:telegram_antispam_group_size_min` | members | channels.toggleAntiSpam for supergroups | all | [E2 · SRC-124] |
| LIM-207 | Telegram Antispam bot id | `appConfig:telegram_antispam_user_id` | user id | official antispam bot | all | [E2 · SRC-124] |
| LIM-208 | Fact-check request bundling delay | 80 | milliseconds | client-side batching of messages.getFactCheck | all | [E2 · SRC-126] |
| LIM-209 | Fact-check text length | `appConfig:factcheck_length_limit` | UTF-8 characters | messages.editFactCheck | all | [E2 · SRC-126] |
| LIM-210 | No-forwards request expiry | `appConfig:no_forwards_request_expire_period` | seconds | pending messages.toggleNoForwards requests | all | [E2 · SRC-122] |
| LIM-211 | Similar channels shown | `appConfig:recommended_channels_limit_default / recommended_channels_limit_premium` | channels | channels.getChannelRecommendations | free and premium | [E2 · SRC-127] |

**Izohlar:**
- **LIM-206:** the page says supergroups with a certain number of members but prints NO number; only the config key. Broadcast channels are not covered at all
- **LIM-207:** no value printed. The bot need not be a participant or admin, yet clients should still show it in the admin list without calling channels.editAdmin
- **LIM-208:** verbatim client guidance: postpone fetching by 80ms and bundle requests; full fact-checks are cached by hash. One of the few actual numbers in this module
- **LIM-209:** key named, value NOT printed. The related editing flag is appConfig.can_edit_factcheck
- **LIM-210:** key named, value NOT printed. Reusing an expired request returns REQUEST_MSG_EXPIRED
- **LIM-211:** keys named, NO numbers. The difference is observable in the response type: chatsSlice (reduced, non-Premium) vs chats (full, Premium). No separate key for bot recommendations

**Toʻliq tushuntirish:** modul **M38**

---

### M25-027 · Maʼlumot boshqaruvi va migratsiya (→M39)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-212 | Account self-destruct after inactivity | 18 | months | inactive account deletion | all | [E2 · SRC-006] |
| LIM-213 | Anti-abuse metadata retention | 12 | months | IP address, devices, username change history | all | [E2 · SRC-006] |
| LIM-214 | History-import header check | 100 | lines | messages.checkHistoryImport import_head | all | [E2 · SRC-129] |
| LIM-215 | Takeout pagination | 100 | items per request | stories.getStoriesArchive, photos.getUserPhotos, contacts.getTopPeers, users.getSavedMusic, messages.getReplies, messages.getCustomEmojiDocuments | all | [E2 · SRC-128] |
| LIM-216 | Basic group members max | 200 | members | basic group (before migration to a supergroup) | all | [E2 · SRC-130] |
| LIM-217 | Ownership handover after leaving | 7 | days | channels and supergroups (basic groups: immediate) | all | [E2 · SRC-130] |
| LIM-218 | EU average monthly active recipients | fewer than 45 million | recipients per month | Telegram services in the EU (DSA threshold) | all | [E2 · SRC-131] |

**Izohlar:**
- **LIM-212:** privacy policy 10.4 verbatim (Uzbek): kamida 18 oy; the FAQ says at least 18 months, your account will be deleted along with all messages, media, contacts. This is the DEFAULT and can be changed in Settings; the page does NOT list the other options. Do not confuse with LIM-213
- **LIM-213:** privacy policy 5.2 verbatim (Uzbek): maksimal 12 oy. This is METADATA retention, a different mechanism from the 18-month account inactivity period (LIM-212)
- **LIM-214:** the client sends up to 100 lines of the chat export file so the server can detect whether it is a private chat or a group and extract the title
- **LIM-215:** limit=100 is used throughout the takeout flow; custom emoji is capped verbatim at at most 100 IDs per request. No byte limits are printed and file_max_size is chosen by the user
- **LIM-216:** verbatim: 200 members at max. The supergroup ceiling of 200000 is already registered as LIM-001 (SRC-004) and was NOT duplicated. A gigagroup can exceed 200000 but no fixed number is given
- **LIM-217:** messages.getFutureChatCreatorAfterLeave: the new owner takes over after 7 days for channels/supergroups or immediately for basic groups. Direct transfer via messages.editChatCreator instead requires a valid 2FA password
- **LIM-218:** verbatim: As of August 2026 ... significantly fewer than 45 million average monthly active recipients - i.e. below the EU threshold for a very large online platform. A DATED figure: re-check it, since the DSA requires periodic publication

**Toʻliq tushuntirish:** modul **M39**

---

### M25-028 · Qulaylik (WCAG mezonlari - Telegram chegarasi emas) (→M40)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-219 | Minimum target size (WCAG 2.2) | 24 by 24 | CSS pixels | success criterion 2.5.8 Target Size (Minimum) | all | [E2 · SRC-132] |
| LIM-220 | Enhanced target size (WCAG 2.2) | 44 by 44 | CSS pixels | success criterion 2.5.5 Target Size (Enhanced) | all | [E2 · SRC-132] |
| LIM-221 | Focus indicator contrast (WCAG 2.2) | 3:1 | contrast ratio | success criterion 2.4.13 Focus Appearance | all | [E2 · SRC-132] |
| LIM-222 | New and removed criteria in WCAG 2.2 | 9 added / 1 removed | success criteria | WCAG 2.2 vs 2.1 | all | [E2 · SRC-132] |
| LIM-223 | CSS pixel definition | 0.0213 | degrees of visual angle | WCAG glossary (used by the target-size criteria) | all | [E2 · SRC-132] |

**Izohlar:**
- **LIM-219:** WCAG level AA. NOT A TELEGRAM LIMIT - this is the external yardstick M40 measures with. Five exceptions printed: Spacing, Equivalent, Inline, User Agent Control, Essential
- **LIM-220:** WCAG level AAA. NOT A TELEGRAM LIMIT
- **LIM-221:** WCAG level AAA; the indicator area must also be at least as large as a 2 CSS pixel thick perimeter. NOT A TELEGRAM LIMIT
- **LIM-222:** added 2.4.11, 2.4.12, 2.4.13, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, 3.3.9; removed 4.1.1 Parsing (Obsolete and removed). A dated fact: standards change, so re-check
- **LIM-223:** needed to measure LIM-219 and LIM-220 correctly: a CSS pixel is not a device pixel

**Toʻliq tushuntirish:** modul **M40**

---

### M25-029 · Autentifikatsiya va nosozliklar (→M24)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-059 | Login attempts per phone number per day | 5 | attempts | auth.sendCode / sign-in per phone number | all | [E2 · SRC-059] |
| LIM-060 | Login code length | 5-7 | digits | service messages from user 777000 | all | [E2 · SRC-059] |
| LIM-061 | Future auth tokens stored per client | 20 | tokens | local future_auth_token database | all | [E2 · SRC-059] |
| LIM-062 | Deletion delay for a 2FA-protected active account | 1 | week | account.deleteAccount (2FA_CONFIRM_WAIT) | all | [E2 · SRC-052] |

**Izohlar:**
- **LIM-059:** documented as: e.g. 5, but this is subject to change; after that a FLOOD error until the next day
- **LIM-060:** a 5-7 digit run (optionally with dashes) is treated as a login code and invalidated if forwarded or screenshotted
- **LIM-061:** oldest tokens are evicted; explains code-free logins
- **LIM-062:** server returns the remaining seconds; the process can be cancelled

**Toʻliq tushuntirish:** modul **M24**

---

### M25-030 · Interaktiv xabarlar (reaksiya, soʻrovnoma, cheklist) (→M26)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-063 | Subscriber-only poll minimum membership age | 86400 | seconds | voting in a subscribers_only poll | all | [E2 · SRC-064] |
| LIM-064 | Reaction short-poll interval | 15-30 | seconds | visible messages with reactions | all | [E2 · SRC-063] |
| LIM-065 | Message effects list refresh | 1 | hour | messages.getAvailableEffects | all | [E2 · SRC-065] |
| LIM-066 | Reactions per message per user | `appConfig:reactions_user_max_default` | reactions | one message | free | [E2 · SRC-063] |
| LIM-067 | Unique reactions per message | `appConfig:reactions_uniq_max` | reactions | one message | all | [E2 · SRC-063] |
| LIM-068 | Reactions allowed in a chat set | `appConfig:reactions_in_chat_max` | reactions | chatReactionsSome | all | [E2 · SRC-063] |
| LIM-069 | Paid reactions per post | `appConfig:stars_paid_reaction_amount_max` | stars | one channel post | all | [E2 · SRC-063] |
| LIM-070 | Countries per country-restricted poll | `appConfig:poll_countries_max` | ISO 3166-1 alpha-2 codes | one poll | all | [E2 · SRC-064] |
| LIM-071 | Window to delete an own added poll answer | `appConfig:poll_answer_delete_period` | seconds | open-answer poll | all | [E2 · SRC-064] |
| LIM-072 | Items per checklist | `appConfig:todo_items_max` | items | one to-do list | premium | [E2 · SRC-066] |
| LIM-073 | Checklist title length | `appConfig:todo_title_length_max` | characters | to-do list title | premium | [E2 · SRC-066] |
| LIM-074 | Checklist item length | `appConfig:todo_item_length_max` | characters | one to-do item | premium | [E2 · SRC-066] |

**Izohlar:**
- **LIM-063:** message.date - channel.date >= 86400, i.e. joined at least 24 hours before the poll was posted
- **LIM-064:** clients should short-poll reactions for visible messages not sent by the user
- **LIM-065:** at most once an hour unless a message with an unknown effect arrives
- **LIM-066:** separate higher value for Premium (reactions_user_max_premium); numeric value NOT VERIFIED; hujjatdagi standart: reactions_user_max_default=1 va _premium=3 (SRC-087)
- **LIM-067:** chats and channels may set their own reactions_limit; numeric value NOT VERIFIED; hujjatdagi standart: 11 (SRC-087)
- **LIM-068:** admin-selected reaction set size; numeric value NOT VERIFIED; hujjatdagi standart: 100 (SRC-087)
- **LIM-069:** maximum number of paid reactions on a post; numeric value NOT VERIFIED; hujjatdagi standart: 10000 (SRC-087)
- **LIM-070:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 12 (SRC-087)
- **LIM-071:** applies to non-creators only; the poll creator can always delete; numeric value NOT VERIFIED; hujjatdagi standart: 300 (5 daqiqa) (SRC-087)
- **LIM-072:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 30 (SRC-087)
- **LIM-073:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 255 (SRC-087)
- **LIM-074:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 200 (SRC-087)

**Toʻliq tushuntirish:** modul **M26**

---

### M25-031 · Toʻlovlar va Telegram Stars (→M27)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-075 | Star subscription period | 2592000 | seconds | channel subscription invite link | all | [E2 · SRC-075] |
| LIM-076 | Paid message share for the recipient | 85 | percent | stars paid to send one message | all | [E2 · SRC-076] |
| LIM-077 | Star payment form validity | 10 | minutes | payments.sendStarsForm | all | [E2 · SRC-072] |
| LIM-078 | Bot pre-checkout reply window | 10 | seconds | messages.setBotPrecheckoutResults | all | [E2 · SRC-072] |
| LIM-079 | Nanogram | 1000000000 | nanograms per Gram | TON amounts in the API | all | [E2 · SRC-071] |
| LIM-080 | Ad payment discount when paying with Stars | 30 | percent | Telegram Ad platform for own channel or bot | all | [E2 · SRC-071] |
| LIM-081 | Maximum price of one paid message | `appConfig:stars_paid_message_amount_max` | stars | one incoming message | all | [E2 · SRC-074] |
| LIM-082 | Maximum price of one paid post | `appConfig:stars_paid_post_amount_max` | stars | inputMediaPaidMedia | all | [E2 · SRC-073] |
| LIM-083 | Maximum star subscription price | `appConfig:stars_subscription_amount_max` | stars | monthly channel subscription | all | [E2 · SRC-075] |
| LIM-084 | Minimum balance for revenue withdrawal | `appConfig:stars_revenue_withdrawal_min` | stars | channel or bot balance | all | [E2 · SRC-071] |
| LIM-085 | Maximum stars per withdrawal | `appConfig:stars_revenue_withdrawal_max` | stars | one withdrawal operation | all | [E2 · SRC-071] |
| LIM-086 | Purchase price of 1000 stars in USD | `appConfig:stars_usd_sell_rate_x1000` | USD per 1000 stars | buying stars | all | [E2 · SRC-071] |
| LIM-087 | Withdrawal value of 1000 stars in USD | `appConfig:stars_usd_withdraw_rate_x1000` | USD per 1000 stars | withdrawing revenue | all | [E2 · SRC-071] |

**Izohlar:**
- **LIM-075:** currently the only allowed period: 30*24*60*60, i.e. one month
- **LIM-076:** ToS 6.5 verbatim; the API expresses the same value as stars_paid_message_commission_permille / 1000; uchinchi tasdiq: stars_paid_message_commission_permille standart qiymati = 850 (SRC-087)
- **LIM-077:** after that a 400 FORM_EXPIRED error; the form must be regenerated
- **LIM-078:** if the bot does not answer in time the transaction is cancelled
- **LIM-079:** starsTonAmount uses the smallest unit; 1 nanogram = 1/1000000000 Gram
- **LIM-080:** special rate described as a 30 percent discount
- **LIM-081:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 35000 (SRC-087)
- **LIM-082:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 25000 (SRC-087)
- **LIM-083:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 10000 (SRC-087)
- **LIM-084:** withdrawal_enabled flag must also be set; numeric value NOT VERIFIED; hujjatdagi standart: 1000 (SRC-087)
- **LIM-085:** to withdraw more the process is repeated; numeric value NOT VERIFIED; hujjatdagi standart: 25000000 (SRC-087)
- **LIM-086:** server-configured; hujjatdagi standart qiymat: 1410 (SRC-087); jonli server qiymati boshqa boʻlishi mumkin
- **LIM-087:** separate parameter from the sell rate - buying and withdrawing are not the same rate; hujjatdagi standart qiymat: 1300 (SRC-087) - sell 1410 dan kam; jonli server qiymati boshqa boʻlishi mumkin

**Toʻliq tushuntirish:** modul **M27**

---

### M25-032 · Sovgʻalar va kolleksiya buyumlari (→M28)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-088 | Gifts combined in one craft | 1-4 | collectible gifts | payments.craftStarGift | all | [E2 · SRC-079] |
| LIM-089 | Gram reward withdrawal delay | 2 | days | channel Gram balance rewards | all | [E2 · SRC-081] |
| LIM-090 | Star reward withdrawal delay | 21 | days | channel Star balance rewards | all | [E2 · SRC-081] |
| LIM-091 | Gift conversion window | `appConfig:stargifts_convert_period_max` | seconds | converting a gift back into stars | all | [E2 · SRC-079] |
| LIM-092 | Gift message length | `appConfig:stargifts_message_length_max` | characters | message attached to a gift | all | [E2 · SRC-079] |
| LIM-093 | Gifts pinned to a profile | `appConfig:stargifts_pinned_to_top_limit` | gifts | user or channel profile | all | [E2 · SRC-079] |
| LIM-094 | Minimum resale price in stars | `appConfig:stars_stargift_resale_amount_min` | stars | collectible gift marketplace | all | [E2 · SRC-079] |
| LIM-095 | Maximum resale price in stars | `appConfig:stars_stargift_resale_amount_max` | stars | collectible gift marketplace and offers | all | [E2 · SRC-079] |
| LIM-096 | Resale commission in stars | `appConfig:stars_stargift_resale_commission_permille` | permille | seller proceeds on a resale or accepted offer | all | [E2 · SRC-079] |
| LIM-097 | Resale commission in TON | `appConfig:ton_stargift_resale_commission_permille` | permille | seller proceeds when priced in nanograms | all | [E2 · SRC-079] |

**Izohlar:**
- **LIM-088:** all inputs must be of the same gift type; success rate is a permille value per gift
- **LIM-089:** ToS 4.1: "Gram balance rewards become available for withdrawal 2 days after the date they were accrued"
- **LIM-090:** ToS 4.1: Star balance rewards require 21 days
- **LIM-091:** after this period the gift can no longer be converted; numeric value NOT VERIFIED; hujjatdagi standart: 604800 (7 kun) (SRC-087)
- **LIM-092:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 128 (SRC-087)
- **LIM-093:** server-configured; numeric value NOT VERIFIED; hujjatdagi standart: 6 (SRC-087)
- **LIM-094:** passing 0 unlists the gift; numeric value NOT VERIFIED; hujjatdagi standart: 125 (SRC-087)
- **LIM-095:** also the ceiling for purchase offers in stars; numeric value NOT VERIFIED; hujjatdagi standart: 100000 (SRC-087)
- **LIM-096:** seller receives price * permille / 1000; numeric value NOT VERIFIED; hujjatdagi standart: 800 (80% sotuvchiga) (SRC-087)
- **LIM-097:** separate parameter from the stars commission; hujjatdagi standart qiymat: 900 promille = 90% sotuvchiga (SRC-087)

**Toʻliq tushuntirish:** modul **M28**

---

### M25-033 · TON va nanogramlar (→M29)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-098 | TON to USD rate (documented default) | 3 | USD per Gram | ton_usd_rate app configuration key | all | [E2 · SRC-087] |
| LIM-099 | Minimum TON resale price (documented default) | 700 | nanograms | ton_stargift_resale_amount_min | all | [E2 · SRC-087] |
| LIM-100 | Maximum TON resale price (documented default) | 100000000000000 | nanograms | ton_stargift_resale_amount_max | all | [E2 · SRC-087] |
| LIM-101 | Suggested post commission in TON (documented default) | 850 | permille | ton_suggested_post_commission_permille | all | [E2 · SRC-087] |
| LIM-102 | Stars topup deep link range | 1-1000000000000 | stars | tg://stars_topup balance parameter | all | [E2 · SRC-041] |

**Izohlar:**
- **LIM-098:** default object value in api/config; the live server value changes with the market
- **LIM-099:** default object value; the unit is the one used by starsTonAmount (nanograms) - the practical interpretation is NOT VERIFIED
- **LIM-100:** default object value = 100000 Grams if read as nanograms
- **LIM-101:** default object value = 85% to the channel; mirrors the 85% paid-message share (LIM-076)
- **LIM-102:** clients must clamp the requested amount to this range

**Toʻliq tushuntirish:** modul **M29**

---

### M25-034 · Reklama va homiylik xabarlari (→M30)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-103 | Ad text length | 160 | characters including spaces | one sponsored message | all | [E2 · SRC-090] |
| LIM-104 | Optional links inside the ad text | 1 | link | ad text | all | [E2 · SRC-090] |
| LIM-105 | Sponsored message cache | 5 | minutes | messages.getSponsoredMessages result | all | [E2 · SRC-088] |
| LIM-106 | Channel ad revenue share | 50 | percent | valid impressions in eligible channels | all | [E2 · SRC-088] |
| LIM-107 | Star value as advertising credit | 0.02 | USD per star | stars earned by a channel used for ads | all | [E2 · SRC-081] |
| LIM-108 | Validity of stars earned from content | 3 | years | creator star balance | all | [E2 · SRC-081] |
| LIM-109 | Boost level needed to restrict sponsored messages | 50 | boost level | own channel | all | [E2 · SRC-087] |
| LIM-110 | Third-party app sponsored-message obligation | 2022-01-01 | date | apps exposing channel content via the API | all | [E2 · SRC-088] |

**Izohlar:**
- **LIM-103:** guidelines section 1; the landing page states the same figure
- **LIM-104:** formats @link, t.me/link or t.me/link/123; it must lead to the same destination as the URL field; URL shorteners and IP addresses are not allowed
- **LIM-105:** clients must cache the result for this period
- **LIM-106:** stated on api/sponsored-messages, ads.telegram.org and ToS 2.1; the ToS says the share may change at any time without notice
- **LIM-107:** ToS 4.3; the value may fluctuate with promotions or market conditions
- **LIM-108:** ToS 4.7; unredeemed stars are forfeit and debited after this period
- **LIM-109:** channel_restrict_sponsored_level_min default value in api/config; live value may differ
- **LIM-110:** apps that do not display official sponsored messages are to be disconnected

**Toʻliq tushuntirish:** modul **M30**

---

### M25-035 · Boostlar va giveawaylar (→M31)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-111 | Maximum boost level for a channel | 100 | boost level | channels | all | [E2 · SRC-087] |
| LIM-112 | Extra boost slots for gifting Premium | 3 | boost slots | the gifting user | all | [E2 · SRC-087] |
| LIM-113 | Countries allowed in one giveaway | 10 | countries | giveaway setup | all | [E2 · SRC-087] |
| LIM-114 | Maximum giveaway duration | 2678400 | seconds | until_date | all | [E2 · SRC-087] |
| LIM-115 | Additional peers a giveaway may require | 10 | chats | giveaway setup | all | [E2 · SRC-087] |
| LIM-116 | Boosts a channel gains per giveaway winner | 4 | boosts | Premium giveaway | all | [E2 · SRC-087] |
| LIM-117 | Boost level for channel autotranslation | 3 | boost level | channels | all | [E2 · SRC-087] |
| LIM-118 | Boost level for message accent emoji | 4 | boost level | channels | all | [E2 · SRC-087] |
| LIM-119 | Boost level for profile accent emoji | 7 | boost level | channels | all | [E2 · SRC-087] |
| LIM-120 | Boost level for profile accent emoji | 5 | boost level | supergroups | all | [E2 · SRC-087] |
| LIM-121 | Boost level for preset wallpapers | 9 | boost level | channels | all | [E2 · SRC-087] |
| LIM-122 | Boost level for preset wallpapers | 9 | boost level | supergroups | all | [E2 · SRC-087] |
| LIM-123 | Boost level for custom wallpapers | 10 | boost level | channels | all | [E2 · SRC-087] |
| LIM-124 | Boost level for custom wallpapers | 10 | boost level | supergroups | all | [E2 · SRC-087] |
| LIM-125 | Boost level for custom emoji status | 8 | boost level | channels | all | [E2 · SRC-087] |
| LIM-126 | Boost level for custom emoji status | 8 | boost level | supergroups | all | [E2 · SRC-087] |
| LIM-127 | Boost level for a custom emoji stickerset | 4 | boost level | supergroups | all | [E2 · SRC-087] |
| LIM-128 | Boost level for unlimited voice transcription | 6 | boost level | supergroups | all | [E2 · SRC-087] |
| LIM-129 | Boosts required to bypass restrictions | 1-8 | boosts | supergroup members | all | [E2 · SRC-093] |
| LIM-130 | Extra stories per boost | 1 | stories per day | channels and supergroups | all | [E2 · SRC-093] |
| LIM-131 | Boost service message grouping delay | 15 | seconds | messageActionBoostApply | all | [E2 · SRC-093] |

**Izohlar:**
- **LIM-111:** boosts_channel_level_max documented default; per-level boost thresholds are NOT documented anywhere (M31-006)
- **LIM-112:** boosts_per_sent_gift documented default; the recipient additionally receives 1 slot (SRC-093)
- **LIM-113:** giveaway_countries_max documented default; ISO 3166-1 alpha-2 whitelist
- **LIM-114:** giveaway_period_max documented default = 31 days
- **LIM-115:** giveaway_add_peers_max documented default
- **LIM-116:** giveaway_boosts_per_premium documented default; these boosts cannot be reassigned while the gifted subscription lasts (SRC-094)
- **LIM-117:** channel_autotranslation_level_min documented default
- **LIM-118:** channel_bg_icon_level_min documented default
- **LIM-119:** channel_profile_bg_icon_level_min documented default
- **LIM-120:** group_profile_bg_icon_level_min documented default
- **LIM-121:** channel_wallpaper_level_min documented default
- **LIM-122:** group_wallpaper_level_min documented default
- **LIM-123:** channel_custom_wallpaper_level_min documented default
- **LIM-124:** group_custom_wallpaper_level_min documented default
- **LIM-125:** channel_emoji_status_level_min documented default
- **LIM-126:** group_emoji_status_level_min documented default
- **LIM-127:** group_emoji_stickers_level_min documented default; usable by non-Premium members too (SRC-093)
- **LIM-128:** group_transcribe_level_min documented default
- **LIM-129:** channels.setBoostsToUnblockRestrictions range, 0 disables; current value in channelFull.boosts_unrestrict
- **LIM-130:** verbatim: With each boost channels and supergroups can post 1 additional story per day; depends on boost COUNT not level
- **LIM-131:** sent after max 15 seconds to allow grouping of repeated boosts

**Toʻliq tushuntirish:** modul **M31**

---

### M25-036 · Efir va tadbirlar (live streaming) (→M32)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-132 | Minimum scheduling lead time for a group call | 10 | seconds | schedule_date | all | [E2 · SRC-026] |
| LIM-133 | Maximum scheduling lead time for a group call | 8 | days | schedule_date | all | [E2 · SRC-026] |
| LIM-134 | Participants in a group call | 1000 | participants | supergroup and basic group video chats | all | [E2 · SRC-087] |
| LIM-135 | Viewers of a channel livestream | unlimited | participants | channel livestreams | all | [E2 · SRC-087] |
| LIM-136 | Participants in a conference call | 200 | participants | conference calls | all | [E2 · SRC-087] |
| LIM-137 | Simultaneous video chats per entity | 1 | video chat | basic group supergroup or channel | all | [E2 · SRC-026] |
| LIM-138 | Simultaneous live stories per peer | 1 | live story | any peer | all | [E2 · SRC-026] |
| LIM-139 | Stream-mode switch threshold (channel livestream) | 30 | participants | channel livestreams | all | [E2 · SRC-026] |
| LIM-140 | Stream-mode switch threshold (group video chat) | 1000 | participants | supergroup and basic group video chats | all | [E2 · SRC-026] |
| LIM-141 | Stream-mode switch threshold (test DC) | 100 | participants | test datacenter | all | [E2 · SRC-026] |
| LIM-142 | Stream segment duration | 1000 | milliseconds | stream mode playback | all | [E2 · SRC-026] |
| LIM-143 | Default stream playback buffer | 2000 | milliseconds | stream mode playback | all | [E2 · SRC-026] |
| LIM-144 | Stream chunk request size | 1048576 | bytes | upload.getFile with inputGroupCallStream | all | [E2 · SRC-026] |
| LIM-145 | Participant volume range | 1-20000 | volume units | phone.editGroupCallParticipant | all | [E2 · SRC-026] |
| LIM-146 | Group call connection re-check interval | 4 | seconds | phone.checkGroupCall | all | [E2 · SRC-026] |
| LIM-147 | Retry wait after TIME_TOO_BIG or flood-wait | 100 | milliseconds | stream chunk download | all | [E2 · SRC-026] |
| LIM-148 | Retry wait for an empty stream channel list | 1 | second | phone.getGroupCallStreamChannels | all | [E2 · SRC-026] |
| LIM-149 | Minimum results returned by phone.getGroupCall | 3 | participants | phone.getGroupCall | all | [E2 · SRC-026] |

**Izohlar:**
- **LIM-132:** verbatim: at least 10 seconds and at most 8 days into the future
- **LIM-133:** 691200 seconds; verbatim: at most 8 days into the future. The call does NOT start automatically
- **LIM-134:** groupcall_video_participants_max documented default; the same page notes livestreams allow unlimited participants
- **LIM-135:** api/config prose: livestreams allow infinite participants; the 1000 cap applies to video participants, not listeners
- **LIM-136:** conference_call_size_limit documented default; conferences have no event tooling (no raise hand)
- **LIM-137:** verbatim: can have only one associated video chat/livestream; starting a new one will terminate the previous one
- **LIM-138:** verbatim: can only have one associated active live story; conflict returns STORY_LIVE_ALREADY_%d carrying the active story id
- **LIM-139:** page says around 30; verbatim: these thresholds are server-controlled and may change; decided per listener
- **LIM-140:** server-controlled and may change
- **LIM-141:** server-controlled and may change
- **LIM-142:** formula segment_duration_ms := 1000 >> scale; fixed 1000 ms in automatic mode where scale is 0; scale itself is deprecated and ignored by clients
- **LIM-143:** the default playback buffer is 2000 milliseconds - i.e. the minimum viewer latency in stream mode
- **LIM-144:** written on the page as limit = 1024*1024
- **LIM-145:** 10000 represents 100 percent and 20000 represents 200 percent; applies globally only with moderation rights, otherwise local playback only
- **LIM-146:** only while the WebRTC engine attempts to re-establish the connections
- **LIM-147:** verbatim: wait 100 milliseconds regardless of the value of FLOOD_WAIT_%d and retry
- **LIM-148:** retry after one second when the channels vector is empty
- **LIM-149:** the number of returned results will always be at least equal to 3

**Toʻliq tushuntirish:** modul **M32**

---

### M25-037 · Botlar (→M07)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-004 | Bot command length | 32 | characters | bot command | all | [E2 · SRC-009] |

**Izohlar:**
- **LIM-004:** verbatim: commands contain up to 32 characters

**Toʻliq tushuntirish:** modul **M07**

---

### M25-038 · Mini Apps (→M08)

| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |
|---|---|---|---|---|---|---|
| LIM-005 | Mini App CloudStorage items | 1024 | items | per user per bot | all | [E2 · SRC-010] |
| LIM-006 | Mini App CloudStorage key length | 128 | characters | cloud storage key | all | [E2 · SRC-010] |
| LIM-007 | Mini App CloudStorage value length | 4096 | characters | cloud storage value | all | [E2 · SRC-010] |

**Izohlar:**
- **LIM-005:** verbatim: up to 1024 items per user
- **LIM-006:** keys 1-128 chars A-Za-z0-9_-
- **LIM-007:** values 0-4096 chars

**Toʻliq tushuntirish:** modul **M08**

---

### M25-039 · Ilovada kuzatilgan chegaralar (E1, 3 ta)

Bu qiymatlar **hujjatda emas**, balki Telegram Desktop 7.4.6 x64 interfeysida
koʻrilgan. Shuning uchun ular **platformaga va versiyaga** bogʻliq.

| LIM | Nima | Qiymat | Platforma | Dalil | Izoh |
|---|---|---|---|---|---|
| LIM-046 | Simultaneous desktop notifications | 1-5 popups | windows | [E1 · ilovada kuzatilgan] | Notifications count selector observed in Telegram Desktop 7.4.6 |
| LIM-049 | Account slots in keyboard shortcuts | 6 accounts | windows | [E1 · ilovada kuzatilgan] | Account #1 to #6 rows observed in 7.4.6; real account cap NOT VERIFIED |
| LIM-050 | Pinned-chat shortcuts | 8 chats | windows | [E1 · ilovada kuzatilgan] | same keys serve folders when folders exist |

**Ogohlantirish:** E1 qiymat ilova yangilanganda **eskirishi** mumkin; registrda
`accessed_on` sanasi shu uchun saqlanadi.

---

### M25-040 · Eskirgan hujjatdan olingan chegara (E6, 1 ta)

| LIM | Nima | Qiymat | Dalil | Izoh |
|---|---|---|---|---|
| LIM-026 | Voice data chunk size | 1 KB | [E6 · SRC-025] | from the legacy pre-7.0 document; not restated in the current one |

E6 — **amaldagi** hujjatda takrorlanmagan qiymat. U tarixiy ma’lumot sifatida
saqlanadi va **joriy xatti-harakat** uchun asos boʻlmaydi (section 5.1).

---

### M25-041 · Registr qanday yangilanadi

1. Yangi chegara **manba bilan** topiladi (rasmiy hujjat yoki ilovada kuzatish).
2. `ASSETS/limits.csv` ga yangi qator qoʻshiladi: `lim_id` ketma-ket, `src_id`
   `sources.csv` da roʻyxatdan oʻtgan boʻlishi shart (QA **Q4**).
3. Uy modulida karta yoziladi yoki mavjud karta kengaytiriladi.
4. Shu skript qayta ishga tushiriladi — bu fayl yangilanadi.
5. `assemble_final.ps1` `FINAL/TELEGRAM_LIMITS_REFERENCE.md` ni qayta yozadi.
6. `qa_check.ps1` ishga tushiriladi (Q4 va Q5 registr muvofiqligini tekshiradi).

**Bogʻliq:** M49 (tekshirish va debug), M21 (API xatolari), M24 (chegaraga yetganda
qanday xato chiqadi)

---

## Qoplama (section 15)

Account Limits → M25-004 va akkaunt kategoriyasi · Group/Channel Limits → guruh va
kanal kategoriyalari · File Size Limits → fayllar kategoriyasi · Message Limits →
xabarlar va nosozlik kategoriyalari · Rate Limits → M24 (`FLOOD_WAIT`, `SLOWMODE_WAIT`)
va qidiruv kategoriyasi · Premium Limits → M25-004 (`premium`) · Business Limits →
M25-004 (`business`) · Bot Limits → botlar va Mini Apps kategoriyalari ·
Server-side Config → M25-003 · Platform-specific Limits → M25 E1 kartasi ·
Deprecated Limits → M25 E6 kartasi · Registry Maintenance → oxirgi karta.

**Jami kartalar:** M25-001 … M25-041

**Qayd:** bu fayl generate_limits_module.ps1 tomonidan 2026-11-28 kuni generatsiya
qilindi. Qoʻlda tahrirlanmaydi.
