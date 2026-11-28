# M32 — LIVE STREAMING & EVENTS · qoʻllanma

**Tekshirilgan:** hujjatlar 2026-11-27 · **Dalil:** E2
**Kartalar:** `features.md` (M32-001 … M32-023) · **Manbalar:** `references.md`

> **Doira.** Qoʻngʻiroq **mexanikasi** — M13 da (turlar, P2P, ekran ulashish,
> qurilma sozlamalari). Bu modul **tadbir** tomonini yozadi: rejalashtirish,
> eslatma, yozib olish, modaratsiya, limitlar va ish oqimi.
>
> **Bu modulda efir yoqilmadi**, yozuv olinmadi, RTMP kaliti koʻrilmadi (H1).

---

## Boshlangʻich — qaysi efirni tanlash kerak

Telegramda «efir» bitta narsa emas. Tadbir uchun **ikki** variant bor:

| Agar sizga kerak boʻlsa | Tanlang | Nega |
|---|---|---|
| Koʻp tomoshabin, bir tomonlama efir | **Kanal livestreami** | koʻruvchi soni **cheklanmagan** (M32-016) |
| Muhokama, savol-javob, bir nechta notiq | **Guruh video chati** | qoʻl koʻtarish va modaratsiya ishlaydi (M32-010) |

**Eng koʻp qilinadigan xato:** katta tadbirni guruh video chatida oʻtkazish.
Guruhda ishtirokchi chegarasi bor (`groupcall_video_participants_max`
standarti **1000**), kanal livestreamida esa hujjat ochiq aytadi:
«livestreams allow **∞** participants» (M32-016).

### Bilib olish kerak boʻlgan uchta fakt

1. **Rejalashtirilgan efir oʻzi boshlanmaydi.** Belgilangan vaqt kelganda
   server hech narsa qilmaydi — efirni **qoʻlda** boshlash kerak (M32-003).
   Bu tadbirlarda eng koʻp yoʻqotishga olib keladigan fakt.
2. **Rejalashtirish oynasi 10 soniya – 8 kun.** Undan uzoqroq e’lon oddiy
   post bilan qilinadi (M32-002).
3. **Oʻzgartirib boʻlmaydigan narsa:** yangi efir ochish eskisini
   **tugatadi** (M32-015).

---

## Oʻrta — tadbirni tayyorlash

### Rejalashtirish va eslatma
Efir rejalashtirilganda obunachilar **«menga eslat»** tugmasini oladi
(`toggleGroupCallStartSubscription`). Ikki shart:
- obuna **faqat boshlanishdan oldin** ishlaydi (M32-004);
- eslatma **kanal posti sifatida emas**, Telegramning xizmat akkauntidan
  (**ID 777000**) keladi (M32-004).

### Notiqlarni chaqirish — admin qilmasdan
M32 ning eng foydali amaliy topilmasi: taklif havolasining
**`can_self_unmute`** flagi. Admin shu flag bilan havola yasasa, havola
orqali kirgan odam **gapira oladi** — uni admin qilish **shart emas**
(M32-008).

**Lekin:** bu havola **yopiq** guruh va kanallarda **ishlamaydi** (M32-009).
Notiqli tadbir uchun **ommaviy** kanal osonroq.

### Mikrofonlarni boshqarish
`join_muted` ni **yoqib qoʻying** — aks holda har yangi kelgan odam ochiq
mikrofon bilan kiradi (M32-013). Uni faqat **RTMP boʻlmagan** efirda
oʻzgartirish mumkin.

Mute modeli **uch holatli** (M32-011):

| Holat | Ma’nosi |
|---|---|
| `muted`, `can_self_unmute` **yoʻq** | majburan jim — **oʻzi ocholmaydi** |
| `muted` + `can_self_unmute` | jim, lekin **ocholadi** |
| `muted` yoʻq | gapirmoqda |

**Nozik joy:** majburan jim qilingan odamni «ochish» uni darhol ochmaydi —
unga faqat **oʻzini ochish huquqi** qaytariladi (M32-011).

**Adminlar ustidan:** adminni jim qilish mumkin, lekin **jim ushlab turish**
mumkin emas — u har doim oʻzini ochib oladi (M32-012).

### Savol-javob (Q&A)
Qoʻl koʻtarish faqat **video chat/livestreamda** ishlaydi. U **ishlamaydigan**
joylar (M32-010):
- **RTMP** rejimidagi efirlar;
- **live story** lar (RTMP ham, oddiy ham);
- konferensiyalar.

