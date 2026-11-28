# M13 — CALLS & COMMUNICATION

**Tekshirilgan:** rasmiy hujjatlar 2026-11-25 · Telegram Desktop 7.4.6 x64 (versiya E1)
**Manbalar:** SRC-024, SRC-025, SRC-026 · **Kartalar:** `features.md` (M13-001 … M13-016)

Telegramda qoʻngʻiroq ikki olamga boʻlinadi: **ikki kishilik qoʻngʻiroq** (uchdan-uchgacha
shifrlangan) va **guruh qoʻngʻiroqlari** (video chat, live story, konferensiya). Ularning
imkoniyatlari bir xil emas — asosiy chalkashlik shundan chiqadi. [E2|SRC-024, SRC-026]

---

## Boshlangʻich: shaxsiy qoʻngʻiroq va 4 ta emoji

1. **Ovozli yoki video qoʻngʻiroq** ikki kishi orasida **E2E shifrlanadi** — ya’ni mazmunini
   Telegram serverlari ham ocha olmaydi. [E2|SRC-024]
2. Qoʻngʻiroq bitta qurilmada qabul qilinadi; qolgan qurilmalarda u avtomatik bekor boʻladi —
   shuning uchun «ikkinchi qurilmamda ham koʻtardim» degani ishlamaydi. [E2|SRC-024]
3. Ekranda **4 ta emoji** chiqadi. Ikkala tomonda ular bir xil boʻlsa — suhbat himoyalangan.
   Muhim suhbatdan oldin ularni ovoz chiqarib solishtiring. [E2|SRC-024]
4. Agar emojilar **mos kelmasa** — gaplashmang, qoʻngʻiroqni tugatib qaytadan qoʻngʻiroq qiling.

## Oʻrta: guruh qoʻngʻiroqlari va ularning farqi

| Savol | Video chat / livestream | Live story | Konferensiya |
|---|---|---|---|
| Nimaga bogʻlangan? | guruh yoki kanal | story | hech nimaga |
| Kim boshlaydi? | `manage_call` huquqli admin | ega yoki admin | istalgan foydalanuvchi |
| Havola bilan qoʻshilish | guruh/kanal orqali | story orqali | **ha, taklif havolasi** |
| Ekran ulashish | ha (RTMP boʻlmasa) | **yoʻq** | ha |
| Ishtirokchi mikrofonini boshqarish | ha | **yoʻq** | — |
| Pullik izoh/xayriya | yoʻq | **ha (Stars)** | yoʻq |

[E2|SRC-026]

**Eslab qolish uchun qoida:** *live story va RTMP = bitta nashriyotchi* — shuning uchun u yerda
ekran ulashish ham, ishtirokchi mikrofonini boshqarish ham yoʻq. [E2|SRC-026]

## Ilgʻor: konferensiya, ekran, RTMP va barqarorlik

1. **Konferensiya** — guruhsiz qoʻngʻiroq: havola yaratiladi va ulashiladi. U **blokcheyn
   asosidagi E2E** bilan himoyalangan. Davom etayotgan 1:1 qoʻngʻiroqni konferensiyaga
   **koʻchirish** ham mumkin — shunda uchinchi odamni qoʻshasiz. [E2|SRC-026]
2. **Ekran ulashish** alohida ulanish sifatida ishlaydi, shuning uchun uni qoʻngʻiroqni tark
   etmasdan toʻxtatish yoki pauza qilish mumkin. [E2|SRC-026]
3. **RTMP rejimi** — OBS kabi tashqi dastur orqali efir. Server RTMP manzil va **stream key**
   beradi. Stream key — **parol darajasidagi sir**: uni hech kimga bermang, skrinshotga
   tushirmang; shubha boʻlsa bekor qilib yangisini oling. [E2|SRC-026]
4. **Stream mode** — tomoshabin koʻp boʻlganda server avtomatik ravishda «boʻlaklab yuklash»
   rejimiga oʻtkazadi: kechikish ortadi, lekin efir uzilmaydi. Bu nosozlik emas. [E2|SRC-026]
5. **Uzilish** boʻlsa, ilova har 4 soniyada holatni tekshiradi va kerak boʻlsa qoʻngʻiroqqa
   qayta qoʻshiladi. [E2|SRC-026]

---

## Texnik qoʻshimcha: nima uchun 4 ta emoji yetarli

Oddiy Diffie–Hellman ikki xabardan iborat; Telegram esa **uch xabarli** variantni ishlatadi:
birinchi xabarda `g_a` ning **oʻzi emas, xeshi** yuboriladi. Shu sabab ikkinchi tomon oʻz
qiymatini tanlaganda birinchi tomonning qiymatini bilmaydi va kalitni «moslab» qoʻya olmaydi.
Natijada 333 ta emojidan 4 tasini solishtirish tinglovchini **0,9999999999** ehtimol bilan
fosh qiladi. [E2|SRC-024·LIM-027]

## Keng tarqalgan xatolar va professional maslahatlar

- **Xato:** emojilarni solishtirmaslik. Ular bekorga koʻrsatilmaydi — bu E2E ning tekshiruv qismi.
- **Xato:** «P2P tezroq» deb uni har doim yoqib qoʻyish — suhbatdosh IP manzilingizni koʻradi
  (M13-003). Notanish odam bilan gaplashayotganda relay afzal.
- **Xato:** ekranni ulashishdan oldin bildirishnomalarni yopmaslik — parol kodi yoki shaxsiy
  xabar ekranga chiqib ketishi mumkin.
- **Xato:** stream keyni doʻstga yuborish yoki skrinshotda qoldirish. Bu — efirni egallash
  imkoniyati. [E2|SRC-026]
- **Xato:** guruhda video chat boshlanmayapti deb xato qidirish; sabab odatda **`manage_call`
  huquqi yoʻqligi** yoki allaqachon boshqa qoʻngʻiroq ketayotgani. [E2|SRC-026]
- **Maslahat:** katta tadbir uchun qoʻngʻiroqni **rejalashtiring** — obunachilar eslatma oladi
  (M13-005, M32).

## Bogʻliq modullar

- Qoʻngʻiroq maxfiyligi va P2P sozlamasi → **M02** · Bildirishnomalar → **M17**
- Jonli translyatsiya va tadbirlar → **M32** · Stories va live story → **M12**
- Reaksiyalar → **M26** · Stars va xayriyalar → **M27** · Admin huquqlari → **M05**/**M06**
- MTProto va shifrlash asoslari → **M41** · Tahdid modeli → **M45** · Nosozliklar → **M24**
