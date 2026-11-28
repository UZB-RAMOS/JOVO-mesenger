# M17 — test (10 savol)

1. Bildirishnoma sozlamalarining «uch qavati» nima?
2. Namunaviy bildirishnoma ostidagi **Name** va **Text** belgilari nimani boshqaradi?
3. «Istisno» (exception) nima va uni qayerda koʻrish mumkin?
4. Badge counter dagi «Count unread messages» oʻchirilsa, belgida nima koʻrsatiladi?
5. Windows bilan integratsiya uchun qanday ikkita kalit bor?
6. Bir vaqtda ekranda nechta bildirishnoma koʻrsatilishi mumkin?
7. Bildirishnoma tovushi sifatida nimadan foydalanish mumkin va u qanday sinxronlanadi?
8. Tovush uchun qanday uchta chegara bor?
9. «Simple push» nima va nega u maxfiylik uchun afzal?
10. `SESSION_REVOKE` nima va nega u muhim?

---

## Javoblar kaliti

1. **Umumiy sozlamalar** (Global settings) → **chat toifalari** (Private / Groups / Channels)
   → **alohida chat istisnolari**. Ustiga Windows ning oʻz qoidalari qoʻshiladi. [M17-001, M17-003]
2. Bildirishnomada **kim yozgani** (Name) va **xabar matni** (Text) koʻrinishini. Toʻrt
   kombinatsiya mumkin; ochiq joyda ishlaganda Text oʻchiriladi. [M17-002]
3. Bitta chat yoki kanal uchun umumiy qoidadan **farqli** sozlama. Toifa qatori ostida
   ularning **soni** koʻrsatiladi («On, N exceptions»). [M17-003]
4. **Chatlar soni** koʻrsatiladi (xabarlar soni emas). [M17-007]
5. **«Use Windows notifications»** (tizim bildirishnomalariga oʻtish) va **«Respect system
   Focus mode»** (Windows diqqat rejimiga boʻysunish). [M17-008]
6. **1 dan 5 tagacha** (`Notifications count`). [M17-009, LIM-046]
7. Serverga **yuklangan tovush fayli**, yoki toʻgʻridan-toʻgʻri **mavjud ovozli xabar** (server
   uni konvertatsiya qiladi). Saqlangan tovushlar **barcha qurilmalar** orasida sinxronlanadi. [M17-010]
8. **Davomiylik** (soniya), **saqlanadigan tovushlar soni** va konvertatsiyadan keyingi
   **fayl hajmi** — uchalasi ham server sozlamasida. [M17-010, LIM-043…LIM-045]
9. Push xizmatiga faqat **«yangi narsa bor»** signali yuboriladi; ilova mazmunni oʻzi
   MTProto orqali oladi. Shuning uchun push xizmati xabar mazmunini **umuman koʻrmaydi**. [M17-012]
10. Bu — **koʻrinmaydigan xizmat bildirishnomasi**: seans bekor qilinganini qurilmaga darhol
    yetkazadi. Begona seansni tugatganingizda u tezda kuchga kirishini ta’minlaydi. [M17-015]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
