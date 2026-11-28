# M32 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari). Registrda: `ASSETS/sources.csv`.
> **Qaydlar:** efir yoqilmadi (T2), yozuv olinmadi (H7), RTMP kaliti
> soʻralmadi va koʻrilmadi (H1), pullik izoh yuborilmadi (H13).

## Yangi manba **yoʻq** — lekin asosiy manba qayta oʻqildi

Bu modulda **yangi SRC yaratilmadi**. Sababi muhim va alohida qayd etildi
(**VR-053**):

| Manba | M13 da (2026-11-25) | M32 da (2026-11-27) |
|---|---|---|
| SRC-026 (`api/group-calls`) | sahifaning **bosh qismi** oʻqilgan | sahifa **toʻliq** oʻqildi — `offset` bilan **qolgan 43 000 belgi** |

**Nega bu muhim:** sahifa 82 873 belgi. Birinchi oʻqishda vosita faqat
**39 950** belgini matn sifatida qaytargan, qolgani esa **qisqartirilgan
tavsif** boʻlgan. Shu tavsif **xato** aytgan: «recording hujjatlanmagan» —
holbuki yozib olish **batafsil** hujjatlangan. Ya’ni **qisqartma yolgʻon
manfiy natija** bergan.

**Bugun sahifaning qolgan qismi `offset` bilan qayta oʻqildi** va u yerdan
M32 ning eng qimmatli faktlari chiqdi: stream kanallari, RTMP kalitini
**qayta tiklash** (`revoke`), modaratsiya metodlari va mute modelining uch
holati, efirni tugatish metodlari, ovoz diapazoni **1–20000**.

**Yangi loyiha qoidasi (VR-053):** sahifa **faqat** matni soʻzma-soʻz
olingan qismida «oʻqilgan» hisoblanadi. Qisqartma **dalil emas** va undan
«hujjatlanmagan» xulosasi **chiqarilmaydi**.

## Qayta ishlatilgan manbalar

| ID | M32 da nima uchun |
|---|---|
| **SRC-026** (`api/group-calls`) | Modulning deyarli butun mazmuni: rejalashtirish oynasi (**10 s – 8 kun**) va qoʻlda boshlash · eslatma obunasi va **777000** xizmat akkaunti · **yozib olish** (`video`, `video_portrait`, Saqlangan xabarlar) · sarlavha qoidalari · taklif havolasi va **`can_self_unmute`** notiq flagi · ommaviy/yopiq cheklovi · **qoʻl koʻtarish** va u ishlamaydigan joylar · **mute modelining uch holati** va admin nuansi · `join_muted` · **ovoz 1–20000** · `leaveGroupCall` va `discardGroupCall` · bitta efir qoidasi · **stream chegaralari 30/1000/100** · segment **1000 ms**, bufer **2000 ms**, `limit = 1024*1024`, `video_quality` 0/1/2 · **RTMP `revoke`** va kalitning sirligi · `checkGroupCall` **4 s**, qayta urinish **100 ms** · pullik izoh qoidalari va `BALANCE_TOO_LOW` |
| **SRC-087** (`api/config`) | Standart qiymatlar: `groupcall_video_participants_max` = **1000** va prozada «livestreams allow ∞ participants» · `conference_call_size_limit` = **200** · hamda M13 da raqamsiz qolgan uchta kalit: `group_call_message_length_limit` = **128**, `group_call_message_ttl` = **10**, `stars_groupcall_message_amount_max` = **35 000** |
| SRC-071 (`api/stars`) | Pullik izohlarning pul tomoni (uy moduli M27) |

## Registr boyitildi (O-10 naqshi)

M13 da uchta limit **faqat config kaliti** bilan yozilgan edi (son yoʻq).
Bugun ularning **hujjatlangan standartlari** topildi va izohga qoʻshildi —
`value` ustuni **oʻzgartirilmadi** (standart ≠ jonli qiymat):

| Limit | Kalit | Standart |
|---|---|---|
| LIM-023 | `group_call_message_length_limit` | **128** |
| LIM-024 | `group_call_message_ttl` | **10** |
| LIM-025 | `stars_groupcall_message_amount_max` | **35 000** |

