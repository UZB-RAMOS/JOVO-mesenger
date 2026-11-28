# M26 — INTERACTIVE MESSAGING · funksiya kartalari

**Sana:** 2026-11-26 · **Dalil:** E2 (rasmiy API hujjatlari)
**Manbalar:** SRC-063 … SRC-068 · **Manfiy natija:** SRC-069, SRC-070 (soft-404)
**Limitlar:** LIM-063 … LIM-074

> **Bu modul — reaksiyalarning uy moduli.** Sakkiz modul (M03, M05, M06, M10, M12,
> M13, M14, M17) reaksiyalar uchun shu yerga havola qiladi, shuning uchun tushuntirish
> faqat shu yerda beriladi (section 11).
>
> **Doira:** reaksiyalar, soʻrovnoma va viktorinalar, cheklistlar, animatsion effektlar,
> dice, HTML5 oʻyinlarga kirish. Pullik media → **M27** · jonli joylashuv → **M36** ·
> stiker va emoji formatlari → **M14** · xabar asoslari → **M03**.

---

### M26-001 · Reaksiyaning uch turi
Hujjat uchta konstruktor beradi: [E2|SRC-063]

| Tur | Nima | Kim ishlatadi |
|---|---|---|
| `reactionEmoji` | oddiy emoji | hamma |
| `reactionCustomEmoji` | maxsus emoji | Premium (M14, M10) |
| `reactionPaid` | **pullik** (Stars) reaksiya | kanal postlarida, M26-005 |

Reaksiya `messages.sendReaction` bilan yuboriladi va u **lottie animatsiyasini**
ishga tushiradi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M14 (emoji formatlari), M10 (Premium)

---

### M26-002 · Bitta xabarga bir nechta reaksiya — va **uchta** turli chegara
Foydalanuvchi bitta xabarga **bir nechta** reaksiya qoʻyishi mumkin, lekin uch xil
chegara bir vaqtda ishlaydi: [E2|SRC-063]

1. **Foydalanuvchi chegarasi:** `reactions_user_max_default` (Premiumda
   `reactions_user_max_premium`) — bitta foydalanuvchi bitta xabarga qancha reaksiya
   qoʻyishi mumkin. Yangi reaksiya qoʻshilganda **eskilari olib tashlanadi** (LIM-066).
2. **Noyoblik chegarasi:** `reactions_uniq_max` — xabardagi **turli** reaksiyalar soni.
   Hujjatning oʻz misoli: agar xabarda 2000 ta bir emoji va 1000 ta maxsus emoji boʻlsa
   va `reactions_uniq_max = 2` boʻlsa, **uchinchi** turdagi reaksiya qoʻshilmaydi (LIM-067).
3. **Chat chegarasi:** guruh yoki kanal **oʻz** noyoblik chegarasini belgilashi mumkin
   (`channelFull.reactions_limit` / `chatFull.reactions_limit`).

**Tartib muhim:** reaksiyalar **oʻsish tartibida** yuboriladi va `chosen_order` maydoni
qaysi reaksiya qachon qoʻyilganini koʻrsatadi (katta qiymat — yangi). [E2|SRC-063]

**Limitlar:** LIM-066, LIM-067 · **Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M25

---

### M26-003 · `big` flag — «katta» reaksiya
`messages.sendReaction` da **`big`** flagi qoʻyilsa, reaksiya **kattaroq animatsiya**
bilan koʻrsatiladi. Bu alohida reaksiya turi emas — xuddi shu reaksiyaning
koʻrsatilish usuli. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063

---

### M26-004 · Reaksiyalar qanday yangilanadi: **15–30 soniyalik** short-poll
Mijoz **koʻrinib turgan** (va oʻzi yubormagan) xabarlar uchun reaksiyalarni
**15–30 soniyada bir marta** qayta soʻrashi kerak — lekin faqat `message.reactions`
oʻrnatilgan boʻlsa. [E2|SRC-063 · LIM-064]

**Amaliy ma’nosi:** reaksiya hisobi **darhol** emas, bir necha soniyada yangilanadi.
«Reaksiya koʻrinmayapti» — koʻpincha nosozlik emas (M24).

Xabar **muallifi** esa reaksiya qoʻyilganda `updateMessageReactions` yangilanishini
oladi (bildirishnoma sozlamasi yoqilgan boʻlsa). [E2|SRC-063]

