# M30 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz hujjatlari va platformasi). Registrda:
> `ASSETS/sources.csv`. **H13 qaydi:** reklama sotib olinmadi, platformaga
> kirilmadi.

## Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-088 | https://core.telegram.org/api/sponsored-messages | Koʻrsatish qoidalari va **5 daqiqalik kesh**, xabar tuzilishi, **tasdiq soʻroqi** va Telegram domenlari istisnosi, **video reklamalar** vaqt mantigʻi, **qidiruvdagi** homiylik natijalari, koʻrish va bosish hisobi, shikoyat oqimi va `PREMIUM_ACCOUNT_REQUIRED`, **50%** daromad ulashish, **sinov kanali**, uchinchi tomon ilovalari majburiyati | Oʻqildi 2026-11-26 (HTTP 200, «Sponsored messages») |
| SRC-089 | https://ads.telegram.org/ | Ad platformasi sahifasi: **160 belgi**, **kanal boʻyicha** maqsadlash, shaxsiy chat va kontaktlarning ishlatilmasligi, **50%** ulush, **Gram** bilan toʻlov, miqyos (1 mlrd foydalanuvchi, 1 trln koʻrish) | Oʻqildi 2026-11-26 (HTTP 200, «Telegram Ads»). **`promote.telegram.org` shu manzilga yoʻnaltiradi** |
| SRC-090 | https://ads.telegram.org/guidelines | **Ad Policies and Guidelines**: format va tahririyat talablari, havola formati va taqiqlari, **manzil** talablari, **12 toifa** taqiqlangan kontent, reklamachining javobgarligi | Oʻqildi 2026-11-26 (HTTP 200). **URL havoladan olindi** (`tos/content-creator-rewards`), taxmin qilinmadi — VR-044 qoidasi |

## Qayta ishlatilgan manbalar

| ID | M30 da nima uchun |
|---|---|
| SRC-081 (`tos/content-creator-rewards`) | **2.1** — daromad ulashishning uch sharti · **4.3** — **1 Star = 0.02 USD** reklama krediti · **4.7** — Starsning **3 yillik** amal muddati |
| SRC-071 (`api/stars`) | Stars bilan reklama toʻlovi va **30% chegirma** (M27-014) |
| SRC-087 (`api/config`) | `channel_restrict_sponsored_level_min` standart qiymati = **50** |

## Manfiy natija

| ID | URL | Turi |
|---|---|---|
| SRC-091 | https://core.telegram.org/api/ads | **soft-404** (sarlavha «Page not found») |
| SRC-092 | https://telegram.org/tos/ads | **yoʻnaltirish tuzogʻi** — yakuniy URL `telegram.org/tos/<til>` |

**Uch bosqichli tekshiruv ishladi** (VR-044): HTTP holati → sarlavha → **yakuniy
URL**. Shu usul bilan `promote.telegram.org` ning yoʻnaltirishi **tuzoq emasligi**
ham aniqlandi — u **maqsadli** hujjatga (`ads.telegram.org`) olib boradi.

## Havoladan topilgan, lekin **oʻqilmagan**
- **`ads.telegram.org/tos`** — Ad platformasi Xizmat shartlari. ToS 4.3 unga havola
  qiladi, lekin bu modulda **oʻqilmadi**, shuning uchun unga **havola berilmaydi**
  va undan hech qanday da’vo olinmadi.

## Tasdiqlangan (E2)
Homiylik xabarining ikki asosiy joyi va keshi · tuzilishi va «Recommended»
belgisi · «Sponsor info» bandining majburiyligi · tasdiq soʻroqi va domen
istisnolari · video reklamalarning `start_delay` / `min_` / `max_display_duration` /
`between_delay` mantigʻi va taymerlarning pauza bilan toʻxtashi · reklamaning
**pleyerga** bogʻlanishi · qidiruvdagi homiylik peerlari va ularning joylashuvi ·
koʻrishning «butun matn» sharti · shikoyat oqimi, `AD_EXPIRED` va
`PREMIUM_ACCOUNT_REQUIRED` · **160 belgi** va bitta havola qoidasi · URL
qisqartirgich va IP taqiqi · tahririyat taqiqlari · manzil talablari · **12 toifa**
taqiqlangan kontent · **50%** ulash va uning **uch sharti** · kanal boʻyicha
maqsadlash va maxfiylik kafolati · **1 Star = 0.02 USD** krediti · Starsning
**3 yillik** muddati · boost **50-darajasi** (standart) · uchinchi tomon
ilovalarining **2022-01-01** majburiyati.

## NOT VERIFIED (ataylab)
- **Reklama narxi, minimal byudjet va CPM:** bu modulda oʻqilgan sahifalarda
  **yoʻq**; ular Ad platformasiga **kirishni** talab qiladi (H13 — kirilmadi).
- **Video reklamalarning `start_delay` / `between_delay` qiymatlari:** hujjat
  **misol** beradi (5 va 10), lekin bu **haqiqiy** qiymat emas — u serverdan keladi.
- **`channel_restrict_sponsored_level_min` ning jonli qiymati:** 50 — faqat
  **standart** (VR-046).
- **Ad platformasi ToS si** — oʻqilmadi (yuqorida).
- **E1 yoʻq:** sinov kanalini kuzatish **mashq** sifatida foydalanuvchiga
  qoldirildi; loyihada boshqa odamlarning kanallari ochilmaydi (H7) va reklama
  sotib olinmaydi (H13).
