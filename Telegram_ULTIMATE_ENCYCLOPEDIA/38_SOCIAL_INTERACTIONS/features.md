# M38 — SOCIAL INTERACTION SYSTEMS · funksiya kartalari

**Sana:** 2026-11-28 · **Dalil:** E2 (rasmiy API maqolalari va FAQ)
**Yangi manbalar:** SRC-120 … SRC-127 · **Qayta ishlatilgan:** SRC-004, SRC-106, SRC-109, SRC-119
**Limitlar:** LIM-206 … LIM-211

> **`[TEST-ACCT]`.** Bu modulda **izoh yozilmadi**, **muhokama guruhi
> ulanmadi**, **hech kim bloklanmadi va shikoyat qilinmadi** (T2/T3),
> **antispam yoqilmadi**. Hammasi **hujjat** asosida.
>
> ## Doira: M38 va qoʻshni modullar
>
> | Mavzu | Uy moduli |
> |---|---|
> | Kanal yaratish, obunachilar, postlar | **M06** |
> | Guruh rollari, ruxsatlar, **topiclar**, admin jurnali | **M05** |
> | Invayt havolalari | **M05** |
> | Qidiruv, oʻxshash kanallar, ommaviy post qidiruvi | **M15** |
> | Maxfiylik sozlamalari (kim yoza oladi) | **M02** |
> | **scam / fake / verified** yorliqlari va verifikatsiya | **M35** |
> | Reaksiyalar, soʻrovnomalar | **M26** |
> | Stars va pullik xabarlar | **M27** |
> | **Izohlar, treadlar, muhokama guruhi mexanikasi** | **M38** |
> | **Mentionlar (texnik tomoni)** | **M38** |
> | **Jamoalar (Communities)** | **M38** |
> | **Antispam, bloklash roʻyxati, shikoyat** | **M38** |
> | **Himoyalangan kontent (noforwards)** | **M38** ← yangi uy |
> | **Fakt-tekshiruv yorliqlari** | **M38** ← yangi uy |
>
> ## Metodologiya: uch qatlam (VR-061) va **teskari natija**
>
> | Qatlam | Manba | Nimani berdi |
> |---|---|---|
> | **Foydalanuvchi** | `telegram.org/faq` (SRC-004) | **Jamoalar**, kanalga shaxsiy xabar, hashtag, shikoyat tugmasi |
> | **API maqolasi** | SRC-120 … SRC-127 | treadlar, mentionlar, antispam, bloklash, himoyalangan kontent, fakt-tekshiruv |
> | **Indeks** | `core.telegram.org/api` (SRC-119) | qaysi mavzuga **maqola yoʻqligi** |
>
> **M36 da sxema bor edi, maqola yoʻq edi. Bu yerda teskarisi:**
> **Jamoalar (Communities)** FAQ da **batafsil** tushuntirilgan, lekin API
> indeksida **umuman havola yoʻq** (M38-014). Ya’ni «hujjatlanmagan»
> degani **qaysi qatlamda** ekanini aytmasdan ma’nosiz.
>
> **FAQ bu safar deyarli toʻliq verbatim oʻqildi** — 133 187 belgidan
> faqat **≈66 belgi** (ikki kichik boʻshliq) oʻqilmay qoldi, ular ham
> havola ichida. Shuning uchun bu moduldagi «FAQ da yoʻq» xulosalari
> avvalgi modullarnikidan **kuchliroq**.

---

## A. Izohlar va treadlar

### M38-001 · Tread nima va u **qanday paydo boʻladi**
Tread — guruhdagi yoki kanaldagi xabarga javoblar zanjiri. [E2|SRC-120]

**Uch qoida:** [E2|SRC-120]
1. tread odatda **avtomatik** yaratiladi — kimdir xabarga javob yozsa;
2. 420-xabarga **barcha** javoblar **420-tread** ga tegishli;
3. **treadda yozilgan javob yangi tread ochmaydi**.

Tread raqami `messageReplyHeader` ning **`reply_to_top_id`** maydonida
keladi. [E2|SRC-120]

