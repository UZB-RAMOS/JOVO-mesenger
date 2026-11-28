# M38 — Manbalar va tekshiruv yozuvi

**Sana:** 2026-11-28 · **Modul:** M38 SOCIAL INTERACTION SYSTEMS

---

## 1. VR-056 oldindan tekshiruvi

| Tekshiruv | Natija |
|---|---|
| `limits.csv` da `module=M38` | **0** yozuv → LIM-206 dan boshlandi |
| `sources.csv` da M38 ni koʻrsatuvchi manbalar | **2** ta — **SRC-106** (`telegram.org/verify`) va **SRC-109** (`constructor/user`), ikkalasini **M35** yozgan → **qayta ishlatildi**, takroriy SRC **yaratilmadi** |
| Bu modul uchun kerak boʻlgan 8 URL registrda | **0** — hammasi yangi (SRC-120 … SRC-127) |

---

## 2. Oʻqilgan manbalar (VR-053: hajm va oʻqilgan oraliq)

| SRC | URL | Hajmi | Qancha oʻqildi |
|---|---|---|---|
| **SRC-004** | `telegram.org/faq` | 133 187 belgi | **≈133 121 belgi verbatim** — toʻrt `offset` boʻlagida; **faqat ≈66 belgi** (ikki boʻshliq: 79 934–79 967 va 119 934–119 967) oʻqilmadi, ikkalasi ham **havola ichida** |
| **SRC-119** | `core.telegram.org/api` (indeks) | 27 573 belgi | **toʻliq** |
| **SRC-120** | `core.telegram.org/api/threads` | 5 214 belgi | **toʻliq** |
| **SRC-121** | `core.telegram.org/api/discussion` | 14 774 belgi | **toʻliq** |
| **SRC-122** | `core.telegram.org/api/content-protection` | 17 590 belgi | **toʻliq** |
| **SRC-123** | `core.telegram.org/api/mentions` | 7 079 belgi | **toʻliq** |
| **SRC-124** | `core.telegram.org/api/antispam` | 5 390 belgi | **toʻliq** |
| **SRC-125** | `core.telegram.org/api/block` | 3 312 belgi | **toʻliq** |
| **SRC-126** | `core.telegram.org/api/factcheck` | 5 297 belgi | **toʻliq** |
| **SRC-127** | `core.telegram.org/api/recommend` | 3 981 belgi | **toʻliq** |

> **Bu modulning dalil sifati — loyihadagi eng yuqorisi.** Sakkizta API
> sahifasi **toʻliq** oʻqildi, FAQ esa **deyarli toʻliq verbatim**
> (**99,95 %**). Shuning uchun bu yerdagi **manfiy** xulosalar
> («FAQ da yoʻq») avvalgi modullarnikidan **kuchliroq**: M35 da FAQ ning
> 60 % i, M37 da ham 60 % i oʻqilgan edi.

---

## 3. Uch qatlam jadvali (VR-061)

| Qatlam | Nimani **berdi** | Nimani **bermadi** |
|---|---|---|
| **FAQ** (SRC-004) | Jamoalar, Direct Messages, Suggested Posts, hashtag sintaksisi, «Report» tugmasi, Aggressive Anti-Spam, Profile Rating | izohni kim yoza oladi, jamoa qanday yaratiladi, shikoyat oqimi |
| **API maqolalari** (SRC-120 … SRC-127) | treadlar, izoh mexanikasi, mentionlar, antispam, bloklash, himoyalangan kontent, fakt-tekshiruv, tavsiyalar | jamoalar, hashtag, cashtag, shikoyat, farovonlik |
| **Indeks** (SRC-119) | qaysi mavzuga **maqola borligi** | — (indeksning oʻzi **manfiy** dalil beradi) |

---

## 4. Tasdiqlangan asosiy da’volar (E2)

1. «All replies to message 420 belong to thread ID 420» mazmunidagi
   qoida: tread `reply_to_top_id` bilan belgilanadi; **treadda tread
   ochilmaydi**. [SRC-120]
2. `messageReplies#83d60fc2` — `comments`, `replies`, `replies_pts`,
   `recent_repliers`, `channel_id`, `max_id`, `read_max_id`
   («the message ID of the latest read thread reply»). [SRC-120]
3. «The comment section of a channel post is **simply the message thread
   of the automatically forwarded channel message** in the linked
   discussion supergroup.» [SRC-121]
4. «A discussion group can be associated to a channel using
   **channels.setDiscussionGroup**»; nomzodlar
   `channels.getGroupsForDiscussion`; oddiy guruh **supergruppaga**
   oʻtkaziladi; **oldin** `channels.togglePreHistoryHidden`;
   `channelFull.linked_chat_id` (`flags.14`). [SRC-121]
