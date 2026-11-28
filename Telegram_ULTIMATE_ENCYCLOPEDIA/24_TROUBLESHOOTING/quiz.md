# M24 — test (12 savol)

1. Xato kodi **403** nimani bildiradi va aybdor kim?
2. Xato kodi **406** ning oʻzgachaligi nimada?
3. Kirish kodi SMS dan tashqari qanday yoʻl bilan kelishi mumkin va u qayerda turadi?
4. Nega qoʻngʻiroq bilan kod ba’zan ishlamaydi?
5. Telegram statsionar (landline) raqamlarni qoʻllab-quvvatlaydimi?
6. Kodni doʻstingizga forward qilsangiz nima boʻladi va nega?
7. Bitta raqam uchun kuniga nechta kirish urinishi bor?
8. **Limited** va **Frozen** holatlari qanday farq qiladi? Kamida uchta farq aytib bering.
9. Cheklangan akkaunt kimlarga yoza oladi?
10. Xabar uchun **Stars** soʻralsa, bu nima va toʻlamasdan nima qilish mumkin?
11. Bildirishnoma uch qavatda boshqariladi — rasmiy FAQ uchinchi qavatda qaysi ikki
    ishlab chiqaruvchini **nomi bilan** sanaydi?
12. Rasmiy xizmat bildirishnomalari qaysi chatlardan keladi va Telegram sizdan nimani
    **hech qachon** soʻramaydi?

---

## Javoblar kaliti

1. **403 FORBIDDEN** — maxfiylik buzilishi: masalan sizni **bloklagan** odamga yozishga
   urinish. Aybdor sizda emas — suhbatdoshning sozlamasida. [M24-002 · SRC-052]
2. **406 NOT_ACCEPTABLE** xatosini ilova **koʻrsatmasligi** kerak: server toʻgʻri,
   tarjima qilingan matnni alohida `updateServiceNotification` yangilanishi bilan
   yuboradi. Istisno — `AUTH_KEY_DUPLICATED`. [M24-002 · SRC-052]
3. Kod **Telegram ichida** kelishi mumkin (`sentCodeTypeApp`) — u **barcha boshqa kirgan
   seanslarga** xizmat xabari sifatida yuboriladi va «Telegram» nomli, **koʻk belgili**
   tasdiqlangan chatda turadi. [M24-003 · SRC-059, SRC-004]
4. Rasmiy FAQ ga koʻra: qoʻngʻiroq bilan dictovka qilinadigan kod **ba’zi operatorlarda
   mavjud emas** yoki **ikki bosqichli tasdiqlash yoqilgan** boʻlishini talab qiladi.
   [M24-003 · SRC-004]
5. **Yoʻq.** Telegram akkaunti faqat **mobil** raqamga bogʻlanadi. [M24-003 · SRC-004]
6. Server kodni **avtomatik bekor qiladi** (forward qilinsa yoki xabar ichida
   yuborilsa); mijoz esa skrinshot/forwardda kodni darhol bekor qilishi kerak. Kod =
   `777000` dan kelgan **5–7 raqamli** ketma-ketlik. Bu nosozlik emas, **himoya**.
   [M24-004 · SRC-059, LIM-060]
7. Hujjat «masalan **5**, lekin bu oʻzgarishi mumkin» deb yozadi; chegaradan keyin
   **keyingi kungacha** FLOOD xatosi qaytadi. Shuning uchun qayta-qayta soʻrash
   zararli. [M24-005 · SRC-059, LIM-059]
8. Istalgan uchtasi: **sabab** (spam shikoyatlari ↔ jiddiy ToS buzilishi) ·
   **yozish** (kontaktlarga mumkin ↔ hech kimga mumkin emas) ·
   **vaqt** (kutish yordam beradi ↔ muddat tugaganda **akkaunt oʻchiriladi**) ·
   **apellatsiya** (@SpamBot ↔ ilova ichidan). [M24-009 · SRC-058, SRC-004, SRC-059]
9. Raqamini **kontakt sifatida saqlab olgan** odamlarga; va **sizga birinchi yozgan**
   har kimga javob bera oladi. [M24-007 · SRC-058]
10. Bu **Star Message** — ba’zi foydalanuvchilar kontaktlarida boʻlmagan odamlardan
    kelgan xabar uchun Stars da kichik toʻlov oladi (spamga qarshi). Toʻlamaslik uchun:
    oʻsha odam sizga **birinchi** yozishini kutish yoki sizni **kontaktga qoʻshishini**
    soʻrash. [M24-010 · SRC-004]
11. **Huawei** (`Phone Manager App › Protected Apps`) va **Xiaomi**
    (`Services › Security › Permissions › Autostart`). [M24-012 · SRC-004]
12. **«Telegram»** (raqam `42777`) va **@AbuseNotifications** (raqam `4240005`).
    Telegram sizdan **2SV parolini yoki tasdiqlash kodlarini hech qachon soʻramaydi**.
    [M24-020 · SRC-004]
