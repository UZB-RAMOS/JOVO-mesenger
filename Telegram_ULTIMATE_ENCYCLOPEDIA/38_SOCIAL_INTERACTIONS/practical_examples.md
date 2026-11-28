# M38 — Amaliy mashqlar

> **`[TEST-ACCT]` · T2/T3.** Izoh yozish, muhokama guruhini ulash va
> antispamni yoqish — **boshqalar koʻradigan** amallar (T2); bloklash va
> shikoyat — **T3**. Shuning uchun mashqlar **faqat oʻqish** rejimida
> yoki **Saqlangan xabarlarda** bajariladi.
>
> Men bu mashqlarning hech birini bajarmadim.

---

## 1-mashq (boshlangʻich) · Bloklash **nimani** toʻsishini jadvalga yozing

**Maqsad:** M38-018 ni tushunish — bitta emas, **ikkita** roʻyxat borligini.

**Qadamlar (hech narsa oʻzgartirmasdan)**
1. `Settings › Privacy and Security` ni **oching va oʻqing** (T0).
2. **Blocked Users** boʻlimini oching, **soniga** qarang — **ismlarni
   yozib olmang** (H7).
3. Quyidagi jadvalni **hujjat asosida** toʻldiring, soʻng ilovadagi
   yozuvlar bilan solishtiring:

   | Savol | Javobingiz |
   |---|---|
   | Bloklangan odam sizga **yoza oladimi**? | |
   | **Statusingizni** koʻradimi? | |
   | **Profil rasmingizni** koʻradimi? | |
   | **Storylaringizni** koʻradimi? | |
   | Faqat storylarni yopish mumkinmi? | |
   | Odam bloklanganini **biladimi**? | |

4. Javoblarni M38-018 bilan solishtiring.

**Kutilgan natija:** oxirgi ikki savol eng qiziq — **ha**, faqat
storylarni yopish mumkin (`my_stories_from`), va **yoʻq**, bloklangan
peerga yangilanish **yuborilmaydi**.

**Tekshirish usuli:** M38-018 · **Qoida:** roʻyxatdagi **ismlarni hech
qayerga koʻchirmang** (H7).

---

## 2-mashq (oʻrta) · Kanal izohi **qayerda yashaydi** — oʻzingiz tekshiring

**Maqsad:** M38-004 ni amalda koʻrish.

**Qadamlar (faqat kuzatish)**
1. Oʻzingiz obuna boʻlgan, **izohlari ochiq** kanalni oching.
2. Bir postning **izohlar** tugmasini bosing.
3. Ochilgan oynaning **tepasiga** qarang: qaysi chat nomi koʻrinadi —
   **kanalnikimi** yoki **boshqa guruhnikimi**?
4. Eng yuqoridagi xabar nima? U **kanal postining nusxasi** emasmi?
5. Xulosa yozing: izohlar **texnik jihatdan qayerda** saqlanmoqda?

**Kutilgan natija:** izohlar **bogʻlangan supergruppada**, va eng
yuqoridagi xabar — **avto-forward qilingan post**. Demak izoh boʻlimi =
oʻsha xabarning **treadi**.

**Keyin oʻylab koʻring:** agar muhokama guruhi oʻchirilsa, izohlarga
nima boʻladi? (Javob M38-004 da.)

> **Izoh yozmang** — bu **T2**, boshqalar koʻradi.

**Tekshirish usuli:** M38-004, M38-005.

---

## 3-mashq (ilgʻor) · «Maqola yoʻq» degan xulosani **oʻzingiz** chiqaring

**Maqsad:** VR-061 va VR-062 qoidalarini qoʻllash. Bu mashq M36 va M37
dagi mashqlarning davomi, lekin **teskari** holatni oʻrgatadi.

**Qadamlar**
1. Toʻrtta mavzuni oling: **jamoalar** · **hashtag** · **shikoyat** ·
   **raqamli farovonlik**.
2. **Birinchi qatlam** — `telegram.org/faq` da har birini qidiring.
   Qaysilari **bor**?
3. **Ikkinchi qatlam** — `core.telegram.org/api` **indeksini** oching va
   har biri uchun **havola** bormi, qarang.
4. Jadvalni toʻldiring:

   | Mavzu | FAQ da | API indeksida | Xulosa |
   |---|---|---|---|
   | Jamoalar | | | |
   | Hashtag | | | |
   | Shikoyat | | | |
   | Raqamli farovonlik | | | |

5. Har bir qatorga **toʻgʻri** xulosa yozing: «hujjatlanmagan» emas,
   balki **«qaysi qatlamda yoʻq»**.

**Kutilgan natija:** uchtasi FAQ da **bor**, API da **yoʻq**; toʻrtinchisi
(**farovonlik**) **ikkalasida ham yoʻq** → bu **NOT FOUND**, qolgan
uchtasi esa **«texnik tomoni NOT VERIFIED»**.

**Nega muhim:** M36 da **aksincha** edi — sxemada bor, FAQ da yoʻq.
Ikki holat **bir xil soʻz** bilan («hujjatlanmagan») atalsa,
**ma’lumot yoʻqoladi**.

**Tekshirish usuli:** M38-012, M38-014, M38-019, M38-024.

---

## 4-mashq (ixtiyoriy) · Himoyalangan kontentning **chegarasini** aniqlang

**Maqsad:** M38-022 — hujjat **nima demasligini** koʻrish.

**Qadamlar (faqat oʻqish)**
1. `core.telegram.org/api/content-protection` sahifasini oching.
2. Quyidagi **toʻrt** atamani qidiring: `bypass` · `cannot prevent` ·
   `determined` · `limitation`.
3. Natijani yozing: **nechtasi topildi**?
4. Endi asosiy jumlani toping: «must still be treated **as if** …
   must be disabled». Bu jumla **kimga** qaratilgan — serverga,
   foydalanuvchigami yoki **mijoz dasturiga**?
5. Xulosa yozing: bu **texnik kafolatmi** yoki **qoida**?

**Kutilgan natija:** toʻrt atamaning **hech biri** topilmaydi; jumla esa
**mijozga** qaratilgan. Demak himoya **mijozning rioya qilishiga**
tayanadi.

> **Buni ogohlantirish sifatida yozing, chetlab oʻtish usuli sifatida
> emas** (H6). Amaliy maslahat bitta: **himoyalangan kontentni
> maxfiylik kafolati deb hisoblamang**.

**Tekshirish usuli:** M38-022 · **Davomi:** M45 (tahdid modeli).

---

## Nima qilinmaydi (va nega)

| Amal | Nega mashq emas |
|---|---|
| Izoh yozish | **T2** — boshqalar koʻradi |
| Muhokama guruhini ulash | **T2** + **guruh tarixini ochadi** |
| Antispamni yoqish | **T2** — xabarlarni **oʻchiradi** |
| Birovni bloklash | **T3** — munosabatga ta’sir qiladi |
| Shikoyat yuborish | **T3** — qaytarilmas, boshqa odamga ta’sir qiladi |
| Bloklanganlar roʻyxatidagi **ismlarni** yozib olish | **H7** |
| Jamoaga chat qoʻshish | **T2** — boshqa a’zolar koʻradi |
| Fakt-tekshiruv yorligʻini qoʻshishga urinish | faqat **mustaqil tekshiruvchilar** qila oladi |
| Himoyalangan kontentni saqlash yoʻlini izlash | **H6** — chetlab oʻtish bu loyihada yoʻq |
