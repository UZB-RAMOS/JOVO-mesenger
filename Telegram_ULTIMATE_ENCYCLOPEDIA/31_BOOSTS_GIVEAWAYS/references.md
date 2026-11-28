# M31 — Rasmiy manbalar (References)

> Hammasi Tier A (Telegramning oʻz API hujjatlari). Registrda:
> `ASSETS/sources.csv`. **H13 qaydi:** boost berilmadi, giveaway ochilmadi,
> gift code ishlatilmadi, Premium sotib olinmadi.

## Yangi manbalar

| ID | URL | Nima uchun | Holat |
|---|---|---|---|
| SRC-093 | https://core.telegram.org/api/boost | Boost mexanikasi: **slotlar** va ularning kelib chiqishi, `applyBoost` va ikki xato, **sovitish muddati** va `FLOOD_WAIT_X`, `premium.boostsStatus` maydonlari, darajaga bogʻlangan **imkoniyatlar roʻyxati** va ularning config kalitlari, storylar uchun **har boost +1**, `boosts_unrestrict` **1–8**, reklamani oʻchirish, `messageActionBoostApply` va **15 soniyalik guruhlash**, admin metodlari | Oʻqildi 2026-11-27 (HTTP 200, «Channel and supergroup boosts») |
| SRC-094 | https://core.telegram.org/api/giveaways | Giveaway: **kim ocha oladi**, `giveaway_gifts_purchase_available` sharti, Premium oqimi (uch qadam), **qatnashish filtrlari**, muddat, **tasodifiy** tanlov va xabarlar zanjiri, gʻolibdan keladigan **boostlar** va ularning qotib qolishi, **gift code** tekshirish/ishlatish/qayta sovgʻa, **Stars giveaway** va `per_user_stars` / `yearly_boosts`, **olinmagan** sovrinlar, oldindan toʻlangan giveaway | Oʻqildi 2026-11-27 (HTTP 200, «Giveaways and gifts») |
| SRC-095 | https://core.telegram.org/api/premium | `channel_boost` Premium imkoniyati sifatida: «Premium users can boost chats and channels»; Premium aniqlash va sovgʻa qilish oqimi (M10 bilan ulanadi) | Oʻqildi 2026-11-27 (HTTP 200, «Telegram Premium») |

## Qayta ishlatilgan manbalar

| ID | M31 da nima uchun |
|---|---|
| SRC-087 (`api/config`) | **Barcha standart qiymatlar:** `boosts_channel_level_max`=100 · `boosts_per_sent_gift`=3 · `giveaway_countries_max`=10 · `giveaway_period_max`=2678400 · `giveaway_add_peers_max`=10 · `giveaway_boosts_per_premium`=4 · `giveaway_gifts_purchase_available`=false · 12 ta `*_level_min` chegarasi · `stories_posting`=`enabled` |
| SRC-071 (`api/stars`) | Stars giveaway toʻlov konteksti (toʻliq oqim M27 da) |
| SRC-041 (`api/links`) | Gift code havolasining turi (`premium-giftcode-links` boʻlimi) |

## Tasdiqlangan (E2)
Premium sharti va `PREMIUM_ACCOUNT_REQUIRED` · slot tushunchasi va
`boosts_per_sent_gift` mexanikasi (yuboruvchiga **3**, qabul qiluvchiga **1**) ·
`applyBoost` va `BOOST_NOT_MODIFIED` · `cooldown_until_date` va
**420 `FLOOD_WAIT_X`** · `premium.boostsStatus` ning 10 maydoni ·
`boosts_channel_level_max` standarti **100** · 12 ta imkoniyat kaliti va
ularning standart darajalari (**3, 4, 4, 5, 6, 7, 8, 8, 9, 9, 10, 10**) ·
aksent rangi uchun **ikki shartlilik** (`channel_min_level`) · har boost uchun
**kuniga +1 story** · `boosts_unrestrict` **1–8 / 0** · reklamani oʻchirish
**50-daraja** (standart) va faqat **egaga** koʻrinishi ·
`messageActionBoostApply` va **15 soniya** guruhlash · admin metodlari ·
«any set of rights» qoidasi · `giveaway_gifts_purchase_available` standarti
**false** · Premium giveawayning uch qadami va ikki `purpose` qiymati ·
`only_new_subscribers` · **10** davlat va **10** qoʻshimcha peer ·
**31 kun** muddat · tasodifiy tanlov va toʻrt xabar turi ·
gʻolibdan **4** boost va ularning **qayta tayinlanmasligi** ·
`checkGiftCode` / `applyGiftCode` va qayta sovgʻa qilish imkoni ·
Stars giveaway obyektlari va **«for one year»** boostlar ·
Stars ning **shartli qaytarilishi** · `prepaidGiveaway` va
`launchPrepaidGiveaway` · `getGiveawayInfo` ning ikki natijasi.

## NOT VERIFIED (ataylab, manba bermaydi)
Bu modulda **oltita** fakt hujjatlanmagan va ular **taxmin qilinmadi**:

| № | Nima | Karta |
|---|---|---|
| 1 | Har **daraja** uchun kerakli **boost soni** | M31-006 |
| 2 | Boostning **amal muddati** (`expires` maydoni bor, son yoʻq) | M31-011 |
| 3 | Slot **sovitish muddatining** uzunligi | M31-004 |
| 4 | **Boost havolasining formati** (`boost_url` bor, tuzilishi yoʻq) | M31-005 |
| 5 | Bitta Premium **sotib olishdagi** slot soni | M31-002 |
| 6 | Olinmagan **Premium** sovrinlarning taqdiri | M31-021 |

Shuningdek: suiiste’molga qarshi **alohida mexanizm** hujjatda tasvirlanmagan
(M31-023), va **barcha** `*_level_min` sonlari — **standart**, jonli emas
(VR-046).

## E1 yoʻq — sabablari
| Sabab | Qoida |
|---|---|
| Boost berish Premium talab qiladi va slotni **band qiladi** | H13 / T2 |
| Giveaway ochish **pul** sarflaydi | H13 |
| Boost berganlar roʻyxati **boshqa odamlarning** ismlarini koʻrsatadi | H7 |
| Gift code **sir** | H1 |

Darajalar jadvalini **oʻz** kanalida kuzatish 3-mashq sifatida foydalanuvchiga
qoldirildi (`practical_examples.md`) — bu loyihaga **E1** keltirishi mumkin.

## Havoladan topilgan, lekin **oʻqilmagan**
`api/boost` va `api/giveaways` quyidagilarga havola qiladi; bu modulda
**oʻqilmadi**, shuning uchun ulardan da’vo **olinmadi**:
`api/colors` · `api/wallpapers` · `api/emoji-status` · `api/transcribe` ·
`api/translation` · `api/rights` · `api/recent-actions` · `fragment.com`.
Ularning uy modullari: M16, M14, M22/M33, M05, M28.