**Limitlar:** LIM-064 · **Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M24, M17

---

### M26-005 · Pullik (Stars) reaksiyalar — pul **kanal balansiga** oʻtadi
`messages.sendPaidReaction` kanal postiga pullik reaksiya yuboradi: bu **`count`
dona Telegram Stars** ni **kanalning balansiga** oʻtkazadi va `reactionPaid`
hisoblagichini shuncha oshiradi. [E2|SRC-063]

**Kanal tomoni:** adminlar `messages.setChatAvailableReactions` da `paid_enabled`
ni yoqishi kerak. Foydalanuvchi kanalda bu imkoniyat borligini
`channelFull.paid_reactions_available` flagidan biladi. [E2|SRC-063]

**Chegarasi:** bitta postga yuborilishi mumkin boʻlgan pullik reaksiyalar soni
`stars_paid_reaction_amount_max` da (LIM-069). [E2|SRC-063]

> **Loyiha qoidasi (H13):** men Stars sotib olmayman va pullik reaksiya yubormayman.
> Toʻlov oynasi chiqsa — **bekor qilinadi** va qayd etiladi. Toʻliq toʻlov tizimi — **M27**.

**Limitlar:** LIM-069 · **Rasmiy manbalar:** SRC-063 · **Bogʻliq:** **M27** (Stars), M06

---

### M26-006 · Pullik reaksiya **maxfiyligi** va yetakchilar jadvali
Pullik reaksiyali har bir postda **top yuboruvchilar** jadvali (leaderboard) boʻladi.
Lekin foydalanuvchi u yerda **koʻrinmasligini** tanlashi mumkin — `PaidReactionPrivacy`
obyekti orqali. [E2|SRC-063]

Muhim tafsilotlar:
- maxfiylik **standart qiymati serverda** saqlanadi va `updatePaidReactionPrivacy`
  bilan sinxronlanadi;
- **allaqachon yuborilgan** pullik reaksiyaning maxfiyligini ham oʻzgartirish mumkin
  (`messages.togglePaidReactionPrivacy`);
- standart maxfiylikni aniq koʻrsatish yoki oʻzgartirish **standart qiymatni ham**
  yangilaydi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M02 (maxfiylik), M27

---

### M26-007 · Reaksiyani **kanal nomidan** yuborish
Pullik reaksiya oʻzingizga tegishli **kanal nomidan** yuborilishi mumkin: mos
kanallar roʻyxati `channels.getSendAs` ni `for_paid_reactions` flagi bilan chaqirib
olinadi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M06

---

### M26-008 · Admin ruxsat etilgan reaksiyalar toʻplamini belgilaydi
Guruh va kanal adminlari `messages.setChatAvailableReactions` bilan **qaysi
reaksiyalar** ishlatilishini cheklashi mumkin; toʻplam foydalanuvchiga
`available_reactions` maydonida koʻrinadi. Toʻplamdagi reaksiyalar soni
`reactions_in_chat_max` bilan chegaralangan (LIM-068). [E2|SRC-063]

Shu metod bilan **oʻz** noyoblik chegarasi (`reactions_limit`) ham qoʻyiladi — ya’ni
`reactions_uniq_max` ning chat darajasidagi varianti. [E2|SRC-063]

**Limitlar:** LIM-068 · **Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M05, M06

---

### M26-009 · Admin **bitta a’zoning** reaksiyalarini oʻchirishi (kam ma’lum)
Adminlar aniq bir qatnashchining reaksiyalarini moderatsiya qila oladi: [E2|SRC-063]

- `messages.deleteParticipantReaction` — **bitta xabardagi** barcha reaksiyalarini;
- `messages.deleteParticipantReactions` — chatdagi **barcha xabarlardagi** reaksiyalarini.

Ya’ni reaksiya bilan spam qilgan a’zoning izi **bir amalda** tozalanadi.

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M05, M06

---

### M26-010 · Reaksiya bildirishnomalari: uch holat va **yashirin** push
Foydalanuvchi oʻz xabarlari va storylariga kelgan reaksiyalar haqida
bildirishnomani **hammadan**, **faqat kontaktlardan** olishi yoki **butunlay
oʻchirishi** mumkin (`account.setReactionsNotifySettings`). Reaksiyalar uchun
**alohida ovoz** ham belgilanadi. [E2|SRC-063]