5. «the comment section of a particular post can be **disabled by
   removing the auto-forwarded channel post message**». [SRC-121]
6. `messages.getDiscussionMessage#446972fd`; javobdagi xabarlar
   «in a **reverse chronological order**», oxirgisi — avto-forward post. [SRC-121]
7. `@replies` xizmati va `contacts.blockFromReplies#29a8962c`;
   `channels.toggleJoinToSend#e4cb9580` + **`CHAT_GUEST_SEND_FORBIDDEN`**. [SRC-121]
8. `messageEntityMention` «generated **automatically server-side**»;
   `inputMessageEntityMentionName` «even for users that **don’t have a
   @username**»; `messageEntityMentionName` — uning kelgan koʻrinishi. [SRC-123]
9. `dialog.unread_mentions_count`; `messages.getUnreadMentions`;
   `messages.readMentions` («or when **long-clicking** on the @ button»). [SRC-123]
10. `channelParticipantsMentions` **a’zo boʻlmagan** izohchilarni ham
    qaytaradi; `q` bilan kuchaytiriladi. [SRC-123]
11. Antispam: **supergruppalar**, `channels.toggleAntiSpam#68f3e4eb`,
    `channelFull.antispam`, `channels.reportAntiSpamFalsePositive#a850a693`,
    «automatically **deleting** spam messages»; bot **a’zo/admin boʻlishi
    shart emas**, lekin admin roʻyxatida **koʻrsatilishi** kerak. [SRC-124]
12. Bloklash: `contacts.block` / `unblock` / `getBlocked` / `setBlocked`;
    `my_stories_from` — **ikkinchi roʻyxat**; «won’t be able to write
    messages to you, view your **status, photo, and stories**»;
    `updatePeerBlocked` **bloklangan peerga yuborilmaydi**. [SRC-125]
13. Fakt-tekshiruv: «created, deleted and edited by **independent
    fact-checkers**»; `factCheck#b89bfccf` (`need_check`, `country`,
    `text`, `hash`); `messages.getFactCheck` / `editFactCheck` /
    `deleteFactCheck`; «postpone fetching by **80ms**». [SRC-126]
14. Himoyalangan kontent: «prevents **screenshots, copying**, disables
    message **forwards** and limits the ability to **save media** from
    posts»; shaxsiy chat uchun **Premium** (`pm_noforwards`); bot
    xabarlari alohida; `messages.toggleNoForwards`;
    **`CHAT_FORWARDS_RESTRICTED`**; «must still be treated **as if** the
    message noforwards flag was set». [SRC-122]
15. Tavsiyalar: `channels.getChannelRecommendations`,
    `bots.getBotRecommendations`; «selected based on **similarities in
    their subscriber bases**»; Premiumsiz «may get a **reduced result
    set**» — `chatsSlice` / `usersSlice` orqali bilinadi. [SRC-127]
16. FAQ: Jamoalar ta’rifi (M38-013), Direct Messages va Stars haqi,
    Suggested Posts, «**Chat-specific hashtags** like `#travel@groupname`»,
    «All Telegram apps have **’Report’ buttons**», «**Aggressive
    Anti-Spam**», «Profile Rating». [SRC-004]

---

## 5. `NOT VERIFIED` va **NOT FOUND** — qidirilgan atamalar bilan (VR-059)

| № | Band | Qidirilgan atamalar | Qayerda qidirildi | Holat |
|---|---|---|---|---|
| 1 | Hashtag qidiruvi, **cashtag** | `hashtag` · `cashtag` | SRC-004 (99,95 %), SRC-119, SRC-123 | cashtag — **FAQ da ham yoʻq** |
| 2 | Jamoalarning texnik tomoni | `community` · `communities` | SRC-119 (toʻliq) | API maqolasi **yoʻq** |
| 3 | Kim izoh yoza oladi | `who can comment` · `comment` | SRC-004, SRC-121 | **aytilmagan** |
| 4 | Shikoyat oqimi | `report` · `abuse` | SRC-119 (toʻliq) | API maqolasi **yoʻq** |
| 5 | Fakt-tekshiruvni yopish, `country` qoidasi | `dismiss` · `hide` · `country` | SRC-126 (toʻliq) | **aytilmagan** |
| 6 | Himoya majburlash kuchi | `bypass` · `cannot prevent` · `determined` · `limitation` | SRC-122 (toʻliq) | **bironta ogohlantirish yoʻq** |
| 7 | Antispam a’zo soni, bot IDsi | `number of members` · `size` · `limit` | SRC-124 (toʻliq) | faqat **konfiguratsiya kalitlari** |
| 8 | **Raqamli farovonlik** | `digital wellbeing` · `wellbeing` · `screen time` | SRC-004 (99,95 %), SRC-119 | **NOT FOUND** |

