# M18 — Rasmiy manbalar (References)

> Tier A + E1. `ASSETS/sources.csv` da qayd. Imlo: prompt section 10 (oʻ/gʻ).

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| **E1** | — (ilova) | `Settings › Advanced › Connection type` → **Proxy settings** oynasi: IPv6, proksisiz / tizim proksisi / oʻz proksingiz, `Add proxy`, izoh matni va boʻsh roʻyxat. Shuningdek `Automatic media download` ning uchta kaliti | **Telegram Desktop 7.4.6 x64 (Windows), 2026-11-26.** Faqat-oʻqish; oyna **Close** bilan yopildi; `Add proxy` formasi **ochilmadi**. Skrinshot: **IMG-0003** |
| SRC-039 | https://core.telegram.org/mtproto/mtproto-transports | Toʻrt transport (abridged, intermediate, padded intermediate, full), sarlavha boʻyicha ajratish, quick ACK, obfuskatsiya eslatmasi | Oʻqildi 2026-11-26 (HTTP 200, «MTProto transports») |
| SRC-040 | https://core.telegram.org/api/datacenter | DC roʻyxati va uning oʻzgaruvchanligi, migratsiya xatolari, fayl–DC bogʻliqligi, kalitlarning DC lar orasida koʻchirilmasligi | Oʻqildi 2026-11-26 (HTTP 200, «Working with Different Data Centers») |
| SRC-041 | https://core.telegram.org/api/links | MTProxy va SOCKS5 proksi havolalari hamda ularning parametrlari (`server`, `port`, `secret` / `user`, `pass`) | Oʻqildi 2026-11-26 (HTTP 200, «Deep links») |
| SRC-042 | https://core.telegram.org/techfaq | CDN va senzura savoli: CDN faqat shifrlangan ma’lumot oladi, almashtira olmaydi | Oʻqildi 2026-11-26 (HTTP 200, «FAQ for the Technically Inclined») |

**Tekshirilgan, lekin mavjud emas** (soft-404): `core.telegram.org/mtproxy`, `api/obfuscation`.

## Tasdiqlangan (E1)
Proxy settings oynasining toʻrt tanlovi va `Add proxy` tugmasi · oynadagi rasmiy izoh
(«proksi mintaqada ulanish boʻlmaganda yordam berishi mumkin») · saqlangan proksilar roʻyxati
joyi · `Automatic media download` ning shaxsiy chat / guruh / kanal kalitlari ·
`Connection type` qatorida joriy holatning koʻrsatilishi.

## Tasdiqlangan (E2)
MTProxy va SOCKS5 havolalarining parametrlari · toʻrt transport va ularning konvertlari ·
serverni transportlarni sarlavha boʻyicha ajratishi · quick ACK · padded intermediate ning
obfuskatsiya bilan ishlatilishi · DC roʻyxati konfiguratsiyadan olinishi va IP/portlarning
oʻzgaruvchanligi · birinchi ulanishning tasodifiy manzilga borishi · `PHONE_MIGRATE_X` va
`NETWORK_MIGRATE_X` · yoʻnaltirishlarning 95% i kirish bosqichida · `FILE_MIGRATE_X` va
`dc_id` · **kalitlar DC lar orasida koʻchirilmasligi** · CDN faqat shifrlangan ma’lumot olishi.

## Tekshirilishi kerak (NOT VERIFIED)
- **Data Usage (trafik statistikasi)** — Desktopda topilmadi; mobil ilovada bormi?
- `Proxy settings` oynasidagi **⋮ menyusi** ichidagi buyruqlar — ataylab ochilmadi.
- `Add proxy` formasining maydonlari — forma ochilmadi (section 4.2).
- Boshqa platformalardagi ulanish sozlamalari yoʻllari.
- MTProxy serverini **oʻzi joylashtirish** (self-hosting) hujjati — `core.telegram.org/mtproxy`
  mavjud emas; rasmiy repozitoriya **M48** da izlanadi.

Hammasi `REPORTS/missing_features.md` da qayd etilgan.