**Nuans:** `show_previews=false` boʻlsa, push bildirishnoma **`REACT_HIDDEN`** yoki
**`REACT_STORY_HIDDEN`** turida keladi — ya’ni **qaysi story** va **qanday reaksiya**
ekani koʻrsatilmaydi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** **M17** (bildirishnomalar uyi), M12

---

### M26-011 · Standart tezkor reaksiya qurilmalar oʻrtasida sinxronlanadi
`messages.setDefaultReaction` tezkor reaksiya menyusidagi **standart** emojini
oʻzgartiradi. Bu qiymat `updateConfig` orqali **barcha qurilmalarda** sinxronlanadi va
`help.getConfig` ning `reactions_default` maydonidan olinadi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M16

---

### M26-012 · Xizmat xabarlariga ham reaksiya qoʻyish mumkin
`reactions_are_possible` flagi oʻrnatilgan **xizmat xabarlariga** (masalan «X guruhga
qoʻshildi») ham reaksiya qoʻyiladi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063

---

### M26-013 · Reaksiyani shikoyat qilish (guruhlarda)
Guruhlarda `messages.reportReaction` bilan aniq bir **maxsus emoji** reaksiyasi
shikoyat qilinadi: peer, xabar id va reaksiyani **yuborgan** foydalanuvchi
koʻrsatiladi. [E2|SRC-063]

Shuningdek guruhlarda `messages.getMessageReactionsList` har bir reaksiyaning
**kim** tomonidan qoʻyilganini beradi. [E2|SRC-063]

**Rasmiy manbalar:** SRC-063 · **Bogʻliq:** M05, M45

---

### M26-014 · Soʻrovnoma va viktorina: asoslar
Soʻrovnoma `messages.sendMedia` + `inputMediaPoll` bilan yuboriladi; viktorinaning
**toʻgʻri javobi**, **yechim izohi** va ixtiyoriy **media** shu konstruktorda
sozlanadi. [E2|SRC-064]

- Soʻrovnomani **muddatidan oldin yopish**: `messages.editMessage` bilan
  `poll.closed` flagini qoʻyish — shundan keyin ovoz berilmaydi. [E2|SRC-064]
- **Aniq bir javobga havola**: xabar deep-linkining `option` parametri
  base64url bilan kodlangan `pollAnswer.option` ni oladi. [E2|SRC-064]
- Viktorina yechimi bilan birga **`solution_media`** koʻrsatilishi mumkin. [E2|SRC-064]
- `can_view_stats` — foydalanuvchi batafsil statistikani koʻra oladimi (→M46). [E2|SRC-064]

**Rasmiy manbalar:** SRC-064 · **Bogʻliq:** M03, M05, M06, M46

---

### M26-015 · **Ochiq javobli** soʻrovnomalar — foydalanuvchilar variant qoʻshadi
`poll.open_answers` flagi bilan yaratilgan soʻrovnomaga foydalanuvchilar **yangi
javob variantlarini** qoʻshishi mumkin (`messages.addPollAnswer`). [E2|SRC-064]

**Oʻchirish qoidasi aniq:** variantni **faqat** uni qoʻshgan foydalanuvchi yoki
soʻrovnoma **egasi** oʻchira oladi; va egasi boʻlmagan foydalanuvchi oʻz variantini
**faqat** `poll_answer_delete_period` soniya ichida oʻchira oladi (LIM-071). [E2|SRC-064]

**Chatga xabar beriladi:** variant qoʻshilganda `messageActionPollAppendAnswer`,
oʻchirilganda `messageActionPollDeleteAnswer` xizmat xabari **barcha**
qatnashchilarga keladi. [E2|SRC-064]

`pollAnswer.added_by` va `pollAnswer.date` kim va qachon qoʻshganini koʻrsatadi — bu
maydonlar **faqat** keyin qoʻshilgan variantlarda boʻladi, boshlangʻich variantlarda
yoʻq. [E2|SRC-064]

**Limitlar:** LIM-071 · **Rasmiy manbalar:** SRC-064

---

### M26-016 · Ovoz berish cheklovlari: **uchta** shart
Mijoz ovoz berish interfeysini **yoqishdan oldin** uchta holatni tekshirishi kerak;
quyidagilardan **birortasi** bajarilsa, foydalanuvchi ovoz bera olmaydi: [E2|SRC-064]