---

## 6. Ikki metodologik xulosa

### 6.1 M36 ning **teskarisi** — va nega bu muhim
M36 da **venue** sxemada toʻliq e’lon qilingan, lekin **maqolasi yoʻq**
edi: **texnik** qatlam bor, **foydalanuvchi** qatlami yoʻq.

Bu modulda **jamoalar** (Communities) **aksincha**: FAQ da alohida savol
bilan **batafsil** tushuntirilgan, API indeksida esa **havola yoʻq**.

> Ikkala holat ham «hujjatlanmagan» deb atalsa, **mutlaqo boshqa**
> ikki vaziyat bir xil koʻrinadi. Shuning uchun bu loyihada xulosa
> doim **qatlam nomi bilan** yoziladi: «**API maqolasi yoʻq**» yoki
> «**FAQ eslatmaydi**», «hujjatlanmagan» emas.

### 6.2 «Hujjat jim» ≠ «funksiya kuchli»
`api/content-protection` **toʻliq** oʻqildi va unda **bironta**
ogohlantirish yoʻq: chetlab oʻtish, oʻzgartirilgan mijoz yoki
majburlash chegarasi haqida **hech narsa**. Asosiy jumla esa
**mijozga** qaratilgan: «must still be treated **as if** …».

> Shuning uchun «himoyalangan kontent saqlanmaydi» degan da’vo
> **qilinmadi**. Hujjatning **jimligi** — funksiyaning **kuchi**
> emas; bu farq **M45** (tahdid modeli) uchun saqlab qoʻyildi.

---

## 7. Oʻqilmagan / kuzatilmagan narsalar (halol roʻyxat)

- **FAQ ning ≈66 belgisi** (ikki boʻshliq) verbatim oʻqilmadi; ikkalasi
  ham havola URL ichida, lekin **tasdiqlanmadi**.
- `core.telegram.org/api/forum` (topiclar) va `api/rights`
  (admin/ban huquqlari) **oʻqilmadi** — ular **M05** ning mavzusi;
  bu yerda faqat **stub** berildi.
- `core.telegram.org/api/recent-actions` (admin jurnali) **oʻqilmadi** —
  **M05**; antispam konteksida faqat **nomi** keltirildi.
- `api/config` **oʻqilmadi**, shuning uchun LIM-206, LIM-207, LIM-209,
  LIM-210, LIM-211 **sonsiz** qoldi (O-10 naqshida keyinroq
  toʻldirilishi mumkin).
- `telegram.org/blog/privacy-discussions-web-bots` (indeksda havola
  sifatida bor) **oʻqilmadi** — blog qatlami bu modul uchun shart
  emas edi.
- **Skrinshot yoʻq:** izohlar, bloklanganlar roʻyxati va shikoyat
  oynalari **boshqa odamlarning** ismlarini koʻrsatadi (H7); izoh yozish
  va bloklash esa T2/T3.

---

## 8. Manbalar roʻyxati

| SRC | URL | Nima uchun |
|---|---|---|
| SRC-004 | `https://telegram.org/faq` | jamoalar, Direct Messages, hashtag, shikoyat, antispam |
| SRC-106 | `https://telegram.org/verify` | verifikatsiya stubi (→M35) |
| SRC-109 | `https://core.telegram.org/constructor/user` | scam/fake/verified bayroqlari (→M35) |
| SRC-119 | `https://core.telegram.org/api` | indeks — **manfiy** dalil manbai |
| SRC-120 | `https://core.telegram.org/api/threads` | treadlar |
| SRC-121 | `https://core.telegram.org/api/discussion` | muhokama guruhi va izohlar |
| SRC-122 | `https://core.telegram.org/api/content-protection` | himoyalangan kontent |
| SRC-123 | `https://core.telegram.org/api/mentions` | mentionlar |
| SRC-124 | `https://core.telegram.org/api/antispam` | antispam |
| SRC-125 | `https://core.telegram.org/api/block` | bloklash roʻyxatlari |
| SRC-126 | `https://core.telegram.org/api/factcheck` | fakt-tekshiruv |
| SRC-127 | `https://core.telegram.org/api/recommend` | oʻxshash kanallar (→M15) |

**Limitlar:** LIM-206 (antispam a’zo soni kaliti) · LIM-207 (antispam bot
IDsi kaliti) · LIM-208 (**80 ms** fakt-tekshiruv kechikishi) ·
LIM-209 (fakt-tekshiruv uzunligi kaliti) · LIM-210 (noforwards soʻrovi
muddati kaliti) · LIM-211 (tavsiya etilgan kanallar kaliti).