**Rasmiy manbalar:** SRC-120 · **Bogʻliq:** M03 (javob berish)

---

### M38-002 · `messageReplies` — treadning holati bitta obyektda
```
messageReplies#83d60fc2 flags:# comments:flags.0?true replies:int
  replies_pts:int recent_repliers:flags.1?Vector<Peer>
  channel_id:flags.0?long max_id:flags.2?int read_max_id:flags.3?int
```
[E2|SRC-120]

| Maydon | Nima uchun |
|---|---|
| `comments` | bu **kanal izohi** ekanini bildiradi |
| `replies` | javoblar **soni** |
| `recent_repliers` | **oxirgi izoh yozganlar** (avatarlar uchun) |
| `channel_id` | **bogʻlangan muhokama guruhi** IDsi |
| `read_max_id` | «oxirgi **oʻqilgan** tread javobi» IDsi |

Xabarda esa `replies:flags.23?MessageReplies` maydoni turadi. [E2|SRC-120]

> **Diqqat:** sahifa `comments`, `max_id` va `channel_id` ni **alohida
> ta’riflamaydi** — ularning ma’nosi `api/discussion` dan tiklanadi
> (M38-004). Bu uch qatlamning **ichida ham** boʻlinish borligini
> koʻrsatadi.

**Rasmiy manbalar:** SRC-120, SRC-121

---

### M38-003 · Treadni oʻqish — **ikki** maqola, **ikki** metod
| Manba | Qaysi metodni beradi |
|---|---|
| `api/threads` | **faqat** `messages.search` (`top_msg_id` = tread IDsi) [E2|SRC-120] |
| `api/discussion` | **`messages.getDiscussionMessage#446972fd`** [E2|SRC-121] |

`messages.getDiscussionMessage` javobida: `messages`, `max_id`,
`read_inbox_max_id`, `read_outbox_max_id`, `unread_count`, `chats`,
`users`. Xabarlar **teskari xronologik** tartibda keladi va
**oxirgisi** — avto-forward qilingan kanal posti. [E2|SRC-121]

**Manfiy natija (VR-059):** `messages.getReplies` **ikkala sahifada ham
eslatilmagan** (qidirildi). [E2|SRC-120, SRC-121]

**Rasmiy manbalar:** SRC-120, SRC-121

---

### M38-004 · **Kanal izohi — alohida mexanizm emas**
Bu modulning eng muhim texnik topilmasi:

> «The comment section of a channel post is **simply the message thread
> of the automatically forwarded channel message** in the linked
> discussion supergroup.» [E2|SRC-121]

Ya’ni:
1. kanalga post joylanadi;
2. post **avtomatik** bogʻlangan guruhga forward qilinadi va u yerda
   **qadab qoʻyiladi**;
3. oʻsha forward xabarining **treadi** — bu «izohlar boʻlimi».

**Natijalari:** [E2|SRC-121]
- `replies.channel_id` — bogʻlangan **supergruppa** IDsi;
- `replies.recent_repliers` — oldindan koʻrsatish uchun oxirgi izohchilar;
- `replies.max_id` oxirgi izoh IDsini, `replies_pts` esa avto-forward
  xabarining PTS ini «**oʻz ichiga olishi mumkin**» (kafolat emas).

> **Amaliy xulosa:** izohlar **guruhda** yashaydi, kanalda emas. Guruhdan
> chiqib ketgan odam izohlarini **ham** yoʻqotadi; guruh oʻchirilsa —
> izohlar **butunlay** yoʻqoladi.

**Rasmiy manbalar:** SRC-121 · **Bogʻliq:** M06, M05

---

### M38-005 · Muhokama guruhini ulash — **tartib muhim**
| Qadam | Metod |
|---|---|
| Nomzodlarni olish | `channels.getGroupsForDiscussion#f5dad378` |
| **Oldin**: tarixni ochish | `channels.togglePreHistoryHidden#eabbb94c` |
| Ulash | `channels.setDiscussionGroup#40582bb2 broadcast:InputChannel group:InputChannel` |