1. soʻrovnoma **yopilgan** (`poll.closed`);
2. soʻrovnoma **obunachilar uchun** va foydalanuvchi mos emas (M26-017);
3. soʻrovnoma **davlat boʻyicha cheklangan** va foydalanuvchi davlati roʻyxatda yoʻq
   (M26-018).

**Rasmiy manbalar:** SRC-064

---

### M26-017 · Obunachi-only soʻrovnoma: kamida **24 soat** a’zolik
`poll.subscribers_only` flagi qoʻyilganda **faqat** oʻsha kanal/superguruh
obunachilari ovoz bera oladi. Ikki shart **birgalikda** bajarilishi kerak: [E2|SRC-064]

- foydalanuvchi **hozir a’zo** (`channel.left` flagi oʻrnatilmagan);
- foydalanuvchi soʻrovnoma joylanishidan **kamida 24 soat (86400 soniya) oldin**
  qoʻshilgan: `message.date - channel.date >= 86400` (LIM-063).

Forward qilingan soʻrovnoma uchun **asl** joylangan sana (`messageFwdHeader.date`)
ishlatiladi. [E2|SRC-064]

**Nega muhim:** bu «ovoz berish uchun qoʻshildim» taktikasini toʻsadi — yangi
obunachi **darhol** ovoz bera olmaydi.

**Limitlar:** LIM-063 · **Rasmiy manbalar:** SRC-064 · **Bogʻliq:** M06, M31

---

### M26-018 · Davlat boʻyicha cheklangan soʻrovnoma — davlat **raqamdan** olinadi
`countries_iso2` maydoni qoʻyilgan soʻrovnomada **faqat** roʻyxatdagi davlatlardagi
foydalanuvchilar ovoz bera oladi (koʻpi bilan `poll_countries_max` ta ISO 3166-1
alpha-2 kodi, LIM-070). [E2|SRC-064]

**Mexanizm (muhim nuans):** mijoz foydalanuvchining davlat kodini
**`phone_country_iso2`** konfiguratsiya parametridan oladi va **serverning oʻzi uni
foydalanuvchining telefon raqamidan keltirib chiqaradi**. [E2|SRC-064]

Ya’ni bu **joylashuv** emas, **raqam** boʻyicha cheklov: chet eldagi foydalanuvchi oʻz
raqami davlati boʻyicha hisoblanadi.

**Limitlar:** LIM-070 · **Rasmiy manbalar:** SRC-064 · **Bogʻliq:** M02, M36

---

### M26-019 · Anonim boʻlmagan soʻrovnoma: kim ovoz berdi va **oʻqilmagan ovozlar**
Anonim boʻlmagan soʻrovnomada `messages.getPollVotes` **har bir foydalanuvchi qaysi
variantni** tanlaganini beradi. [E2|SRC-064]

**Oʻqilmagan ovozlar mexanizmi** (koʻp qoʻllanmalarda yoʻq): soʻrovnoma egasining
dialogida va forum mavzusida **`unread_poll_votes_count`** hisoblagichi boʻladi;
`pollResults.has_unread_votes` esa aynan shu soʻrovnomada oʻqilmagan ovoz borligini
bildiradi. `messages.getUnreadPollVotes` shu soʻrovnomali xabarlarni qaytaradi,
`messages.readPollVotes` esa hisoblagichni **nolga tushiradi**. [E2|SRC-064]

**Botlar uchun:** bot **oʻzi yuborgan** soʻrovnomalarda har bir ovoz oʻzgarishida
`updateMessagePollVote` oladi — **boshqa** soʻrovnomalarda emas. [E2|SRC-064]

**Rasmiy manbalar:** SRC-064 · **Bogʻliq:** M07, M46

---

### M26-020 · Soʻrovnomaning **aniq variantiga** javob yozish
Xabar soʻrovnomaning **muayyan variantiga** javob sifatida yuborilishi mumkin:
`inputReplyToMessage` ning `poll_option` maydoniga kerakli javobning `option` baytlari
qoʻyiladi; natijadagi xabarning `messageReplyHeader` i **shu** variantni koʻrsatadi. [E2|SRC-064]