> **Tadbir uchun eng muhim qaror:** **Q&A kerak boʻlsa, RTMP ishlatmang.**
> RTMP sifatni oshiradi, lekin savol-javobni **butunlay oʻchiradi**.

---

## Ilgʻor — yozib olish, RTMP va kechikish

### Yozib olish
`toggleGroupCallRecord` — faqat ovoz yoki **video** (`video`), vertikal yoki
gorizontal (`video_portrait`). Yozuv tugaganda **adminning Saqlangan
xabarlariga** yuboriladi (M32-005).

**Hujjat javob bermaydigan uchta savol** (M32-006):
1. ishtirokchilar ogohlantiriladimi — **hujjatlanmagan**;
2. vaqt chegarasi bormi — **hujjatlanmagan**;
3. aniq qaysi admin huquqi kerak — faqat «Admins» deyilgan.

> **Shuning uchun:** yozib olishdan oldin ishtirokchilarni **oʻzingiz
> ogohlantiring**. Koʻp mamlakatda bu huquqiy talab, va Telegram buni
> kafolatlamaydi. Yozuv bulutda (Saqlangan xabarlarda) qoladi — H7.

### RTMP kaliti bilan ishlash
`getGroupCallStreamRtmpUrl` **URL va kalit** beradi. Hujjatning oʻzi aytadi:
kalit «grants permission to publish media and must be kept **secret**»
(M32-019).

| Vaziyat | Nima qilish |
|---|---|
| Kalit kerak | metodni chaqirish — **bir xil** kalit qaytadi |
| Kalit koʻrinib qoldi (skrinshot, ekran ulashish) | **`revoke = boolTrue`** — eski kalit **bekor** boʻladi |
| Live story uchun | `live_story` flagini qoʻyish |

**Hujjatlanmagan:** efir **davom etayotganda** `revoke` qilish efirni uzadimi
(M32-019). Shuning uchun efir vaqtida kalitni tiklamaslik maqsadga muvofiq.

### Kechikish — nega savol-javob «sekin» ishlaydi
Auditoriya kattalashganda server tinglovchilarni **stream rejimiga**
oʻtkazadi. Chegaralar (M32-017):

| Kontekst | Chegara |
|---|---|
| Kanal livestreami | **~30** ishtirokchi |
| Superguruh / oddiy guruh | **1000** |
| Test DC | **100** |

Stream rejimida mijoz **1000 ms** li boʻlaklarni yuklab oladi va standart
**2000 ms** bufer bilan ijro etadi (M32-018). Ya’ni kanal efirida **30
kishidan keyin** koʻpchilik tomoshabin kamida ikki soniya kechikish bilan
koʻradi.

**Amaliy xulosa:** real vaqtli savol-javobni **kichik guruh** video chatida
qiling; kanal livestreami **e’lon va taqdimot** uchun.

**Ogohlantirish:** hujjat ochiq yozadi — bu chegaralar
«**server-controlled and may change**». Ya’ni ularni qat’iy raqam deb
hisoblamaslik kerak (M32-017).

### Tugatishda ehtiyot boʻling
`leaveGroupCall` — **oʻzingiz** chiqasiz, efir davom etadi.
`discardGroupCall` — efir **hamma uchun** tugaydi (M32-015).
Tugatilgan efirni qaytarib boʻlmaydi; yozuv esa Saqlangan xabarlarda qoladi.

### Toʻliq ish oqimi
10 qadamli tayyor ketma-ketlik — **M32-020** kartasida (e’lon → pin →
rejalashtirish → sarlavha → `join_muted` → notiq havolasi → qoʻlda boshlash →
RTMP qarori → yozib olish → tugatish).

### Nima hujjatlanmagan (M32 ning qarzlari)
1. Yozib olish haqida ogohlantirish va vaqt chegarasi (M32-006).
2. `join_muted` ning standart holati (M32-013).
3. `unmuted_video_limit` ning soni (M32-016).
4. Video chatdan ishtirokchini **olib tashlash** metodi (M32-011 — hujjatda
   faqat konferensiya uchun bor).
5. `raise_hand_rating`, `muted_by_you`, `volume_by_admin` maydonlarining
   ma’nosi.
6. Efir davomida `revoke` ning ta’siri (M32-019).
7. Boshlanmagan rejalashtirilgan efir bilan nima boʻlishi (M32-003).

Bu yettitasi **taxmin qilinmadi** — hammasi `NOT VERIFIED` (§5.3).
