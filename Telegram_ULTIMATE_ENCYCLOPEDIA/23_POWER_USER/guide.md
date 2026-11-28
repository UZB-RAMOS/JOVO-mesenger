# M23 — POWER USER (retseptlar darsligi)

**Sana:** 2026-11-26 · **Dalil:** bu modulda **yangi dalil yigʻilmaydi** (section 15)
**Kartalar:** `features.md` (M23-001 … M23-014) · **Ish oqimlari:** [`workflows/`](workflows/)

> **Modulning qoidasi.** Har bir da’vo **oʻz uy modulida** dalil bilan yozilgan. Bu yerda
> faqat **birlashtirish** oʻrgatiladi: qaysi funksiyalarni qanday tartibda ishlatsa,
> kundalik ish tezlashadi. Dalil teglari uy modullarida — bu yerda karta raqamiga
> havola beriladi.

---

## Boshlangʻich: uchta odat

Power-user boʻlish yangi funksiya oʻrganish emas — **oʻrganilganini tartibga solish**.
Eng katta foydani uchta odat beradi:

1. **`Ctrl+0` — Saqlangan xabarlar.** Havola, fayl, gʻoya — hammasi bir joyga. Keyin teg
   boʻyicha topiladi. [M23-003 →M03]
2. **`Ctrl+1…9` — papkalar va arxiv.** Chat roʻyxatini «qidirish» emas, «ochish» kerak.
   [M23-002 →M04]
3. **Bildirishnoma toifalarini oʻchirish, muhimlarini istisno qilish.** Uch qavatli tizim
   (umumiy → toifa → chat) eng tez natijani toifa qavatida beradi. [M23-004 →M17]

Bu uchtasi **bir kunda** oʻrnatiladi va har kuni ishlaydi.

## Oʻrta: qidiruvni oʻrganish — eng katta tejash

Global qidiruv **tablarga** boʻlingan va har bir tab boshqa manbadan ishlaydi.
Eng kam ma’lum xususiyat: **Media / Links / Files / Voice** tablari **boʻsh soʻrov** bilan
ham toʻladi — hech narsa yozmasdan butun arxivni koʻrish mumkin. [M23-005 →M15-006]

Shuning uchun «qaysidir chatda fayl bor edi» holati ikki xil hal qilinadi:

| Yondashuv | Vaqt |
|---|---|
| Chatlarni birma-bir ochib qidirish | 5–10 daqiqa |
| **Files** tabi, boʻsh soʻrov | ~30 soniya |

**Ehtiyot:** **Posts** tabi pullik — alohida tugma bilan ishga tushadi va tasodifan
bosilmasligi uchun shunday qilingan. [M23-005 →M15-005]

## Oʻrta: klaviatura — oʻlchanadigan tezlik

Desktopda **59 ta** qisqartma roʻyxatga olingan (`ASSETS/shortcuts.csv`, M19-006).
Hammasini yodlash shart emas: **oʻnta** qisqartma kundalik ishning katta qismini qoplaydi.
Toʻliq kunlik mashq — [`workflows/01_klaviatura_kuni.md`](workflows/01_klaviatura_kuni.md).

**Eng koʻp xato qilinadigan joy:** `Ctrl+R` **kontekstga qarab** ikki xil ishlaydi
(M19-007) — chat roʻyxatida bir ma’noda, chat ichida boshqa ma’noda. Qisqartmani
«bir amal = bir tugma» deb oʻylash shu yerda buziladi.

## Ilgʻor: ikki akkaunt va chegaralar

Ish va shaxsiy muloqotni **bitta** akkauntda boshqarish — eng koʻp uchraydigan muammo.
Desktop qisqartmalar roʻyxatida **6 ta akkaunt sloti** bor (M19-014, LIM-049); shuning
uchun ajratish texnik jihatdan qiyin emas. Har bir akkauntda **oʻz papkalari** va **oʻz
bildirishnoma rejimi** boʻladi. [M23-011 →M01]

**Nuans:** akkauntlarni ajratish bildirishnomalarni **avtomatik** kamaytirmaydi — har
birida M23-004 dietasini alohida qoʻllash kerak.

## Ilgʻor: maxfiylikni ish oqimiga qoʻshish

Power-user uchun maxfiylik — bir martalik sozlama emas, **yarim yillik audit**.
30 daqiqalik tartib: seanslar → kim nimani koʻradi → qurilma gigiyenasi → himoya
qatlamlari. [M23-006 →M02] · [`workflows/06_maxfiylik_auditi.md`](workflows/06_maxfiylik_auditi.md)

Loyihada tayyor takliflar `REPORTS/recommended_configuration.md` da **CR** shaklida turadi
va ular faqat `APPROVE CR-###` bilan bajariladi (section 4.3). Sozlamalarni **siz**
oʻzgartirasiz.

## Nima bu modulda YOʻQ

- **Yangi funksiya tushuntirishi** — har bir funksiya oʻz uy modulida (section 11).
- **Bot yoki userbot bilan avtomatlashtirish** — foydalanuvchi akkauntida userbot
  ishlatish taqiqlangan (H6, M21). Avtomatlashtirish faqat **bot API** orqali, bot
  nomidan (M07).
- **Oʻlchangan, raqamli ish oqimlari** — maqsad, vaqt tejash, xavf, tekshirish va
  qaytarish toʻliq jadvalda **M50** da (M23-014).