[E2|SRC-121]

**Ikki shart:** [E2|SRC-121]
- **oddiy guruh** avval **supergruppaga** oʻtkazilishi kerak;
- ulashdan **oldin** `togglePreHistoryHidden` chaqirilishi kerak — ya’ni
  yangi izohchilar **eski tarixni** koʻra olishi shart.

Natija `channelFull.linked_chat_id` (`flags.14`) da koʻrinadi. [E2|SRC-121]

> **Maxfiylik oqibati:** muhokama guruhini ulash **guruh tarixini ochadi**.
> Bu — sozlama emas, **oldindan shart** (→M02, M05).

**Rasmiy manbalar:** SRC-121

---

### M38-006 · Bitta postning izohini **oʻchirish**
> «the comment section of a particular post can be disabled by
> **removing the auto-forwarded channel post message** from the
> discussion group.» [E2|SRC-121]

Ya’ni alohida «izohni oʻchirish» tugmasi emas — **guruhdagi forward
xabarini** oʻchirish kerak (M38-004 ning bevosita natijasi).

**Rasmiy manbalar:** SRC-121

---

### M38-007 · `@replies` — guruhga qoʻshilmagan odam uchun xizmat chati
Foydalanuvchi muhokama guruhiga **qoʻshilmagan** boʻlsa ham, javoblar
haqida xabardor boʻlishi uchun **maxsus `@replies` username** ishlatiladi;
yangilanishlar `updateNewChannelMessage` va `updateNewMessage` orqali
keladi. [E2|SRC-121]

Uni **oʻchirish**: `contacts.blockFromReplies#29a8962c`. [E2|SRC-121]

> Bu metod **faqat shu sahifada** uchraydi — `api/block` da **yoʻq**
> (M38-018). Ya’ni «bloklash» mavzusi **ikki** sahifaga boʻlingan.

**Rasmiy manbalar:** SRC-121 · **Bogʻliq:** M17

---

### M38-008 · Izoh yozish uchun **a’zolik talabi**
`channels.toggleJoinToSend#e4cb9580` yoqilgan boʻlsa, guruhga
qoʻshilmagan foydalanuvchi yoza olmaydi va **`CHAT_GUEST_SEND_FORBIDDEN`**
xatosini oladi. [E2|SRC-121]

**Rasmiy manbalar:** SRC-121 · **Bogʻliq:** M05

---

## B. Mentionlar

### M38-009 · Uch konstruktor, uch vazifa
| Konstruktor | Qachon |
|---|---|
| `messageEntityMention#fa04579d` | **server oʻzi** yaratadi: «generated automatically server-side for @usernames … no need to provide it manually» |
| `inputMessageEntityMentionName#208e68c9` | **yuborishda**: «allows mentioning a user inline, **even for users that don’t have a @username**» |
| `messageEntityMentionName#dc7b1140` | yuqoridagining **kelgan** koʻrinishi |

[E2|SRC-123]

> **Amaliy ma’nosi:** `@username` ni **qoʻlda belgilash shart emas**;
> username**siz** odamni esa **faqat** `inputMessageEntityMentionName`
> (`user_id`) bilan eslatish mumkin.

**Rasmiy manbalar:** SRC-123 · **Bogʻliq:** M03 (matn formatlash)

---

### M38-010 · Oʻqilmagan mentionlar — alohida hisoblagich
| Nima | Qayerda |
|---|---|
| Xabarda | **`mentioned`** flagi |
| Chat roʻyxatida | `dialog.unread_mentions_count` — «to isolate chats with unread mentions» |
| Interfeys | koʻk mention indikatori + **`@` tugmasi** |
| Navigatsiya | `messages.getUnreadMentions` (qayta-qayta bosilganda) |
| Hammasini oʻqildi qilish | `messages.readMentions` — «When the last unread mention is read, **or when long-clicking on the @ button**» |

[E2|SRC-123]