Soʻrovnomalarni qidirish uchun `messages.search` da **`inputMessagesFilterPoll`**
filtri ishlatiladi (M15). [E2|SRC-064]

**Rasmiy manbalar:** SRC-064 · **Bogʻliq:** M03, M15

---

### M26-021 · **Cheklistlar** (to-do) — Premium yaratadi, hamma birga ishlaydi
Hujjatning birinchi jumlasi aniq: **Premium** foydalanuvchilar istalgan chatda
**birgalikdagi** cheklist yaratadi. [E2|SRC-066]

Yaratishda ikki muhim kalit bor: [E2|SRC-066]
- **`others_can_append`** — boshqalar ham band qoʻsha oladi (`messages.appendTodoList`);
- **`others_can_complete`** — boshqalar ham bandni bajarilgan deb belgilay oladi
  (`messages.toggleTodoCompleted`).

Chegaralar: sarlavha `todo_title_length_max`, band matni `todo_item_length_max`,
bandlar soni `todo_items_max` (LIM-072 … LIM-074). Har bir band **noldan katta** va
roʻyxat ichida **yakka** ID ga ega boʻladi. [E2|SRC-066]

**Aniq bandga havola:** xabar deep-linkining `task` parametri `todoItem.id` ni
oladi. [E2|SRC-066]

**Limitlar:** LIM-072, LIM-073, LIM-074 · **Rasmiy manbalar:** SRC-066 · **Bogʻliq:** M10, M23

---

### M26-022 · Cheklistni oʻzgartirish: ikki yoʻl va **bajarilganlikni saqlash**
- `messages.appendTodoList` band qoʻshadi va chatga **`messageActionTodoAppendTasks`**
  xizmat xabarini yuboradi. Takrorlangan ID **`TODO_ITEM_DUPLICATE`** xatosini
  beradi. [E2|SRC-066]
- `messages.editMessage` bilan roʻyxatning **oʻzgartirilgan nusxasini** yuborib band
  **oʻchirish** mumkin; **ID lar oʻzgarmasa**, qolgan bandlarning **bajarilgan**
  holati **saqlanadi**. Shu metod xizmat xabari **chiqarmasdan** bir nechta band
  qoʻshish uchun ham ishlaydi. [E2|SRC-066]
- `messages.toggleTodoCompleted` bandlarni bajarilgan/bajarilmagan qiladi va
  **`messageActionTodoCompletions`** xizmat xabarini chiqaradi. [E2|SRC-066]

**Nuans (layer 217 dan):** **anonim** guruh adminlari bandni belgilaganda bu
**guruh nomidan** (yoki `send_as` da sozlangan shaxs nomidan) qayd etiladi. [E2|SRC-066]

**Aniq bandga javob:** `todo_item_id` maydoni orqali (M26-020 dagi mexanizmga
oʻxshash). [E2|SRC-066]

**Rasmiy manbalar:** SRC-066 · **Bogʻliq:** M05, M23

---

### M26-023 · Animatsion **effektlar** — faqat 1:1 chatlarda
Hujjat doirani aniq belgilaydi: effektlar **bir-bir (1-on-1) chatlarda** yuborilgan
xabarlarga qoʻshiladi. [E2|SRC-065]

Mexanizm: [E2|SRC-065]
- effektlar roʻyxati `messages.getAvailableEffects` bilan olinadi; mijoz uni
  **soatda koʻpi bilan bir marta** qayta soʻraydi (yoki notanish effekt kelsa) — LIM-065;
- effekt `id` si xabar yuborishda `effect` maydoniga beriladi;
- **effekt animatsiyasi faqat bir marta** oʻynaydi — xabar birinchi marta yuborilganda
  yoki olinganda;
- xabar sanasi yonidagi **kichik belgini** bosish effektni **qaytadan** ishga tushiradi.

**Limitlar:** LIM-065 · **Rasmiy manbalar:** SRC-065 · **Bogʻliq:** M14, M03

---

### M26-024 · Animatsion **dice** — natijani **server** hal qiladi
Dice emoji yuborilganda natija **server tomonida** tasodifiy hosil qiladi va
`messageMediaDice` bilan keladi (1 dan shu dice turining maksimumigacha). Mijoz faqat
**mos animatsiyani** koʻrsatadi. [E2|SRC-067]

