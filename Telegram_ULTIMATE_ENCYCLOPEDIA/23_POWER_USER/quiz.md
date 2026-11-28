# M23 — test (10 savol)

1. Bu modulda yangi funksiya tushuntiriladimi? Nega?
2. Global qidiruvning qaysi tablari **boʻsh soʻrov** bilan ham toʻladi?
3. Qaysi qidiruv tabi **pullik** va u qanday himoyalangan?
4. Global qidiruv natijalarida bitta chatdan nechta xabar koʻrsatiladi?
5. Bildirishnomalar necha qavatda boshqariladi?
6. `Include muted chats in unread count` ni oʻchirish nimaga olib keladi?
7. Qaysi qisqartma kontekstga qarab ikki xil ishlaydi?
8. Desktopda nechta akkaunt sloti bor va bu qayerdan ma’lum?
9. Saqlangan xabarlarda nimani saqlash **mumkin emas** va nega?
10. 30 daqiqalik maxfiylik auditining eng muhim qadami qaysi va qaysi amal **T3**?

---

## Javoblar kaliti

1. **Yoʻq.** section 15 ga koʻra M23 — faqat **retseptlar** moduli: har bir funksiya oʻz
   **uy modulida** dalil bilan yozilgan, bu yerda faqat havola beriladi (section 11,
   takror tushuntirish taqiqlangan).
2. **Media, Links, Files, Voice** — ularni hech narsa yozmasdan ochib, butun arxivni
   koʻrish mumkin. **Chats** tabi bunday ishlamaydi — unga soʻrov kerak.
   [M23-005 →M15-006]
3. **Posts** tabi: Premiumda kunlik bepul miqdor, keyin Stars. Tasodifan ishlatilmasligi
   uchun **alohida tugma** bilan ishga tushadi. [M23-005 →M15-005]
4. **Bittadan** — har chatdan bir xabar. Toʻliq roʻyxat uchun chatni ochib ichidan
   (`Ctrl+F`) qidirish kerak. [M23-005 →M15-002]
5. **Uch qavatda:** umumiy → **toifa** (Groups / Channels / Private) → alohida chat
   **istisnosi**. Eng tez natija toifa qavatida. [M23-004 →M17-003]
6. Belgidagi (badge) son faqat **haqiqatan javob kutayotgan** chatlarni koʻrsatadi —
   ovozsiz chatlar hisobga kirmaydi, shuning uchun son ma’noli boʻladi.
   [M23-002 →M17-007]
7. **`Ctrl+R`** — chat roʻyxatida va chat ichida boshqa-boshqa amal bajaradi. Shuning
   uchun «bir amal = bir tugma» degan taxmin shu yerda buziladi. [M23-001 →M19-007]
8. **6 ta** akkaunt sloti; bu **Desktop qisqartmalar roʻyxatidan** ma’lum (har bir slot
   uchun qisqartma bor). [M23-011 →M19-014, LIM-049]
9. **Parol, kirish kodi, hujjat rasmi** va shunga oʻxshash maxfiy ma’lumot. Sabab:
   Saqlangan xabarlar **bulutda** — akkauntga kirgan har kim koʻradi (H1, M45).
   [M23-003]
10. Eng muhim qadam — **Active sessions** ni koʻrib chiqish (notanish qurilma bormi).
    **Barcha** seanslarni ommaviy tugatish — **T3**, loyihada hech qachon bajarilmaydi;
    bitta notanish seansni tugatish esa T2 va buni foydalanuvchi oʻzi qiladi.
    [M23-006 →M02]
