# M17 — amaliy mashqlar

**Qoida (H14):** mashqlarni **siz** bajarasiz. Inspeksiya paytida men hech bir kalitni
bosmadim. Bu moduldagi oʻzgarishlar asosan **T2** (sizga xabar kelishini oʻzgartiradi) —
har birini qaytarish oson, lekin qaroringiz bilan boʻladi.

---

## Boshlangʻich — «Ochiq ofis rejimi»

**Maqsad:** ekran boshqalarga koʻringanda xabar mazmuni chiqmasligiga erishish.

1. `Settings › Notifications and Sounds` ni oching.
2. Namunaviy bildirishnoma ostidagi **Text** belgisini oʻchiring, **Name** ni qoldiring.
3. Oʻzingizga Saqlangan xabarlar orqali emas, **boshqa akkaunt yoki tanishingiz** orqali
   xabar yubortiring.
4. Ekranda chiqqan bildirishnomaga qarang.
5. Endi **Name** ni ham oʻchirib, qayta sinang.

**Kutilgan natija:** (4) kim yozgani koʻrinadi, matn koʻrinmaydi; (5) faqat «yangi xabar»
turi koʻrsatiladi (M17-002).

**Qanday tekshiriladi:** bildirishnoma oynachasidagi matnni oʻqing — xabar mazmuni boʻlmasligi
kerak.

**Qaytarish:** ikkala belgini qayta yoqing.

---

## Oʻrta — «Shovqinni uch qavatda kamaytirish»

**Maqsad:** keraksiz bildirishnomalarni toifa va istisno bilan boshqarish.

1. `Notifications for chats` da **Groups** va **Channels** kalitlarini oʻchiring.
2. Siz uchun muhim **bitta** guruhni oching va oʻsha chatning oʻz sozlamasida bildirishnomani
   **yoqing** — bu **istisno** boʻladi.
3. Sozlamalarga qaytib, Groups qatori ostida istisnolar **soni** oʻzgarganini tekshiring.
4. **Reactions** kalitini oʻchiring.
5. `Events` da «Pinned messages» ni oʻchiring.
6. Yarim kun ishlang va qancha bildirishnoma kelganini baholang.

**Kutilgan natija:** (3) istisnolar soni 1 taga oshadi; (6) bildirishnomalar soni sezilarli
kamayadi, lekin muhim guruh ishlayveradi (M17-003, M17-004, M17-005).

**Qanday tekshiriladi:** sozlamalardagi «On, N exceptions» yozuvi.

---

## Ilgʻor — «Windows bilan kelishuv va hisoblagich»

**Maqsad:** tizim integratsiyasini va badge mantigʻini tushunish.

1. `Badge counter` da **«Count unread messages»** ni oʻchiring. Vazifalar panelidagi songa
   qarang — endi **chatlar soni** koʻrsatiladi. Keyin qaytaring (M17-007).
2. **«Include muted chats in unread count»** ni oʻchiring va ovozsiz chatlardan xabar kelganda
   son oʻzgarmasligini tekshiring.
3. `System integration` da **«Use Windows notifications»** ni yoqing. Endi bildirishnoma
   Windows uslubida chiqadi va **Action Center** ga tushadi (M17-008).
4. Shu holatda `Location on the screen` va `Notifications count` sozlamalari **ta’sir
   qiladimi** — tekshiring. (Bu hujjatda yozilmagan; natijani yozib qoʻysangiz, loyihadagi
   `NOT VERIFIED` elementni yopadi.)
5. Windows da **Focus assist / Diqqatni jamlash** rejimini yoqing va Telegramdagi
   **«Respect system Focus mode»** kalitini avval oʻchiq, keyin yoqiq holatda sinab koʻring.
6. Muhim bir chat uchun **maxsus tovush** yuklang (yoki ovozli xabarni tovushga aylantiring)
   va uni boshqa qurilmangizda ham koʻring — tovushlar sinxronlanadi (M17-010).

**Kutilgan natija:** (3) bildirishnoma koʻrinishi oʻzgaradi; (5) kalit yoqilganda Focus rejimida
bildirishnoma chiqmaydi; (6) yuklangan tovush ikkala qurilmada koʻrinadi.

**Qanday tekshiriladi:** Windows Action Center ni oching — Telegram bildirishnomalari u yerda
toʻplanayotgan boʻlishi kerak.

**Eslatma:** tovush fayli uchun chegaralar bor (davomiylik, soni, hajm) — ular server
sozlamasida va aniq sonlar hujjatda koʻrsatilmagan (LIM-043…LIM-045).