Tafsilotlar: [E2|SRC-067]
- qaysi emojilar dice sifatida ishlashi `emojies_send_dice` konfiguratsiyasida;
- har bir dice turi uchun **«yutuq» qiymati** va **fishang kadri** (`frame_start`)
  `emojies_send_dice_success` da beriladi (masalan nishon uchun 6, basketbol uchun 5);
- animatsiya **bir marta** oʻynaydi; stikerni bosish «yangi dice yuborasizmi?»
  taklifini chiqaradi.

**Muhim xulosa:** dice natijasi **mijozda** emas — ya’ni «animatsiyani toʻxtatib
natijani oʻzgartirish» mumkin emas.

**Rasmiy manbalar:** SRC-067 · **Bogʻliq:** M14, M28 (oʻyin mexanikalari emas)

---

### M26-025 · HTML5 oʻyinlar — botlar orqali →M07
Oʻyinlar **bot** tomonidan yuboriladigan **yangi kontent turi**: [E2|SRC-068]
- oʻyin **@BotFather** ning `/newgame` buyrugʻi bilan yaratiladi (tavsif, rasm,
  ixtiyoriy GIF);
- oʻyin xabarida **har doim** `Play` tugmasi boʻladi; tugma bosilganda bot
  **callback query** oladi va foydalanuvchiga mos URL beradi;
- bir nechta tugma qoʻyilsa, **birinchi qatordagi birinchi tugma** albatta oʻyinni
  ishga tushiruvchi boʻlishi kerak;
- **yuqori natijalar** chatda koʻrsatiladi: yangi rekord qoʻyilganda chatga xizmat
  xabari yuboriladi va jadval yangilanadi;
- 2022-yil aprelidan boshlab oʻyinlarni **Web App** sifatida ham qurish mumkin (→M08, M43).

Bot platformasining oʻzi — **M07**, Mini Apps — **M08**/**M43**.

**Rasmiy manbalar:** SRC-068 · **Bogʻliq:** M07, M08, M43

---

### M26-026 · Boshqa modullarga tegishli interaktiv elementlar
Takror tushuntirish berilmaydi (section 11):

| Element | Uy moduli |
|---|---|
| **Pullik media** (`api/paid-media`) | **M27** |
| **Jonli joylashuv** (`api/live-location`) | **M36** |
| Inline tugmalar va klaviaturalar | **M07** |
| Maxsus emoji formati va toʻplamlari | **M14** |
| Xabarga javob, iqtibos, forward | **M03** |
| Soʻrovnoma statistikasi | **M46** |
| Reaksiya bildirishnomalari sozlamasi | **M17** |

---

### M26-027 · Manfiy natija: ikkita mavjud boʻlmagan sahifa
Tekshirish paytida ikki **ehtimolli** manzil soft-404 ekani aniqlandi (HTTP 200,
lekin sarlavha «Page not found»): [E2|SRC-069, SRC-070]

| Sinab koʻrilgan | Haqiqiy manzil |
|---|---|
| `core.telegram.org/api/polls` | `core.telegram.org/api/poll` (SRC-064) |
| `core.telegram.org/api/games` | `core.telegram.org/bots/games` (SRC-068) |

Ikkisi ham registrda **DO NOT CITE** belgisi bilan saqlanadi — keyingi oʻquvchi
xuddi shu xatoni takrorlamasligi uchun (M18, M14 da ham shunday holat boʻlgan).

**Rasmiy manbalar:** SRC-069, SRC-070 · **Bogʻliq:** M25, M49

---

## Qoplama (section 15)
Reactions → M26-001 … M26-004 · Custom Emoji Reactions → M26-001 →M14 ·
Paid/Star Reactions → M26-005 … M26-007 →M27 · Reaction Moderation → M26-008, M26-009 ·
Reaction Notifications → M26-010 →M17 · Default Reaction → M26-011 ·
Polls → M26-014 · Quizzes → M26-014 · Open-answer Polls → M26-015 ·
Poll Restrictions → M26-016 … M26-018 · Poll Votes → M26-019, M26-020 ·
Checklists / To-do → M26-021, M26-022 · Message Effects → M26-023 ·
Dice → M26-024 · Games → M26-025 →M07 · Paid Media → M26-026 →M27 ·
Live Location → M26-026 →M36.
