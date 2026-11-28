# M32 — LIVE STREAMING & EVENTS · funksiya kartalari

**Sana:** 2026-11-27 · **Dalil:** E2 (rasmiy API hujjati)
**Asosiy manba:** SRC-026 (`api/group-calls`) — **bugun qayta va toʻliq oʻqildi** (VR-053)
**Qayta ishlatilgan:** SRC-087 (`api/config` standartlari), SRC-071 (Stars)
**Limitlar:** LIM-132 … LIM-149 · **Boyitildi:** LIM-023, LIM-024, LIM-025

> **`[TEST-ACCT]` va H1.** Bu modulda **efir yoqilmadi**, stream yozib olinmadi,
> RTMP kaliti **soʻralmadi va koʻrilmadi** (H1 — kalit **sir**), pullik izoh
> yuborilmadi (H13). Hammasi **hujjat** asosida.
>
> ## Doira: M32 va M13 oʻrtasidagi chegara
>
> §15 ning egalik xaritasi qoʻngʻiroq **mexanikasini** M13 ga, **efir va
> tadbirlarni** M32 ga beradi. Takrorlanishning oldini olish uchun chegara
> shu yerda **aniq** yozildi:
>
> | Mavzu | Uy moduli |
> |---|---|
> | Qoʻngʻiroq turlari, P2P va relay, kalitni tasdiqlash | **M13** |
> | Ekran ulashish (presentations) | **M13-008** |
> | Qoʻngʻiroq ichidagi xabar va reaksiyalar | **M13-010, M13-011** |
> | RTMP ning **nima ekani** va asosiy cheklovlari | **M13-013** |
> | Stream mode ning **nima ekani** | **M13-014** |
> | Qurilma sozlamalari (kamera, mikrofon, shovqin) | **M13-016** |
> | Live story (toʻliq) | **M12** · qoʻngʻiroq tomoni **M13-007** |
> | **Rejalashtirish oynasi va eslatma obunasi** | **M32** |
> | **Yozib olish (recording)** | **M32** |
> | **Qoʻl koʻtarish va modaratsiya modeli** | **M32** |
> | **Taklif havolasi va notiq huquqi** | **M32** |
> | **Ishtirokchi/koʻruvchi limitlari va stream chegaralari** | **M32** |
> | **Stream kalitini qayta tiklash (revoke)** | **M32** |
> | **Tadbir ish oqimi** (e’lon + rejalashtirish + eslatma) | **M32** |
> | Statistika | **M46** |

---

### M32-001 · Efir uch xil boʻladi — qaysi biri «tadbir» uchun
Hujjat toʻrt turni ajratadi; tadbir oʻtkazish uchun **birinchi ikkitasi**
ishlatiladi. [E2|SRC-026]

| Tur | Qayerda | Tadbir uchun mos? |
|---|---|---|
| **Video chat** | oddiy guruh, superguruh | ha — muhokama tadbirlari |
| **Livestream** | kanal | ha — bir tomonlama efir |
| **Live story** | foydalanuvchi/kanal storysi | qisman — faqat **bitta** nashriyotchi |
| **Konferensiya** | havola orqali, E2E | yoʻq — tadbir vositalari yoʻq |

**Muhim farq (tadbir rejalashtirishda hal qiluvchi):** qoʻl koʻtarish,
`join_muted` va modaratsiya **faqat** video chat/livestreamda ishlaydi;
live story va RTMP rejimida esa **bitta nashriyotchi** boʻlgani uchun
ularning hech biri yoʻq. [E2|SRC-026]

**Toʻliq tavsif:** M13-004, M13-005 · **Rasmiy manbalar:** SRC-026
**Bogʻliq:** M05, M06, M12, M13

---

### M32-002 · Rejalashtirish oynasi: **10 soniya – 8 kun**
Efirni oldindan belgilangan vaqtga qoʻyish `phone.createGroupCall` ning
`schedule_date` maydoni bilan amalga oshiriladi. Oynasi qat’iy:
«at least **10 seconds** and at most **8 days** into the future». [E2|SRC-026 · LIM-132, LIM-133]