## Tasdiqlangan (E2)
Rejalashtirish oynasi **10 soniya – 8 kun** va «oʻzi boshlanmaydi» qoidasi ·
`startScheduledGroupCall` va belgilangan vaqtdan oldin/keyin boshlash ·
`toggleGroupCallStartSubscription` ning ikki sharti va **777000** dan keladigan
eslatma · `toggleGroupCallRecord` ning toʻrt parametri va yozuvning
**Saqlangan xabarlarga** borishi · `record_video_active` va
`record_start_date` maydonlari · sarlavhaning **faqat** video chat/livestreamda
tahrirlanishi va standart holatda kanal nomini olishi ·
`exportGroupCallInvite` va **`can_self_unmute`** notiq flagi · havolaning
**yopiq** guruh/kanalda ishlamasligi · `inviteToGroupCall` va xizmat xabari ·
`raise_hand` va uning **RTMP / live story / konferensiyada** ishlamasligi ·
mute modelining **uch** holati va «darhol ochmaydi» mexanikasi ·
`manage_call` huquqi va **adminni jim ushlab turolmaslik** · `join_muted` ning
faqat non-RTMP da oʻzgarishi · **ovoz 1–20000**, 10000 = 100% ·
`leaveGroupCall` va `discardGroupCall` farqi va kim tugatishi ·
**bitta efir / bitta live story** qoidasi va `STORY_LIVE_ALREADY_%d` ·
`groupcall_video_participants_max` = **1000** va livestreamda **∞** ·
`conference_call_size_limit` = **200** · stream rejimi chegaralari
**~30 / 1000 / 100** va ularning **server tomonidan** boshqarilishi ·
segment **1000 ms**, bufer **2000 ms**, `scale` ning **deprecated** ekani,
boʻsh roʻyxatda **1 soniya** kutish · `upload.getFile` + `inputGroupCallStream`
va `limit = 1024*1024` · `video_quality` **0/1/2** · `stream_dc_id` ·
RTMP kalitining **sirligi**, bir xil kalitning qaytarilishi va **`revoke`** ·
`live_story` flagi · `checkGroupCall` **4 soniya** va `TIME_TOO_BIG` da
**100 ms** · pullik izohning minimal miqdori, **0 = bepul**,
`BALANCE_TOO_LOW` va `messages_enabled` · live story tugaganda media
`messageMediaDocument` ga aylanishi.

## NOT VERIFIED (ataylab, hujjat bermaydi)

| № | Nima | Karta |
|---|---|---|
| 1 | Yozib olishda ishtirokchilar **ogohlantiriladimi** | M32-006 |
| 2 | Yozuvning **vaqt chegarasi** | M32-006 |
| 3 | Yozib olish uchun **aniq admin huquqi** (faqat «Admins» deyilgan) | M32-006 |
| 4 | `join_muted` ning **standart** holati | M32-013 |
| 5 | `unmuted_video_limit` ning **soni** | M32-016 |
| 6 | Video chatdan ishtirokchini **olib tashlash** metodi (hujjatda faqat konferensiya uchun) | M32-011 |
| 7 | `raise_hand_rating`, `muted_by_you`, `volume_by_admin` ma’nosi | M32-010, M32-011, M32-014 |
| 8 | Efir **davomida** `revoke` ning ta’siri | M32-019 |
| 9 | **Boshlanmagan** rejalashtirilgan efirning taqdiri | M32-003 |

Shuningdek: `group_call_message_length_limit`, `group_call_message_ttl`,
`stars_groupcall_message_amount_max` va `stars_groupcall_message_limits`
sonlari **sahifada yoʻq** — ular faqat `api/config` **standarti** sifatida
ma’lum (LIM-023…LIM-025), ya’ni **jonli qiymat** emas.

**Hujjatdagi ehtimoliy nuqson (qayd etildi, tuzatilmadi):**
`phone.toggleGroupCallRecord` imzosida `video` va `video_portrait`
**ikkisi ham `flags.2`** ga biriktirilgan; sahifa bu holatni izohlamaydi
(M32-006).

## E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Efir yoqish boshqalarga **koʻrinadi** | T2 |
| Yozuv **boshqalarning** ovozini bulutga saqlaydi | H7 |
| RTMP kaliti ekranda **sir** sifatida chiqadi | H1 · §9.4 |
| Pullik izoh **pul** sarflaydi | H13 |

Shu sababli `practical_examples.md` da **toʻrt** mashq foydalanuvchiga
qoldirildi (yolgʻiz test kanalida) — ular loyihaga **E1** keltirishi va
yuqoridagi 1, 3, 4-boʻshliqlarni yopishi mumkin.

## Havoladan topilgan, lekin **oʻqilmagan**
`api/end-to-end/group-calls` (**SRC-033**, M13/M45 da) · `api/stories` ·
`api/links#video-chat-livestream-links` · `api/rights#anonymous-admins` ·
`api/datacenter` · `api/offsets` · `api/stars`.
Shuningdek sahifa **`tgcalls`** va **`tdesktop`** manba kodiga havola qiladi
(E3 imkoniyati) — bu modulda **oʻqilmadi**; ular M41/M44 uchun nomzod.
