# Ish oqimi 06 — 30 daqiqalik maxfiylik auditi

**Daraja:** ilgʻor · **Vaqt:** 30 daqiqa (yiliga 2 marta)
**Manba kartalari:** M02 (maxfiylik, seanslar, 2SV), M17-002 (oldindan koʻrish),
M19-011 (`tdata`), M20-006/M20-007 (veb seanslari), M45 (tahdid modeli)

> **Eslatma:** bu oqimdagi har bir oʻzgarishni **siz** qilasiz. Loyihada tayyorlangan
> takliflar `REPORTS/recommended_configuration.md` da **CR** shaklida turadi va ular
> `APPROVE CR-###` bilan bajariladi (section 4.3).

---

## Maqsad
Akkaunt va qurilmalaringizning maxfiylik holatini bir martada koʻrib chiqish.

## Qadamlar

### 1. Seanslar (10 daqiqa) — eng muhim qadam
1. `Settings › Privacy and Security › Active sessions` ni oching (M02).
2. Har bir qurilmani **tanib oling**. Notanish boʻlsa — uni tugating (bu T2; **bitta**
   seansni tugatish xavfsiz).
3. **Veb seanslarini** alohida tekshiring (M20-006): brauzerda qolgan seans boʻlishi
   mumkin.
4. Seans tugatilganda qurilma buni **darhol** biladi (`SESSION_REVOKE`, M17-015).

### 2. Kim nimani koʻradi (10 daqiqa)
Quyidagilarni koʻrib chiqing (M02): oxirgi faollik, telefon raqami, profil rasmi, bio,
tugʻilgan kun, forward havolasi, qoʻngʻiroqlar, **guruhlarga qoʻshish** (eng koʻp spam
shu yerdan keladi), sovgʻalar.

### 3. Qurilma gigiyenasi (5 daqiqa)
- **Bildirishnomada matn** koʻrinadimi? Ochiq joyda ishlasangiz — oʻchiring (M17-002).
- **Avtoishga tushirish** umumiy kompyuterda yoqiqmi? Oʻchiring (M16-012).
- **`Ctrl+L`** bilan qulflash odatini qoʻllang (M19-006).
- **Portativ nusxa** USB da qolmaganmi? U yerda `tdata` — jonli seans (M19-002, M19-011).

### 4. Himoya qatlamlari (5 daqiqa)
- **2SV** (bulutli parol) yoqilganmi? (M02)
- Tiklash e’pochtasi joyidami?
- Parol **parol menejerida** saqlanadimi?

## Nima tejaydi
Vaqt tejamaydi — **xavfni kamaytiradi**. Eng koʻp uchraydigan hodisa (begona seans) shu
oqim bilan oʻz vaqtida topiladi.

## Xavf
- **Barcha** seanslarni ommaviy tugatish — T3 (men bajarmayman); uni faqat zarurat
  boʻlganda **siz** qilasiz.
- 2SV parolini unutish — akkauntga kirishni yoʻqotishga olib keladi. Parolni menejerda
  saqlang.
- `tdata` ni hech kimga **yubormang** — «yordam beraman» degan soʻrov firibgarlik
  belgisidir (M19-011, M45).

## Tekshirish
Audit oxirida: seanslar roʻyxatida **faqat siz taniydigan** qurilmalar qolishi kerak.

## Qaytarish
Har bir maxfiylik sozlamasi mustaqil va qaytariladi. Tugatilgan seans esa **qaytarilmaydi** —
oʻsha qurilmada qaytadan kirish kerak boʻladi.