Rejalashtirilgan efir obyektda uch maydon bilan koʻrinadi:
`groupCall.schedule_date`, `groupCall.schedule_start_subscribed` va
guruhdagi `messageActionGroupCallScheduled` xizmat xabari. [E2|SRC-026]

**Amaliy ma’nosi:** tadbirni **8 kundan oldinroq** e’lon qilish kerak boʻlsa,
e’lon **oddiy post** bilan qilinadi, rejalashtirilgan efir esa keyin
qoʻyiladi (M32-020 ish oqimi).

**Limitlar:** LIM-132, LIM-133 · **Rasmiy manbalar:** SRC-026

---

### M32-003 · Rejalashtirilgan efir **oʻzi boshlanmaydi**
Bu — tadbir oʻtkazishdagi eng koʻp yoʻqotishga olib keladigan fakt. Hujjat
toʻgʻridan-toʻgʻri aytadi: «This will not automatically start the call at the
specified date». Efirni **qoʻlda** `phone.startScheduledGroupCall` bilan
boshlash kerak. [E2|SRC-026]

Qoʻshimcha: «A scheduled call can also be started **before or after** its
scheduled date» — ya’ni belgilangan vaqt **majburiy emas**, u koʻrsatkich. [E2|SRC-026]

**Xulosa:** rejalashtirilgan vaqt — **auditoriya uchun** e’lon, **server uchun
taymer emas**. Tadbir egasining oʻzi efirda boʻlishi shart.

**Rasmiy manbalar:** SRC-026

---

### M32-004 · Eslatma: `schedule_start_subscribed` va 777000
Rejalashtirilgan efirga foydalanuvchi **«menga eslat»** deb obuna boʻlishi
mumkin: `phone.toggleGroupCallStartSubscription`. [E2|SRC-026]

**Qat’iy shart:** metod «can only be invoked for **scheduled** video
chats/livestreams, **before they are started**» — ya’ni efir boshlangandan
keyin obuna boʻlish mumkin emas. [E2|SRC-026]

**Eslatma qanday keladi:** «The notification will be received in an
`updateNewMessage` coming from the **service notifications user (ID 777000)**». [E2|SRC-026]

**Nega bu muhim:** eslatma **kanal posti sifatida emas**, Telegramning xizmat
akkauntidan keladi. Ya’ni u obunachining bildirishnoma sozlamalariga emas,
xizmat xabarlariga bogʻlanadi (→M17).

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M17

---

### M32-005 · **Yozib olish** (recording) — M32 ning uy kartasi
Adminlar efirni yozib olishni yoqadi va oʻchiradi:
`phone.toggleGroupCallRecord` — «Admins can use phone.toggleGroupCallRecord to
start or stop recording». [E2|SRC-026]

| Parametr | Vazifasi |
|---|---|
| `start` | yozishni boshlash yoki toʻxtatish |
| `title` | yozuv sarlavhasi |
| `video` | **videoni ham** yozish (boʻlmasa — faqat ovoz) |
| `video_portrait` | video **orientatsiyasi** (vertikal/gorizontal) |

«the `video` and `video_portrait` fields select whether to also record video,
and its orientation». [E2|SRC-026]

**Yozuv qayerga boradi:** «When the recording stops, it will be sent to the
**admin’s Saved Messages**». [E2|SRC-026]

**Holat maydonlari:** `groupCall.record_video_active` va
`groupCall.record_start_date`. [E2|SRC-026]

> **Maxfiylik ogohlantirishi (H7).** Yozuv **boshqa odamlarning** ovozi va
> tasvirini oʻz ichiga oladi va **Saqlangan xabarlarga** tushadi — ya’ni
> bulutda saqlanadi. Yozib olishdan oldin ishtirokchilarni ogohlantirish —
> koʻp mamlakatda **huquqiy talab**; hujjat bu haqda hech narsa demaydi
> (M32-006).

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M03 (Saqlangan xabarlar), M09

---