**Manfiy natijalar (VR-059):** sahifa `media_unread` ni **sanaydi, lekin
tushuntirmaydi**; bildirishnoma sozlamalari bilan bogʻliqlik
**yozilmagan**; `top_msg_id` maydoni **bor**, lekin **nimaligi
tushuntirilmagan** va **topiclar eslatilmagan**. [E2|SRC-123]

**Rasmiy manbalar:** SRC-123 · **Bogʻliq:** M17, M37-005

---

### M38-011 · Kimni eslatish mumkin — va **kutilmagan** javob
`channels.getParticipants` + **`channelParticipantsMentions`** filtri
(`q` qidiruv qatori bilan kuchaytiriladi). [E2|SRC-123]

> **Muhimi:** bu filtr **a’zo boʻlmagan** foydalanuvchilarni ham
> qaytaradi — **izoh boʻlimida yozgan** kanal foydalanuvchilarini. [E2|SRC-123]

Ya’ni izoh yozgan odam **guruh a’zosi boʻlmasa ham** mention
roʻyxatida chiqadi (M38-004 ning yana bir natijasi).

**Rasmiy manbalar:** SRC-123

---

## C. Hashtag va cashtag

### M38-012 · Hashtag — **foydalanuvchi qatlamida bor, API qatlamida yoʻq**
FAQ ikki joyda eslatadi: [E2|SRC-004]
- «support replies, mentions and **hashtags**»;
- «**Chat-specific hashtags** like `#travel@groupname`».

**API tomonida:** [E2|SRC-119, SRC-123]
- `core.telegram.org/api` indeksida **hashtag maqolasi yoʻq**;
- `api/mentions` hashtaglarni **umuman eslatmaydi** (qidirildi).

**Cashtag (†):** FAQ da **yoʻq** (toʻliq verbatim matnda qidirildi),
indeksda ham **yoʻq**. [E2|SRC-004, SRC-119]

> **Xulosa:** `#travel@groupname` sintaksisi **hujjatlangan**, qolgan
> hammasi (qidiruv, indekslash, cashtag) — **NOT VERIFIED**
> (M38-024, 1-band). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-004, SRC-119, SRC-123 · **Bogʻliq:** M15

---

## D. Jamoalar (Communities)

### M38-013 · Jamoa nima — FAQ **batafsil** tushuntiradi
| Savol | FAQ javobi |
|---|---|
| Nima u? | «A Community links **several groups, channels and bots** together around one topic» [E2|SRC-004] |
| A’zo nima koʻradi? | «Members of a community can **see its other chats and join them without an invite link**.» [E2|SRC-004] |
| Koʻrinish darajasi | «Chats in a community can be **Visible to all members**, or **Hidden** from everyone except community admins and the members of that chat.» [E2|SRC-004] |
| Kim chat qoʻshadi? | «**any member** can add more chats … admins can restrict this, in which case new chats are shown as **suggestions**» [E2|SRC-004] |
| Chat roʻyxatida | «a community can be shown as **one item that expands** when you open it» [E2|SRC-004] |

Guruhlar savolidagi qisqa ta’rif: «Link several groups, channels and bots
into one community that members can **browse and join without invite
links**.» [E2|SRC-004]

**FAQ nima demaydi:** jamoa **qanday yaratilishi** va jamoaning **oʻziga**
qoʻshilish qoidalari. [E2|SRC-004]

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M05, M06

---

### M38-014 · Jamoalar — **M36 ning teskarisi**
| Qatlam | Natija |
|---|---|
| **FAQ** | **toʻliq** tushuntirilgan (M38-013), hatto alohida savol sarlavhasi bor |
| **API indeksi** | «communities» uchun **havola yoʻq** (toʻliq oʻqildi) [E2|SRC-119] |
| **API maqolasi** | **yoʻq** |

