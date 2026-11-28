# M40 — ACCESSIBILITY & USER EXPERIENCE (chuqur) · qoʻllanma

**Tekshirilgan (§5.5):** Telegram Desktop **v7.4.6 x64** (Windows 11 Home
10.0.26300) · hujjatlar: **2026-11-28** · **Dalil:** E2 (E1 yoʻq — O-09)
**Kartalar:** `features.md` (M40-001 … M40-032) · **Manbalar:** `references.md`

> **Bu modul boshqacha.** Boshqa modullarda savol «Telegram buni qanday
> qiladi?» edi. Bu yerda birinchi javob: **hujjat deyarli hech narsa
> aytmaydi**. Shuning uchun M40 — **oʻlchov** moduli.

---

## Boshlangʻich — hujjat nima deydi (va nima demaydi)

### Uchta qatlamning natijasi
| Qatlam | Qulaylik haqida |
|---|---|
| `telegram.org/faq` (**99,95 % verbatim**) | **27 atama qidirildi — bittasi ham yoʻq** |
| `core.telegram.org/api` indeksi (**toʻliq**) | **bitta ham havola yoʻq**; «accessible» soʻzi ham yoʻq |
| Mini App sahifasi | **bitta jumla** (quyida) |

### Yagona hujjatlangan talab
> «All inputs and images should contain **labels for accessibility
> purposes**.»

Bu jumla **Mini App ishlab chiquvchisiga** qaratilgan, Telegram
mijoziga emas — va **qanday tekshirish** kerakligi aytilmagan (M40-003).

> **Muhim farq:** bu **funksiya yoʻq** degani **emas**. Bu — **hujjat
> jim** degani. Ilovada ekran oʻqiruvchi ishlashi juda mumkin; buni
> **faqat E1** (ilovadagi kuzatuv) koʻrsatadi (M40-004).

---

## Oʻrta — Mini App qatlamida nima bor

### Mavzu real vaqtda beriladi
`colorScheme` — «Either **"light"** or **"dark"**», va «Mini Apps always
receive data about the user’s current color theme **in real time**».
Ranglar roʻyxati changelogda versiyalari bilan (6.1 dan 7.10 gacha)
sanalgan (M40-005).

> **Lekin:** oʻqilgan qismda **kontrast** yoki **oʻqilish** haqida
> **talab yoʻq**. Rang beriladi — **nisbat kafolatlanmaydi**.

### Xavfsiz hudud
`safeAreaInset` va `contentSafeAreaInset` elementlarning tizim paneli
yoki Telegram boshqaruvlari ostida qolishini oldini oladi;
`viewportStableHeight` esa pastki panelni mahkamlash uchun
(`viewportHeight` **bunga yaramaydi** — hujjat buni ochiq aytadi).
Qulaylikka foydasi bor, lekin hujjat ularni **qulaylik** deb
**atamaydi** (M40-006).

### Halol chegara
`bots/webapps` — **114 934 belgi**, bu safar **0–39 953** oʻqildi.
Shuning uchun **haptika metodlari** va **funksiya yoʻqligida
degradatsiya** qoidasi bu modulda **yozilmadi** (M40-007). Bu —
**oʻqilmagan**, «yoʻq» emas.

---

## Ilgʻor — WCAG 2.2 bilan oʻlchash

### Standart haqida qisqacha
**W3C Recommendation, 12-dekabr 2024.** Toʻrt tamoyil: **Perceivable ·
Operable · Understandable · Robust**. Uch daraja: **A (eng past), AA,
AAA (eng yuqori)** (M40-009, M40-010).

Standartning oʻz ogohlantirishi yodda tursin:

> «even content that conforms at the highest level (**AAA**) will **not
> be accessible to individuals with all types** … of disability.»

### 2.2 nimani qoʻshdi
**Toʻqqizta** yangi mezon va **bitta olib tashlangan** (4.1.1 Parsing —
«Obsolete and removed»). Eng amaliylari:

| Mezon | Talab | Daraja |
|---|---|---|
| 2.5.8 Target Size | «at least **24 by 24 CSS pixels**» (kuchaytirilgani **44×44**) | AA / AAA |
| 2.5.7 Dragging | «**single pointer without dragging**, unless dragging is essential» | AA |
| 2.4.11 Focus Not Obscured | fokusdagi element «**not entirely hidden**» | AA |
| 2.4.13 Focus Appearance | fokus **3:1** kontrast, **2 CSS px** perimetr | AAA |
| 3.3.8 Accessible Authentication | «**cognitive function test** … **not required**» | AA |
| 3.3.7 Redundant Entry | avvalgi ma’lumot «**auto-populated** or … **select**» | A |
| 3.2.6 Consistent Help | yordam «in the **same order**» | A |

### Nega aynan shu mezonlar Telegram uchun qiziq
- **2.5.7 (surish):** Telegramda **surib javob berish** bor — unga
  **surmasdan** muqobil yoʻl bormi? (savol, da’vo emas)
- **3.3.8 (kirish):** bulut paroli **esda saqlashni** talab qiladi;
  standart esa **parol menejeri** va **nusxa-koʻchirish** ni yetarli
  muqobil deb sanaydi — Telegramda ular ishlaydimi?
- **2.5.8 (nishon):** reaksiya tugmalari va papka reykasi **24×24** dan
  kattami?

> **Hech bir katakchaga «mos» yoki «mos emas» deb yozilmagan** —
> chunki tekshirilmagan (M40-018). Bu modulning qiymati — **toʻgʻri
> savollar** va **oʻlchash usuli**.

### Oʻn qadamli test roʻyxati
`features.md` M40-030 da: ekran oʻqiruvchi · faqat klaviatura · nishon
oʻlchami · surish · 200 % masshtab · kontrast · «reduce motion» ·
kirish (parol menejeri) · transkript · natijani **versiya va sana**
bilan yozish.

Bu roʻyxat **manbadan olingan emas** — u WCAG mezonlaridan yigʻilgan
**metod**, shuning uchun unda Telegram haqida **da’vo yoʻq**.

---

## Nega bu modul hozircha **toʻliq emas**

Qulaylikning haqiqiy javoblari **ilovada** yashaydi, hujjatda emas.
**O-09** (computer-use ruxsati) hal boʻlmaguncha M40 **savollar
moduli** boʻlib qoladi — va buni yashirmaslik kerak (**H15**).

Ruxsat berilgan kunda tartib shunday: **M40-030** roʻyxatini yuqoridan
pastga bajarish → har natijani **versiya va sana** bilan yozish →
**M40-018** jadvalini toʻldirish → **M40-031** dagi 7 banddan
**kamida beshtasini** yopish.