### M32-006 · Yozib olishning **hujjatlanmagan** tomonlari
Rasmiy sahifa yozib olish haqida **uch muhim savolga javob bermaydi**: [E2|SRC-026]

| Savol | Holat |
|---|---|
| Ishtirokchilar yozib olinayotgani haqida **ogohlantiriladimi**? | **hujjatlanmagan** [NOT VERIFIED·E5] |
| Yozuvning **vaqt chegarasi** bormi? | **hujjatlanmagan** [NOT VERIFIED·E5] |
| «Admin» aniq **qaysi huquq** bilan yozadi? | faqat «Admins» deyilgan; `manage_call` deb **aytilmagan** [NOT VERIFIED·E5] |

**Qoida:** bu uchtasi **taxmin qilinmadi**. Interfeys yozib olish indikatorini
koʻrsatishi **ehtimol**, lekin bu **kuzatuv** (E1) bilan tasdiqlanishi kerak —
mashq sifatida yozildi (`practical_examples.md`).

**Nozik texnik qayd:** sahifadagi metod imzosida `video` va `video_portrait`
**ikkisi ham `flags.2`** ga biriktirilgan; sahifa bu holatni izohlamaydi. Bu
hujjatdagi ehtimoliy nuqson boʻlishi mumkin, shuning uchun bu yerda **faqat
qayd etiladi**, tuzatilmaydi. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026

---

### M32-007 · Efir sarlavhasi
`phone.editGroupCallTitle` sarlavhani oʻzgartiradi. Ikki qoida: [E2|SRC-026]
- «Only video chats/livestreams have **editable titles**» — konferensiyada yoʻq;
- yaratishda sarlavha berilmasa, «if not set defaults to the **group/channel’s name**».

**Tadbir uchun maslahat:** sarlavha — auditoriya efir ichida koʻradigan yagona
matn, shuning uchun uni tadbir nomi bilan toʻldirish kerak (standart holatda
u kanal nomini takrorlaydi va hech qanday ma’lumot bermaydi).

**Rasmiy manbalar:** SRC-026

---

### M32-008 · Taklif havolasi va **notiq huquqi**
`phone.exportGroupCallInvite` efir havolasini beradi. Uning
**`can_self_unmute`** flagi — M32 ning eng muhim amaliy topilmasi: [E2|SRC-026]

> «Only group call admins may set `can_self_unmute`, allowing users that join
> using the generated link to **speak**»

Ya’ni **bitta havola — tinglovchi**, **boshqasi — notiq**. Mehmonni efirga
chaqirish uchun uni admin qilish **shart emas**.

Havola `invite_hash` olib keladi va u `phone.joinGroupCall` ga beriladi;
havolaning oʻzi `groupCall.invite_link` maydonida ham koʻrinadi. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M05 (taklif havolalari)

---

### M32-009 · Havola **yopiq** guruh va kanallarda ishlamaydi
Ommaviy guruh yoki kanalda «any member or subscriber may use
`phone.exportGroupCallInvite`», lekin havola «**cannot be used** for video
chats/livestreams associated with **private** groups or channels». [E2|SRC-026]

**Tadbir rejalashtirishdagi ma’nosi:** yopiq kanalda efir havolasi bilan
mehmon chaqirish **ishlamaydi** — mehmon avval kanalga qoʻshilishi kerak.
Shuning uchun notiqli tadbirlar **ommaviy** kanalda osonroq oʻtadi.

Toʻgʻridan-toʻgʻri taklif alohida yoʻl: `phone.inviteToGroupCall`, u
`messageActionInviteToGroupCall` xizmat xabarini yaratadi. [E2|SRC-026]

**Rasmiy manbalar:** SRC-026

---

### M32-010 · **Qoʻl koʻtarish** (Q&A) — qayerda ishlaydi, qayerda yoʻq
Qoʻl koʻtarish `phone.editGroupCallParticipant` ning `raise_hand` flagi bilan:
«raises or lowers the current user’s hand, or **lowers another participant’s
hand** when the current user has moderation rights». [E2|SRC-026]

