# M38 — SOCIAL INTERACTION SYSTEMS · qoʻllanma

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home 10.0.26300) · hujjatlar: **2026-11-28** · **Dalil:** E2 (E1 yoʻq — O-09)
**Kartalar:** `features.md` (M38-001 … M38-026) · **Manbalar:** `references.md`

> Bu modulda **hech kim bloklanmadi**, **shikoyat qilinmadi**, **izoh
> yozilmadi** va **antispam yoqilmadi** — hammasi T2 yoki T3.

---

## Boshlangʻich — kim kim bilan qanday gaplashadi

### Kanal va obunachi oʻrtasida **toʻrt** yoʻl bor
FAQ ularni aniq ajratadi:

| Yoʻl | Nima boʻladi |
|---|---|
| **Izohlar** | kanalga **muhokama guruhi** ulanadi, har post «comments» tugmasini oladi |
| **Direct Messages** | obunachi egaga **shaxsiy** yozadi — ega **oʻz akkauntini ulashmaydi** |
| **Stars haqi** | ega har shaxsiy xabar uchun **Stars** da haq belgilashi mumkin (→M27) |
| **Suggested Posts** | obunachi **post taklif qiladi**, ega koʻradi, tahrirlaydi, rejalashtiradi yoki rad etadi |

(M38-016)

### Jamoa (Community) — bitta mavzu atrofidagi chatlar
«A Community links **several groups, channels and bots** together around
one topic», a’zolar esa boshqa chatlarni **invayt havolasiz** koʻradi va
qoʻshiladi. Chatlar **Visible** yoki **Hidden** boʻlishi mumkin; chat
roʻyxatida jamoa **bitta element** boʻlib koʻrinadi (M38-013).

### Bloklash — **ikkita** roʻyxat borligini biling
- **asosiy roʻyxat:** odam sizga **yoza olmaydi**, **statusingizni**,
  **rasmingizni** va **storylaringizni** koʻrmaydi;
- **story roʻyxati** (`my_stories_from`): **faqat** storylarni koʻrmaydi.

Bloklangan odam bu haqda **xabar olmaydi** — yangilanish unga
**yuborilmaydi** (M38-018).

---

## Oʻrta — izohlar aslida qayerda yashaydi

### Kanal izohi — **alohida mexanizm emas**
Bu modulning asosiy texnik topilmasi (M38-004):

> «The comment section of a channel post is **simply the message thread
> of the automatically forwarded channel message** in the linked
> discussion supergroup.»

Ya’ni: post kanalga joylanadi → **avtomatik** muhokama guruhiga forward
boʻladi → oʻsha forwardning **treadi** izohlar boʻlimi boʻladi.

**Amaliy uch natija:**
1. izohlar **guruhda** saqlanadi — guruh oʻchsa, izohlar ham yoʻqoladi;
2. bitta postning izohini **oʻchirish** = guruhdagi forward xabarini
   oʻchirish (M38-006);
3. izoh yozgan odam **guruh a’zosi boʻlmasa ham** mention roʻyxatida
   chiqadi (M38-011).

### Ulashdan oldin **tarix ochiladi**
`channels.setDiscussionGroup` dan **oldin**
`channels.togglePreHistoryHidden` chaqirilishi kerak, oddiy guruh esa
avval **supergruppaga** oʻtkaziladi (M38-005).

> Ya’ni muhokama guruhini ulash **guruh tarixini ochadi** — bu sozlama
> emas, **shart**. Maxfiylik nuqtai nazaridan buni oldindan bilish kerak.

### Mentionlar: uch konstruktor
- `@username` yozsangiz — **server** oʻzi belgilaydi;
- username**siz** odamni eslatish uchun **`inputMessageEntityMentionName`**
  (`user_id` bilan) kerak;
- kelgan xabarda u **`messageEntityMentionName`** boʻlib koʻrinadi (M38-009).

Oʻqilmagan mentionlar **alohida** hisoblanadi (`unread_mentions_count`,
`@` tugmasi, `messages.readMentions`) — oddiy «oʻqilmagan» hisoblagichdan
**boshqa** (M38-010).

---

## Ilgʻor — moderatsiya, ishonch va **hujjatning jimligi**

### Antispam: oʻchiradi, belgilamaydi
«automatically **deleting** spam messages using the official Telegram
Antispam bot». Faqat **supergruppalar**, va faqat a’zolar soni
`telegram_antispam_group_size_min` dan **katta** boʻlsa — **son
berilmagan**. Xato oʻchirishni admin **jurnaldan** qaytarishi mumkin
(M38-017).

**Gʻalati tafsilot:** antispam boti **a’zo ham, admin ham emas**, lekin
mijoz uni **admin roʻyxatida koʻrsatishi** kerak.

### Fakt-tekshiruv — **mustaqil tekshiruvchilar**
Yorliqni **Telegram emas**, «**independent fact-checkers**» qoʻshadi.
Matn darhol kelmaydi: `need_check` boʻlsa, mijoz uni **80 ms**
kechiktirib, birlashtirib soʻraydi va `hash` boʻyicha **keshlaydi**
(M38-020).

### Himoyalangan kontent — eng muhim nuans
Hujjat nima qilishini aniq yozadi: «prevents **screenshots, copying**,
disables message **forwards** and limits the ability to **save media**».

Lekin asosiy jumla boshqacha oʻqiladi:

> «must still be treated **as if** the message `noforwards` flag was set
> (i.e. forwards, downloads, copying, screenshots **must be disabled**)»

Bu — **mijozga qoʻyilgan talab**. Sahifada **majburlash qanday
ishlashi** tasvirlanmagan va **bironta ogohlantirish yoʻq**.

> **Shuning uchun** bu loyihada «himoyalangan kontentni saqlab boʻlmaydi»
> deb yozilmaydi: hujjat buni **qoida** sifatida beradi, **kafolat**
> sifatida emas (M38-022). Xavfsizlik tahlili **M45** ga qoldiriladi.

Yana ikki nuqta: **shaxsiy chatda** himoya **Premium** talab qiladi;
**bot** esa chat sozlamasidan qat’i nazar **har bir xabarni** alohida
himoyalaydi.

### Qaysi mavzuga maqola **umuman yoʻq**
`core.telegram.org/api` indeksi toʻliq oʻqildi. **Havola yoʻq:**
jamoalar · hashtag · cashtag · ommaviy post qidiruvi · **shikoyat** ·
raqamli farovonlik (M38-012, M38-014, M38-019, M38-024).

> **M36 bilan solishtiring:** u yerda **sxema** bor edi, **maqola** yoʻq
> edi. Bu yerda **FAQ** bor, **API** yoʻq. Ikkala holatda ham javob
> bitta: «hujjatlanmagan» deyishdan oldin **qaysi qatlamda** ekanini
> ayting.
