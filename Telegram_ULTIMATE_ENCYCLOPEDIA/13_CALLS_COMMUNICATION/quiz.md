# M13 — test (10 savol)

1. Shaxsiy (1:1) qoʻngʻiroqlar qanday himoyalangan va bu bulutli chatlardan nimasi bilan farq qiladi?
2. Qoʻngʻiroq paytida koʻrinadigan 4 ta emoji nima uchun kerak va u qanday hosil qilinadi?
3. Nega 333 tadan atigi 4 ta emoji yetarli deb hisoblanadi?
4. P2P va relay (reflector) orasidagi farq nima — maxfiylik nuqtai nazaridan?
5. Guruh qoʻngʻiroqlarining uch turini ayting va ularning asosiy farqini tushuntiring.
6. Guruhda video chatni kim boshlay oladi va bir vaqtda nechta boʻlishi mumkin?
7. Ekranni ulashish qaysi qoʻngʻiroq turlarida **ishlamaydi**?
8. Admin ishtirokchini majburan oʻchirgandan keyin «yoqsa», nima sodir boʻladi?
9. RTMP rejimidagi stream key nima va u bilan qanday muomala qilish kerak?
10. «Stream mode» nima va u qachon yoqiladi?

---

## Javoblar kaliti

1. Ular **uchdan-uchgacha (E2E) shifrlangan** — mazmunini serverlar ocha olmaydi. Oddiy bulutli
   chatlar esa mijoz–server shifrlash bilan ishlaydi va serverda saqlanadi. [M13-001]
2. Bu **kalitni tasdiqlash**: oʻrtada tinglovchi (MiTM) yoʻqligini koʻrsatadi. Umumiy kalit va
   qoʻngʻiroq qiluvchining `g_a` qiymati birlashtirilib SHA256 olinadi, natija toʻrtta 64 bitli
   songa boʻlinadi va har biri emojilar soniga boʻlinib, qoldiq boʻyicha emoji tanlanadi. [M13-002]
3. Chunki Telegram DH ning **uch xabarli** modifikatsiyasini ishlatadi (birinchi xabarda `g_a`
   emas, uning **xeshi** yuboriladi). Shu sababli 333 tadan 4 ta emoji **0,9999999999** ehtimol
   beradi. [M13-002]
4. **P2P** — toʻgʻridan-toʻgʻri ulanish: tezroq, lekin suhbatdosh **IP manzilingizni koʻradi**.
   **Relay** — Telegram serverlari orqali: IP yashirin. Ikkala holatda ham mazmun E2E
   shifrlangan boʻlib qoladi. [M13-003]
5. **Video chat/livestream** (guruh yoki kanalga bogʻlangan), **live story** (storyga bogʻlangan,
   pullik izoh va xayriya bor), **konferensiya** (hech nimaga bogʻlanmagan, taklif havolasi bor,
   blokcheyn asosida E2E). [M13-004]
6. Faqat **`manage_call`** admin huquqiga ega adminlar; bir guruh/kanalda bir vaqtda **bitta**,
   yangisi avvalgisini tugatadi. [M13-005]
7. **Live storylarda** va **RTMP rejimidagi** video chat/livestreamlarda. Sababi: u yerda faqat
   bitta nashriyotchi boʻladi. [M13-008]
8. Darhol yoqilmaydi — ishtirokchiga **oʻzini yoqish huquqi** beriladi va u mikrofonini oʻzi
   yoqishi kerak. Adminlarni esa majburan oʻchirib boʻlmaydi. [M13-009]
9. Bu tashqi dasturdan efirga media joylash kaliti. Hujjat uni **maxfiy saqlashni** talab qiladi;
   shubha boʻlsa bekor qilib yangisi olinadi. Skrinshot, log yoki hujjatda koʻrinmasligi kerak (H1). [M13-013]
10. Jonli WebRTC oʻrniga **media boʻlaklarini yuklab olish** rejimi. Server katta auditoriyani
    masshtablash uchun avtomatik oʻtkazadi yoki qoʻngʻiroq RTMP rejimida boʻlsa qoʻllanadi. [M13-014]

**Baholash:** 9–10 — ilgʻor · 6–8 — oʻrta · 0–5 — `guide.md` ni qaytadan oʻqing.