**Qat’iy cheklovlar:** [E2|SRC-026]
- «This field is only supported in **video chats/livestreams**, not conference calls»;
- «not available in **live stories** (both RTMP and non-RTMP) and **RTMP**
  video chats/livestreams, as in those group call types only a **single
  publisher** can transmit audio and video».

**Xulosa (tadbir uchun eng muhim qaror):** **Q&A kerak boʻlsa, RTMP
ishlatilmaydi.** RTMP sifatni oshiradi, lekin savol-javobni **butunlay
oʻchiradi**.

**Reyting:** `groupCallParticipant.raise_hand_rating` maydoni bor, lekin uning
ma’nosi **hujjatlanmagan**. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-026

---

### M32-011 · Mute modeli: **uch holat**, ikki flag
Hujjat holatni soʻzma-soʻz uch bandga ajratadi: [E2|SRC-026]

| Holat | Flaglar | Ma’nosi |
|---|---|---|
| **Majburan** jim | `muted` **bor**, `can_self_unmute` **yoʻq** | «was forcibly muted and **cannot** unmute themselves» |
| Jim, lekin ochishi mumkin | `muted` **va** `can_self_unmute` bor | «muted but **may** unmute themselves» |
| Ochiq | `muted` **yoʻq** | gapirmoqda |

**Nozik mexanika:** majburan jim qilingan odamni `muted = boolFalse` bilan
**darhol ochib boʻlmaydi** — «it sets `can_self_unmute`», ya’ni unga faqat
**oʻzini ochish huquqi** qaytariladi. [E2|SRC-026]