> **Metodologik saboq.** M36 da **venue** sxemada bor edi, lekin
> maqolasi yoʻq edi — ya’ni **texnik** qatlam bor, **foydalanuvchi**
> qatlami yoʻq. Bu yerda **aksincha**: foydalanuvchi qatlami **bor**,
> texnik qatlam **yoʻq**.
>
> Shuning uchun jamoalarning **texnik** tomoni (qaysi konstruktor,
> qanday chaqiriladi, chegaralar) bu loyihada **NOT VERIFIED**
> (M38-024, 2-band). [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-004, SRC-119

---

### M38-015 · Topiclar →**M05**
FAQ: «**Split group discussions into topics** — each with its own chat
history, shared media and notification settings, like classic forums.
Topics can be shown as **tabs**.» [E2|SRC-004]

Texnik tomoni — `core.telegram.org/api/forum` (indeksda **«Forums»**
nomi bilan turadi) va **M05** moduli. Bu yerda **stub**. [E2|SRC-119]

**Manfiy natija:** `api/threads` va `api/discussion` **topiclarni
eslatmaydi** — faqat `messageReplyHeader.forum_topic` bayrogʻi va
kanalning `forum` flagi sxemada koʻrinadi. [E2|SRC-120, SRC-121]

**Bogʻliq:** M05

---

## E. Kanalga shaxsiy xabar va taklif qilingan postlar (†)

### M38-016 · Direct Messages — **obunachi → kanal egasi**
FAQ ning «Can channels and subscribers talk to each other?» javobi uch
mexanizmni ajratadi: [E2|SRC-004]

| Mexanizm | FAQ soʻzlari |
|---|---|
| **Shaxsiy xabar** | «Channel owners can turn on **Direct Messages** so subscribers can send them private messages — **without the channel owner having to share their personal account**.» |
| **Haq** | «Channel owners can set a **fee in Stars** for each direct message, to keep their inbox manageable.» |
| **Taklif qilingan post** | «Subscribers can also **suggest posts** … The owner can **review them, edit them, schedule them or reject them**.» |
| **Izohlar** | «Channels can also add a **discussion group** — every post then gets a **comments button**.» |

**FAQ nima demaydi:** **kim izoh yoza oladi** (obunachimi, hammami). [E2|SRC-004]

> **Egalik:** Stars narxi → **M27**, kanal tomoni → **M06**, obunachi
> ishonchi («Profile Rating» — «help channel owners see that you can be
> trusted for **Suggested Posts**») → **M35/M38-021**. [E2|SRC-004]

**Rasmiy manbalar:** SRC-004 · **Bogʻliq:** M06, M27

---

## F. Moderatsiya

### M38-017 · Antispam — **faqat supergruppa**, va **bot oʻzi koʻrinmaydi**
| Nima | Qiymat |
|---|---|
| Yoqish | `channels.toggleAntiSpam#68f3e4eb` |
| Holat | `channelFull.antispam` (`flags2.1`) |
| Shart | «supergroups with a **certain number of members**» — son **berilmagan**, kalit: `telegram_antispam_group_size_min` [LIM-206] |
| Bot | IDsi `telegram_antispam_user_id` konfiguratsiyasida [LIM-207] |
| Xato tuzatish | `channels.reportAntiSpamFalsePositive#a850a693` |

[E2|SRC-124]

**Nima qiladi:** «automatically **deleting** spam messages using the
official Telegram Antispam bot» — ya’ni **belgilamaydi, oʻchiradi**.
Oʻchirishlar **admin jurnalida** `channelAdminLogEventActionDeleteMessage`
sifatida koʻrinadi va aynan oʻshandan **xato** haqida xabar beriladi. [E2|SRC-124]

**Eng gʻalati tafsilot:** bot **a’zo ham, admin ham boʻlishi shart emas**,
lekin mijoz uni **baribir admin roʻyxatida koʻrsatishi** kerak —
`channels.editAdmin` chaqirmasdan. [E2|SRC-124]

**FAQ tomoni:** «In large groups, enable **Aggressive Anti-Spam** to use
Telegram’s full set of anti-spam tools in your chat.» [E2|SRC-004]

**Limitlar:** LIM-206, LIM-207 · **Rasmiy manbalar:** SRC-124, SRC-004 · **Bogʻliq:** M05

---

### M38-018 · Bloklash — **bitta emas, ikkita** roʻyxat
| Metod | Izoh |
|---|---|
| `contacts.block#2e2e8734` / `contacts.unblock#b550d328` | `my_stories_from` bayrogʻi bilan |
| `contacts.getBlocked#9a868f80` | sahifalab olish |
| `contacts.setBlocked#94c65c76` | **butun roʻyxatni** bir yoʻla almashtiradi |

[E2|SRC-125]

**Ikki roʻyxat:** [E2|SRC-125]
- **asosiy**: «won’t be able to **write messages** to you, view your
  **status, photo, and stories**»;
- **story roʻyxati** (`my_stories_from`): «won’t be able to view your
  **stories**» — xolos.

**Yangilanish:** `updatePeerBlocked` **barcha** sessiyalarga boradi,
**bloklangan peerdan tashqari** — ya’ni odam bloklanganini bilmaydi. [E2|SRC-125]

**Manfiy natija:** roʻyxat uzunligi uchun **hech qanday son yoki kalit
berilmagan**. [E2|SRC-125]

**Qoʻshimcha:** `@replies` xizmatidan bloklash **boshqa** metod bilan —
`contacts.blockFromReplies` (M38-007). [E2|SRC-121]

**Rasmiy manbalar:** SRC-125, SRC-121 · **Bogʻliq:** M02

---

### M38-019 · Shikoyat (report) — **API maqolasi yoʻq**
| Qatlam | Natija |
|---|---|
| **API indeksi** | «reporting / abuse» uchun **havola yoʻq** (toʻliq oʻqildi) [E2|SRC-119] |
| **FAQ** | **bor**: «All Telegram apps have **’Report’ buttons**» [E2|SRC-004] |

FAQ ning boshqa qaydlari: [E2|SRC-004]
- taqlidchi uchun: «If a scammer is **pretending to be you**, please
  contact **@NoToScam**»;
- cheklangan akkaunt: «If your account has been **restricted** because of
  **reports from other users**…» (→M24);
- kerak boʻlmagan xabarlar: «When users **report** unwanted messages from
  a Telegram account…» (→M02, M24).

> **Xulosa:** shikoyat **oqimi** (qaysi metod, qanday sabablar,
> natija qancha vaqtda) **hujjatlanmagan** (M38-024, 4-band).
> [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-119, SRC-004 · **Bogʻliq:** M24, M45

---

## G. Ishonch signallari va kontent himoyasi

### M38-020 · Fakt-tekshiruv yorliqlari — **kim qoʻshadi** degan savol
> «Fact-checks may be created, deleted and edited by **independent
> fact-checkers**» [E2|SRC-126]

```
factCheck#b89bfccf flags:# need_check:flags.0?true country:flags.1?string
  text:flags.1?TextWithEntities hash:long
```
Xabarda: `factcheck:flags2.3?FactCheck`. [E2|SRC-126]

| Maydon | Ma’nosi |
|---|---|
| `need_check` | toʻliq matn **kelmagan** — `messages.getFactCheck` bilan olinadi |
| `country` | mamlakat kodi — lekin **qaysi mamlakatda ishlashi yozilmagan** |
| `hash` | kesh kaliti |

**Metodlar:** `messages.getFactCheck#b9cdc5ee` ·
`messages.editFactCheck#0589ee75` · `messages.deleteFactCheck#d1da940c`. [E2|SRC-126]

**Mijoz qoidasi:** soʻrovlarni birlashtirish va **80 ms** kechiktirish
[LIM-208]; toʻliq matnni `hash` boʻyicha keshlash. [E2|SRC-126]

**Manfiy natijalar:** foydalanuvchi yorliqni **yopa oladimi** —
**eslatilmagan**; `factcheck_length_limit` kaliti **bor**, soni **yoʻq**
[LIM-209]. [E2|SRC-126]

**Limitlar:** LIM-208, LIM-209 · **Rasmiy manbalar:** SRC-126 · **Bogʻliq:** M35

---

### M38-021 · scam / fake / verified →**M35** (stub)
Bu yorliqlar **M35** da yozilgan: `user` va `channel` konstruktorlaridagi
`scam`, `fake`, `verified` bayroqlari (M35-028), verifikatsiya shartlari
(M35-019 … M35-022), `telegram.org/verify` (SRC-106). Bu yerda
**takrorlanmaydi**. [E2|SRC-109, SRC-106]

**Yangi qoʻshimcha (FAQ dan):** «**Profile Rating**» tushunchasi —
«help channel owners see that you can be trusted for **Suggested
Posts**». FAQ da «fake» soʻzi **umuman yoʻq** (toʻliq verbatim matnda
qidirildi) — ya’ni yorliq **API da bor**, **FAQ da tushuntirilmagan**. [E2|SRC-004]

**Bogʻliq:** M35, M06

---

### M38-022 · Himoyalangan kontent — **nimani toʻsadi va hujjat nimani demaydi**
> «prevents **screenshots, copying**, disables message **forwards** and
> limits the ability to **save media** from posts.» [E2|SRC-122]

**Toʻrt qamrov:** [E2|SRC-122]

| Qayerda | Kim yoqadi |
|---|---|
| Guruh/kanal | **ega** — butun chat uchun |
| Shaxsiy chat | **foydalanuvchi**; **Premium talab qilinadi** (`pm_noforwards`) |
| Bot xabari | bot **har bir xabar** uchun alohida, chat sozlamasidan qat’i nazar |
| Story | alohida story uchun |

**Bayroqlar va metodlar:** `chat.noforwards`, `channel.noforwards`,
`message.noforwards` (**faqat botlar uchun**), `storyItem.noforwards`,
`messages.toggleNoForwards`, `stories.sendStory` ning `noforwards`
bayrogʻi; `userFull` da `noforwards_my_enabled` va
`noforwards_peer_enabled`. Xatolar: **`CHAT_FORWARDS_RESTRICTED`**,
`REQUEST_MSG_EXPIRED`. Soʻrov muddati — `no_forwards_request_expire_period`
kaliti, **son berilmagan** [LIM-210]. [E2|SRC-122]

**Eng muhim jumla — bu mijozga qoʻyilgan talab:**

> «must still be treated **as if** the message `noforwards` flag was set
> (i.e. forwards, downloads, copying, screenshots **must be disabled**)» [E2|SRC-122]

**Hujjat nima demaydi (VR-059):** sahifada **bironta ham ogohlantirish
yoʻq** — screenshot ni chetlab oʻtish, oʻzgartirilgan mijoz yoki ikkinchi
qurilmadagi kamera haqida **hech narsa yozilmagan**; **majburlash
qanday ishlashi** ham tasvirlanmagan. [E2|SRC-122]

> **Shuning uchun:** «himoyalangan kontentni saqlab boʻlmaydi» degan
> da’vo bu loyihada **qilinmaydi** — hujjat buni **mijozga qoʻyilgan
> qoida** sifatida yozadi, **texnik kafolat** sifatida emas. Bu farqning
> xavfsizlik ma’nosi **M45** da yoziladi. [NOT VERIFIED·E5] (M38-024, 6-band)

**Maxfiy chatlar va pullik media bu sahifada eslatilmagan.** [E2|SRC-122]

**Limitlar:** LIM-210 · **Rasmiy manbalar:** SRC-122 · **Bogʻliq:** M45, M27, M12

---

## H. Oʻxshash kanallar →M15 (stub)

### M38-023 · Tavsiyalar — **Premium farqi natijada koʻrinadi**
`channels.getChannelRecommendations#25a71742` (kanallar) va
`bots.getBotRecommendations#a1b70815` (botlar). Tanlov asosi:
«selected based on **similarities in their subscriber bases**». [E2|SRC-127]

**Premium farqi — nozik:** Premiumsiz foydalanuvchi «may get a **reduced
result set**», va bu **javob turidan** bilinadi: [E2|SRC-127]

| Kim | Kanallar | Botlar |
|---|---|---|
| Premiumsiz | `messages.chatsSlice` — `count` qaytganidan **katta** | `users.usersSlice` |
| Premium | `messages.chats` | `users.users` |

Kalitlar: `recommended_channels_limit_default` / `…_premium` — **son
berilmagan** [LIM-211]; botlar uchun **alohida kalit nomlanmagan**. Kanal
egasining **chiqib ketish** imkoni **eslatilmagan**. [E2|SRC-127]

**Limitlar:** LIM-211 · **Rasmiy manbalar:** SRC-127 · **Bogʻliq:** M15, M10

---

## I. Topilmagan seed

### M38-024 · «Raqamli farovonlik» (digital wellbeing †) — **NOT FOUND**
**Qidirilgan atamalar:** `digital wellbeing` · `wellbeing` · `screen
time` — FAQ ning **deyarli toʻliq verbatim** matnida **topilmadi**;
`core.telegram.org/api` indeksida ham **havola yoʻq**. [E2|SRC-004, SRC-119]

> §15 ning «mavjudligini tekshir» talabi bajarildi: **bu seed uchun
> funksiya topilmadi**. Eng yaqin narsalar — **ovozsiz rejim** va
> **arxiv** (→M17, M04), lekin ular «raqamli farovonlik» deb
> nomlanmaydi. Holat: **NOT FOUND** (oʻylab topilmaydi).

**Rasmiy manbalar:** SRC-004, SRC-119

---

## J. Qarzlar daftari

### M38-025 · `NOT VERIFIED` roʻyxati (7 band)
| № | Nima aniqlanmadi | Qidirilgan atamalar | Qaysi dalil yopadi |
|---|---|---|---|
| 1 | Hashtag **qidiruvi/indekslashi**, **cashtag** | hashtag · cashtag · `#travel@groupname` | API maqolasi yoki E1 |
| 2 | **Jamoalarning texnik tomoni** (konstruktor, chegaralar) | community · communities | API maqolasi (hozircha **yoʻq**) |
| 3 | **Kim izoh yoza oladi** (obunachimi, hammami) | comment · who can comment | FAQ yangilanishi yoki E1 |
| 4 | **Shikoyat oqimi** (metod, sabablar, natija) | report · abuse · complaint | API maqolasi (hozircha **yoʻq**) |
| 5 | Fakt-tekshiruvni foydalanuvchi **yopa oladimi**, `country` qoidasi | dismiss · hide · country | API maqolasi yangilanishi |
| 6 | Himoyalangan kontentning **majburlash kuchi** | screenshot · bypass · enforce | — (hujjat **jim**; xulosa **M45** da) |
| 7 | Antispam **a’zo soni** chegarasi va bot IDsi | number of members · size · limit | `api/config` qiymatlari (→O-10 naqshida) |

---

## K. Uch qatlamning qisqa hisoboti

### M38-026 · Qaysi savolga qaysi qatlam javob berdi
| Savol | FAQ | API maqolasi | Indeks |
|---|---|---|---|
| Kanal izohi qanday ishlaydi? | «comments button» | **toʻliq mexanika** | havola bor |
| Jamoa nima? | **toʻliq** | — | **havola yoʻq** |
| Mention qanday saqlanadi? | — | **toʻliq** | havola bor |
| Hashtag? | **sintaksis** | — | **havola yoʻq** |
| Antispam? | «Aggressive Anti-Spam» | **metodlar** | havola bor |
| Bloklash nimani toʻsadi? | qisman | **toʻliq** | havola bor |
| Shikoyat qanday yuboriladi? | «Report buttons» | — | **havola yoʻq** |
| Himoyalangan kontent? | «don’t allow forwarding» | **toʻliq** | havola bor |
| Raqamli farovonlik? | **yoʻq** | **yoʻq** | **yoʻq** |

> **Saboq:** bu modulda **toʻrtta** mavzu (jamoalar, hashtag, shikoyat,
> farovonlik) uchun **API maqolasi umuman yoʻq**, lekin ulardan
> **uchtasi** FAQ da **bor**. Ya’ni «hujjatlanmagan» degan xulosa
> **qatlamni nomlamasdan** yozilmaydi (VR-061 va VR-062 qoidalari).
