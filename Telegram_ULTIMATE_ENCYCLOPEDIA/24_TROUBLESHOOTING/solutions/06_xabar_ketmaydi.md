# 06 — Xabar yuborilmaydi (uchta boshqa-boshqa sabab)

> Bu fayl **6-qism** qoidasining eng yaxshi misoli: bir xil belgi, **uch xil** sabab.

## 1. Belgi
Xabar yonida soat belgisi qoladi, qizil undov chiqadi yoki ilova «yuborib
boʻlmadi» deydi. Ba’zi hollarda esa **Stars** soʻraladi.

## 2. Tezkor tekshiruv (T0)
1. **Kontaktingizga** xabar ketadimi? Ketsa — bu **cheklov** holati.
2. Ekranda **Stars** soʻralayaptimi? Soʻralsa — bu **pullik xabar**.
3. **Guruhda** «kuting» deb yozilyaptimi? Yozilsa — bu **slowmode**.

## 3. Sabab — uchtadan birini tanlang

### A. Cheklangan akkaunt
Shikoyat qilingan akkauntlar **faqat** raqamini kontakt sifatida saqlab olgan odamlarga
yoza oladi. Ya’ni notanishlarga yozish imkoniyati olinadi. [E2|SRC-004, SRC-058]
→ Toʻliq tavsif: [`02_akkaunt_cheklandi.md`](02_akkaunt_cheklandi.md)

### B. Pullik xabar (Star Message)
Ba’zi foydalanuvchilar **kontaktlarida boʻlmagan** odamlardan xabar uchun **Stars**
bilan kichik toʻlov oladi — bu spamni kamaytirish vositasi. Qancha Stars kerakligi
**yuborishdan oldin** koʻrinadi, va qabul qiluvchi javob bersa toʻlovni **qaytarishi**
mumkin. [E2|SRC-004]

**Toʻlamaslik yoʻllari (rasmiy):** oʻsha odam sizga **birinchi** yozishini kutish yoki
sizni **kontaktga qoʻshishini** soʻrash. [E2|SRC-004]

> **Loyiha qoidasi (H13):** men Stars sotib olmayman va toʻlov qilmayman. Toʻlov
> oynasi chiqsa — **bekor qilinadi** va holat shu yerda qayd etiladi.

### C. Slowmode yoki boshqa server cheklovi
Guruhda **slowmode** yoqilgan boʻlsa, server `SLOWMODE_WAIT_X` qaytaradi: keyingi
xabargacha **X soniya** kutish kerak. [E2|SRC-052] Umumiy chastota cheklovi esa
`FLOOD_WAIT_X`; Premium bilan olib tashlanadigan variant — `FLOOD_PREMIUM_WAIT_X`. [E2|SRC-052]

## 4. Yechim
| Sabab | Nima qilinadi | Tier |
|---|---|---|
| A — cheklov | kutish; xato boʻlsa **@SpamBot** [E2 · SRC-058] | T0 / T2 |
| B — pullik xabar | kutish, kontaktga qoʻshilishni soʻrash **yoki** toʻlash (**siz** hal qilasiz) | T0 / T2 |
| C — slowmode | koʻrsatilgan soniyani kutish [E2 · SRC-052] | T0 |

Bitta **aniq** odamga ketmasa va boshqalarga ketsa — u sizni **bloklagan** boʻlishi
mumkin: server bunda **403 FORBIDDEN** beradi (maxfiylik buzilishi). [E2|SRC-052]

## 5. Oldini olish
- Notanishga yozishdan oldin oʻylang — bu cheklovning asosiy sababi (M24-002).
- Guruh adminisiz slowmode qiymatini biling (M05).
- Oʻzingiz pullik xabarni yoqsangiz, kontaktlaringiz bundan **ta’sirlanmaydi** (M02).

## 6. Bu sizning holatingiz emas, agar…
- …**hamma** chatga ketmasa va ilova «Connecting…» da tursa →
  [`04_ulanish_yoq.md`](04_ulanish_yoq.md).
- …**fayl** ketmasa, matn ketsa → fayl oʻlchami yoki DC masalasi (M09, M18-007).
- …`USER_DEACTIVATED` koʻrsatilsa → suhbatdoshning akkaunti **oʻchirilgan**. [E2|SRC-052]