**Modaratsiya huquqisiz:** «you can only mute/unmute **yourself**, the latter
only if `can_self_unmute` is set»; interfeysda boshqa odamni jim qilish
«should only affect **local** state». [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M13-009

---

### M32-012 · Kim kimni jim qila oladi — admin nuansi
«In video chats/livestreams, admins with the **`manage_call`** admin right may
forcibly mute **non-admin** participants.» [E2|SRC-026]

**Adminlar oʻrtasida:** «Admins may also mute other admins, but **cannot
forcibly** mute or unmute them: muted admins **retain** `can_self_unmute`.» [E2|SRC-026]

Ya’ni adminni «jim qilish» mumkin, lekin uni **jim ushlab turish** mumkin
emas — u har doim oʻzini ochib oladi.

**Konferensiyada:** «the only possible admin is the **creator**». [E2|SRC-026]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M05 (admin huquqlari)

---

### M32-013 · `join_muted` — yangi kelganlar jim kiradimi
`phone.toggleGroupCallSettings` ning `join_muted` flagi: «changes whether new
participants join muted, **can only be changed in non-RTMP** video
chats/livestreams». [E2|SRC-026]

Tegishli maydonlar: `groupCall.join_muted` va
`groupCall.can_change_join_muted`; qoʻshilish vaqtidagi flag esa
`phone.joinGroupCall.muted`. [E2|SRC-026]

**Standart qiymat hujjatlanmagan** — sahifa `join_muted` ning boshlangʻich
holatini aytmaydi. [NOT VERIFIED·E5]

**Tadbir uchun:** katta auditoriyali efirda `join_muted` **yoqilgan** boʻlishi
kerak, aks holda har yangi kelgan odam ochiq mikrofon bilan kiradi.

**Rasmiy manbalar:** SRC-026

---

### M32-014 · Ovoz balandligi: **1–20000**
`phone.editGroupCallParticipant.volume`: «The value must be between **1 and
20000**, where **10000** represents 100% volume and **20000** represents 200%
volume.» [E2|SRC-026 · LIM-145]

**Kimga ta’sir qiladi:** modaratsiya huquqi boʻlsa — **hammaga**; boʻlmasa
«it only affects **local** playback». [E2|SRC-026]

Admin qoʻygan qiymat `groupCallParticipant.volume_by_admin` maydonida
belgilanadi (ma’nosi hujjatlanmagan). [E2|SRC-026]

**Limitlar:** LIM-145 · **Rasmiy manbalar:** SRC-026

---

### M32-015 · Efirdan **chiqish** va efirni **tugatish** — ikki boshqa amal
| Amal | Metod | Natijasi |
|---|---|---|
| Chiqish | `phone.leaveGroupCall` | «leave **without ending** the call for other participants» (asosiy oqimning `source` ID si beriladi) |
| Tugatish | `phone.discardGroupCall` | hamma uchun tugatadi |

[E2|SRC-026]

**Kim tugatadi:** «requires the appropriate **admin/creator** permission for
video chats/livestreams and live stories, and can only be done by the
**creator** for conferences». [E2|SRC-026]

**Tasodifiy tugatish xavfi:** «starting a new one will **terminate the
previous one**» — ya’ni yangi efir ochish eskisini **oʻchiradi** (M32-016). [E2|SRC-026]

Tugagan efir `groupCallDiscarded` obyekti bilan keladi (`duration` bilan) va
mijoz «apply it immediately and **discard** the cached participant list». [E2|SRC-026]

**Rasmiy manbalar:** SRC-026

---

### M32-016 · Limitlar: bitta efir, 1000 video, **cheksiz koʻruvchi**
| Nima | Qiymat | Dalil |
|---|---|---|
| Bitta obyektda bir vaqtda efir | **1 ta** — «can have only **one** associated video chat/livestream» | [E2 · SRC-026 · LIM-137] |
| Bitta peerda live story | **1 ta** — «can only have one associated active live story»; ziddiyatda `STORY_LIVE_ALREADY_%d` xatosi | [E2 · SRC-026 · LIM-138] |
| Guruh qoʻngʻirogʻidagi ishtirokchi | `groupcall_video_participants_max` standarti **1000** | [E2 · SRC-087 · LIM-134] |
| **Livestream koʻruvchisi** | «livestreams allow **∞** participants» | [E2 · SRC-087 · LIM-135] |
| Konferensiya | `conference_call_size_limit` standarti **200** | [E2 · SRC-087 · LIM-136] |
| Ochiq video oqimi | `groupCall.unmuted_video_limit` maydoni bor, **soni yoʻq** | [NOT VERIFIED·E5] |

**Eng muhim xulosa:** **kanal livestreami uchun koʻruvchi chegarasi yoʻq** —
1000 limiti **video ishtirokchilarga** tegishli, tinglovchilarga emas. Katta
tadbir uchun kanal livestreami tanlanadi, guruh video chati emas.

**Limitlar:** LIM-134 … LIM-138 · **Rasmiy manbalar:** SRC-026, SRC-087

---

### M32-017 · Stream rejimiga **avtomatik** oʻtish chegaralari
Auditoriya kattalashganda server tinglovchilarni WebRTC dan **stream
rejimiga** oʻtkazadi. Chegaralar: [E2|SRC-026 · LIM-139, LIM-140, LIM-141]

| Kontekst | Chegara |
|---|---|
| **Kanal** livestreami | **~30** ishtirokchi |
| Superguruh / oddiy guruh video chati | **1000** ishtirokchi |
| Test ma’lumot markazi | **100** ishtirokchi |

**Muhim ogohlantirish, hujjatning oʻzidan:** «these thresholds are
**server-controlled and may change**». Qaror **har tinglovchi uchun alohida**
server tomonidan qabul qilinadi. [E2|SRC-026]

**Tadbir uchun ma’nosi:** kanal efirida **30 kishidan keyin** koʻpchilik
tomoshabin allaqachon **kechikishli** (buferli) rejimda koʻradi — ya’ni
real vaqtda savol-javob qilish **sezilarli kechikish** bilan ishlaydi.

**Limitlar:** LIM-139 … LIM-141 · **Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M13-014

---

### M32-018 · Stream iste’moli: **1000 ms segment, 2000 ms bufer**
Stream rejimida mijoz WebRTC emas, **media boʻlaklarini** yuklab oladi. [E2|SRC-026]

| Parametr | Qiymat |
|---|---|
| Segment davomiyligi | `segment_duration_ms := 1000 >> scale`; avtomatik rejimda «a fixed **1000 milliseconds**» [E2 · SRC-026 · LIM-142] |
| Standart ijro buferi | «the default playback buffer is **2000 milliseconds**» [E2 · SRC-026 · LIM-143] |
| Boʻlak soʻrovi | `upload.getFile` + `inputGroupCallStream`, «limit = **1024*1024**» [E2 · SRC-026 · LIM-144] |
| Video sifati | `video_quality`: «**0** = lowest, **1** = medium, **2** = best» [E2 · SRC-026] |
| Qaysi DC ga | «the DC specified by `groupCall.stream_dc_id`» [E2 · SRC-026] |

**Vaqt hisobi:** `time_ms := (last_timestamp_ms / segment_duration_ms *
segment_duration_ms) - 2000`, soʻng har boʻlak uchun `segment_duration_ms`
qoʻshiladi. [E2|SRC-026]

**Kanal roʻyxati:** `phone.getGroupCallStreamChannels`; roʻyxat boʻsh boʻlsa
«retry … after **one second**». `scale` esa «**deprecated** and ignored by
clients». [E2|SRC-026 · LIM-148]

**Faqat ovoz:** `video_channel` va `video_quality` berilmasa, audio yuklanadi. [E2|SRC-026]

**Limitlar:** LIM-142 … LIM-144, LIM-148 · **Rasmiy manbalar:** SRC-026

---

### M32-019 · RTMP kaliti: **sir**, va uni **qayta tiklash**
`phone.getGroupCallStreamRtmpUrl` **URL va kalit** qaytaradi. Hujjat kalit
haqida ochiq yozadi: [E2|SRC-026]

> «The stream key grants permission to publish media and must be kept **secret**.»

| Xususiyat | Qoida |
|---|---|
| Takroriy soʻrov | «The **same** credentials are returned on later calls» |
| **Qayta tiklash** | «To **invalidate** the previous stream key and generate a new one, set `revoke` to `boolTrue`» |
| Live story uchun | «Set `live_story` when preparing an RTMP live story; leave it unset» for video chats/livestreams |
| Rejalashtirish | RTMP efiri ham `schedule_date` bilan «normal scheduled group call flow» boʻyicha ishlaydi |

> **H1 — bu loyihada bajarilmadi.** Men kalitni **soʻramadim, koʻrmadim,
> yozmadim va skrinshotga olmadim**. Hujjatlarda faqat `<STREAM_KEY>` va
> `<RTMP_URL>` oʻrinbosarlari ishlatiladi.
>
> **Amaliy maslahat:** kalit tasodifan ekran ulashishda yoki skrinshotda
> koʻrinib qolsa — **darhol `revoke` bilan qayta tiklash** kerak. Bu kalitni
> «parolni almashtirish» kabi tiklashning yagona hujjatlangan yoʻli.

**Hujjatlanmagan:** kalitni efir **davom etayotganda** qayta tiklash efirni
uzadimi — sahifa aytmaydi. [NOT VERIFIED·E5]

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M13-013, M45

---

### M32-020 · **Tadbir ish oqimi** — e’lon + rejalashtirish + eslatma
§15 ning «event workflows» seedi. Quyidagi ketma-ketlik **faqat yuqoridagi
kartalardan** quriladi; yangi fakt qoʻshilmaydi.

| № | Qadam | Nega shunday | Karta |
|---|---|---|---|
| 1 | Tadbirni **oddiy post** bilan e’lon qilish | rejalashtirish oynasi **8 kun** bilan cheklangan | M32-002 |
| 2 | Postni **pin** qilish | e’lon oqimda koʻrinib turadi | M03 |
| 3 | Efirni **rejalashtirish** (≥10 soniya oldin) | obunachilar «eslat» tugmasini oladi | M32-002 |
| 4 | Sarlavhani **tadbir nomi** bilan toʻldirish | aks holda kanal nomi takrorlanadi | M32-007 |
| 5 | `join_muted` ni **yoqish** | yangi kelganlar ochiq mikrofon bilan kirmaydi | M32-013 |
| 6 | Notiqlar uchun **`can_self_unmute` havolasi** yasash | mehmonni admin qilish shart emas | M32-008 |
| 7 | Efirni **qoʻlda boshlash** | server oʻzi boshlamaydi | M32-003 |
| 8 | Q&A kerak boʻlsa — **RTMP ishlatmaslik** | RTMP qoʻl koʻtarishni oʻchiradi | M32-010 |
| 9 | Yozib olishni **ogohlantirgandan keyin** yoqish | yozuv Saqlangan xabarlarga tushadi, ogohlantirish hujjatlanmagan | M32-005, M32-006 |
| 10 | Tugatishda **chiqish** va **tugatish** ni ajratish | `leaveGroupCall` ≠ `discardGroupCall` | M32-015 |

**Nimani tejaydi:** 3 va 7-qadam birga eng koʻp uchraydigan xatoni yopadi —
«rejalashtirdim, lekin efir boshlanmadi».
**Xavf:** 9-qadam — huquqiy va maxfiylik xavfi (H7).
**Qaytarish:** efir tugatilgandan keyin qaytarib boʻlmaydi; yozuv esa
Saqlangan xabarlarda qoladi va **qoʻlda** oʻchiriladi.

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M23 (ish oqimlari), M03, M17

---

### M32-021 · Ulanish uzilganda: **4 soniyalik** tekshiruv
`phone.checkGroupCall` — «invoke … every **4 seconds**, only while the WebRTC
engine attempts to re-establish the connection(s)». [E2|SRC-026 · LIM-146]

**Stream rejimidagi xatolar:** [E2|SRC-026]
- `TIME_TOO_BIG` yoki flood-wait → «wait **100 milliseconds** (regardless of
  the value of `FLOOD_WAIT_%d`) and retry» [LIM-147];
- `GROUPCALL_JOIN_MISSING` / `GROUPCALL_FORBIDDEN` → `phone.joinGroupCall`
  bilan **qayta qoʻshilish**;
- `upload.fileCdnRedirect` yoki boshqa xato → qayta sinxronlash.

**Limitlar:** LIM-146, LIM-147 · **Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M13-015, M24

---

### M32-022 · Efir ichidagi pullik izohlar →M13/M27
Efir ichida xabar va **pullik izoh** mavjud; uy kartalari **M13-010** va
**M13-012**, pul tomoni **M27**. Bu yerda faqat **tadbir** uchun muhim uchta
qoida: [E2|SRC-026]

- minimal miqdor `groupCall.send_paid_messages_stars` da; «a value of **0**
  (or no value) means comments are **free**», va **egasi 0 yuboradi**;
- balans yetmasa **`400 BALANCE_TOO_LOW`** — mijoz «retry only after asking
  for **confirmation** again»;
- izohlarni butunlay **oʻchirish** mumkin: `can_change_messages_enabled`
  boʻlsa, `phone.toggleGroupCallSettings` ning `messages_enabled` flagi bilan.

**Standart qiymatlar bugun topildi** (M13 da `config:` kaliti sifatida
qolgan edi): xabar uzunligi **128**, overlay umri **10 s**, maksimal pullik
izoh **35 000** Stars. [E2|SRC-087 · LIM-023, LIM-024, LIM-025]

**Rasmiy manbalar:** SRC-026, SRC-087 · **Bogʻliq:** M13, M27

---

### M32-023 · Live story va statistika — stublar
| Mavzu | Uy moduli | Bu yerda |
|---|---|---|
| Live story (toʻliq) | **M12** | efirda qoʻl koʻtarish va modaratsiya **yoʻq** (M32-010); bitta nashriyotchi; tinglovchilar `muted` va `video_stopped` bilan qoʻshiladi [E2\|SRC-026] |
| Live story tugaganda | **M12** | media «replaced by a `messageMediaDocument`» — ya’ni **video yozuv** qoladi [E2\|SRC-026] |
| Efir statistikasi | **M46** | kirish nuqtalari: `groupCall.participants_count`, `phone.getGroupCallStars` |

**Rasmiy manbalar:** SRC-026 · **Bogʻliq:** M12, M13-007, M46
