# M17 — Rasmiy manbalar (References)

> Tier A + E1. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| **E1** | — (ilova) | `Settings › Notifications and Sounds` ning barcha boʻlimlari: global sozlamalar, oldindan koʻrish, chat toifalari va istisnolar soni, reaksiyalar, hodisalar, qoʻngʻiroqlar, badge counter, tizim integratsiyasi, ekrandagi joy va son | **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26.** Faqat-oʻqish; hech bir kalit bosilmadi. Istisnolar roʻyxati ataylab ochilmadi (H7). Skrinshot: **IMG-0002** |
| SRC-037 | https://core.telegram.org/api/ringtones | Maxsus tovushlarni yuklash, ovozli xabarni tovushga aylantirish, sinxronlash, chat yoki toifaga belgilash, platforma maydonlari, toʻrt xil qiymat, uchta limit | Oʻqildi 2026-11-26 (HTTP 200, «Notification sounds») |
| SRC-038 | https://core.telegram.org/api/push-updates | Qurilmani roʻyxatdan oʻtkazish va 24 soatlik tavsiya, push turlari (APNS/FCM/simple push/UnifiedPush), shifrlash (MTProto v2, web push uchun P-256), bildirishnoma tuzilmasi (`loc_key`, `loc_args`, `custom`, `user_id`), xizmat bildirishnomalari roʻyxati | Oʻqildi 2026-11-26 (HTTP 200, «Handling PUSH-notifications») |

**Tekshirilgan, lekin mavjud emas** (soft-404): `api/notifications`, `api/notify`, `api/mute`.

## Tasdiqlangan (E1 — ilovada koʻrilgan)
Global settings: Desktop notifications · Flash the taskbar icon · Allow sound · Volume slayderi ·
namunaviy bildirishnoma va **Name / Text** belgilari · Notifications for chats: Private chats,
Groups, Channels (istisnolar soni bilan) va **Reactions** · Events: Contact joined Telegram,
Pinned messages · Calls: Accept calls on this device · Badge counter ning 3 ta sozlamasi ·
**System integration: Use Windows notifications, Respect system Focus mode** · Location on the
screen (monitor diagrammasi, 4 burchak) · **Notifications count: 1–5**.

## Tasdiqlangan (E2 — hujjatlardan)
Tovush yuklash va saqlash; ovozli xabardan tovush yasash va konvertatsiya; boshqa qurilmada
roʻyxat oʻzgarsa yangilanish; tovushni bitta chat yoki toifaga belgilash; iOS/Android/boshqa
uchun alohida maydonlar; toʻrt qiymat (standart, tovushsiz, yuklangan, lokal); uchta server
chegarasi (`ringtone_duration_max`, `ringtone_saved_count_max`, `ringtone_size_max`) ·
qurilmani roʻyxatdan oʻtkazish va kamida 24 soatda takrorlash tavsiyasi; simple push /
UnifiedPush modeli; MTProto v2 bilan push shifrlash va web push uchun P-256 ECDH;
`loc_key` / `loc_args` / `custom` / `user_id` tuzilmasi; xizmat bildirishnomalari roʻyxati
(shu jumladan **`SESSION_REVOKE`**).

## Tekshirilishi kerak (NOT VERIFIED)
- **Mobil bildirishnomalar** UI si va **rejalashtirish** (Desktopda topilmadi).
- Desktopda **maxsus tovush tanlash** ekranining aniq yoʻli.
- «Use Windows notifications» yoqilganda **joylashuv va son** sozlamalari ishlaydimi.
- Istisnolar roʻyxatining ichki koʻrinishi (H7 sababli ochilmadi).
- Tovush chegaralarining **aniq sonlari** (LIM-043…LIM-045).

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
