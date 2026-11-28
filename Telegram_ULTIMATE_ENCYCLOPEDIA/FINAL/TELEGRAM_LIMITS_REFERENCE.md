# Telegram limitlari — malumotnoma

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: ASSETS/limits.csv
> Yigilgan: 2026-11-28 20:14 · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.
Har bir son registrdan keladi: manba (src_id), olingan sana va dalil darajasi bilan. 30 kundan oshgan sonlar Stage 3 da qayta tekshiriladi (section 5.6).

**standart (SRC-087)** ustuni - api/config sahifasidagi STANDART (default) qiymat. U jonli server qiymati EMAS va narx kafolati emas (VR-046, VR-048).

| lim_id | subject | value | standart (SRC-087) | unit | applies_to | plan | platform | src_id | accessed_on | evidence | module |
|---|---|---|---|---|---|---|---|---|---|---|---|
| LIM-001 | Group members max | 200000 |  | members | group | all | all | SRC-004 | 2026-11-24 | E2 | M05 |
| LIM-002 | Channel subscribers | unlimited |  | subscribers | channel | all | all | SRC-007 | 2026-11-24 | E2 | M06 |
| LIM-003 | Channel owner manual invites | 200 |  | subscribers | channel | all | all | SRC-007 | 2026-11-24 | E2 | M06 |
| LIM-004 | Bot command length | 32 |  | characters | bot command | all | all | SRC-009 | 2026-11-25 | E2 | M07 |
| LIM-005 | Mini App CloudStorage items | 1024 |  | items | per user per bot | all | all | SRC-010 | 2026-11-25 | E2 | M08 |
| LIM-006 | Mini App CloudStorage key length | 128 |  | characters | cloud storage key | all | all | SRC-010 | 2026-11-25 | E2 | M08 |
| LIM-007 | Mini App CloudStorage value length | 4096 |  | characters | cloud storage value | all | all | SRC-010 | 2026-11-25 | E2 | M08 |
| LIM-008 | File upload size | 2 |  | GB | single file | free | all | SRC-004 | 2026-11-25 | E2 | M09 |
| LIM-009 | File upload size | 4 |  | GB | single file | premium | all | SRC-004 | 2026-11-25 | E2 | M09 |
| LIM-010 | GIFs retained after a Premium lapse | 200 |  | gifs | saved gifs once Premium ends | premium-lapse | all | SRC-011 | 2026-11-27 | E2 | M09 |
| LIM-011 | Device local footprint | 100 |  | MB | app on device | all | all | SRC-004 | 2026-11-25 | E2 | M09 |
| LIM-012 | Pinned chats retained after a Premium lapse | 5 |  | chats | pinned chats once Premium ends | premium-lapse | all | SRC-011 | 2026-11-27 | E2 | M10 |
| LIM-013 | Bio characters retained after a Premium lapse | 70 |  | characters | profile bio once Premium ends | premium-lapse | all | SRC-011 | 2026-11-27 | E2 | M10 |
| LIM-014 | Public usernames threshold after a Premium lapse | 10 |  | usernames | creating new public usernames once Premium ends | premium-lapse | all | SRC-011 | 2026-11-27 | E2 | M10 |
| LIM-015 | Business opening-hours intervals | 28 |  | intervals | business work hours | business | all | SRC-019 | 2026-11-25 | E2 | M11 |
| LIM-016 | Business address length | 96 |  | UTF-8 characters | business location address | business | all | SRC-019 | 2026-11-25 | E2 | M11 |
| LIM-017 | Quick reply shortcuts per account | appConfig:quick_replies_limit | 100 | shortcuts | quick replies | business | all | SRC-019 | 2026-11-25 | E2 | M11 |
| LIM-018 | Messages per quick reply shortcut | appConfig:quick_reply_messages_limit | 20 | messages | quick reply | business | all | SRC-019 | 2026-11-25 | E2 | M11 |
| LIM-019 | Active story slots | config:story_expiring_limit | story_expiring_limit_default=1 va _premium=100 | stories | active stories per peer | all | all | SRC-023 | 2026-11-25 | E2 | M12 |
| LIM-020 | Stories pinned to top of profile | config:stories_pinned_to_top_count_max | 3 | stories | profile top | all | all | SRC-023 | 2026-11-25 | E2 | M12 |
| LIM-021 | Story viewers list retention (non-Premium) | config:story_viewers_expire_period | 86400 | seconds | after story expiry | free | all | SRC-023 | 2026-11-25 | E2 | M12 |
| LIM-022 | Suggested reaction media areas per story | config:stories_suggested_reactions_limit | stories_suggested_reactions_limit_default=1 va _premium=5 | areas | one story | all | all | SRC-023 | 2026-11-25 | E2 | M12 |
| LIM-023 | In-call message length | config:group_call_message_length_limit | 128 | UTF-8 characters | group call message | all | all | SRC-026 | 2026-11-25 | E2 | M13 |
| LIM-024 | In-call message overlay lifetime | config:group_call_message_ttl | 10 | seconds | message overlay in call panel | all | all | SRC-026 | 2026-11-25 | E2 | M13 |
| LIM-025 | Paid live story comment maximum | config:stars_groupcall_message_amount_max | 35000 | stars | one paid comment | all | all | SRC-026 | 2026-11-25 | E2 | M13 |
| LIM-026 | Voice data chunk size | 1 |  | KB | one encrypted voice packet | all | all | SRC-025 | 2026-11-25 | E6 | M13 |
| LIM-027 | Call key verification emoji table | 333 |  | emoji | key verification fingerprint | all | all | SRC-033 | 2026-11-25 | E2 | M13 |
| LIM-028 | Diffie-Hellman prime size | 2048 |  | bits | call key exchange | all | all | SRC-024 | 2026-11-25 | E2 | M13 |
| LIM-029 | Sticker side length | 512 |  | pixels | one side exactly; other side 512 or less | all | all | SRC-028 | 2026-11-25 | E2 | M14 |
| LIM-030 | Custom emoji resolution | 100x100 |  | pixels | custom emoji | all | all | SRC-028 | 2026-11-25 | E2 | M14 |
| LIM-031 | Animated sticker canvas | 512x512 |  | pixels | TGS canvas | all | all | SRC-028 | 2026-11-25 | E2 | M14 |
| LIM-032 | Sticker animation/video duration | 3 |  | seconds | animated and video stickers | all | all | SRC-028 | 2026-11-25 | E2 | M14 |
| LIM-033 | Sticker animation frame rate | 60 |  | FPS | TGS animation | all | all | SRC-028 | 2026-11-25 | E2 | M14 |
| LIM-034 | TGS typical file size | 30 |  | KB | TGS file | all | all | SRC-028 | 2026-11-25 | E2 | M14 |
| LIM-035 | Favorite stickersets | config:stickers_faved_limit | stickers_faved_limit_default=5 va _premium=10 | stickersets | favorites | free+premium | all | SRC-027 | 2026-11-25 | E2 | M14 |
| LIM-036 | Recent stickers | config:stickers_recent_limit | topilmadi | stickers | recent list | all | all | SRC-027 | 2026-11-25 | E2 | M14 |
| LIM-037 | Emoji translation-platform URL validity | 30 |  | seconds | login URL | all | all | SRC-029 | 2026-11-25 | E2 | M14 |
| LIM-038 | Phone number resolution rate | 1 |  | call per 3 seconds | contacts.resolvePhone | all | all | SRC-032 | 2026-11-25 | E2 | M15 |
| LIM-039 | Free global post searches | config:daily free slots | topilmadi | searches per day | global post search | premium | all | SRC-031 | 2026-11-25 | E2 | M15 |
| LIM-040 | Messages per peer in global search results | 1 |  | message | Chats tab result row | all | all | SRC-031 | 2026-11-25 | E2 | M15 |
| LIM-041 | Wallpaper blur preprocessing | 450x450 |  | pixels | blurred image wallpaper | all | all | SRC-036 | 2026-11-25 | E2 | M16 |
| LIM-042 | Wallpaper pattern intensity | -100..100 |  | value | pattern wallpaper | all | all | SRC-036 | 2026-11-25 | E2 | M16 |
| LIM-043 | Custom ringtone duration | config:ringtone_duration_max | 5 | seconds | uploaded notification sound | all | all | SRC-037 | 2026-11-26 | E2 | M17 |
| LIM-044 | Saved ringtones | config:ringtone_saved_count_max | 100 | ringtones | saved notification sounds | all | all | SRC-037 | 2026-11-26 | E2 | M17 |
| LIM-045 | Ringtone file size | config:ringtone_size_max | 307200 | bytes | uploaded notification sound | all | all | SRC-037 | 2026-11-26 | E2 | M17 |
| LIM-046 | Simultaneous desktop notifications | 1-5 |  | popups | notifications shown at once | all | windows | E1 | 2026-11-26 | E1 | M17 |
| LIM-047 | Device re-registration interval | 24 |  | hours | push device token | all | all | SRC-038 | 2026-11-26 | E2 | M17 |
| LIM-048 | DC redirection concentration | 95 |  | percent | redirects during auth | all | all | SRC-040 | 2026-11-26 | E2 | M18 |
| LIM-049 | Account slots in keyboard shortcuts | 6 |  | accounts | Telegram Desktop shortcut list | all | windows | E1 | 2026-11-26 | E1 | M19 |
| LIM-050 | Pinned-chat shortcuts | 8 |  | chats | Ctrl+1..Ctrl+8 | all | windows | E1 | 2026-11-26 | E1 | M19 |
| LIM-051 | Gateway verification code price | 0.01 |  | USD | one delivered code | all | all | SRC-054 | 2026-11-26 | E2 | M21 |
| LIM-052 | SMS cost comparison | 50 |  | times more | SMS vs Gateway code | all | all | SRC-054 | 2026-11-26 | E2 | M21 |
| LIM-053 | Bots per TDLib instance | 24000 |  | active bots | one TDLib instance in Bot API | all | all | SRC-053 | 2026-11-26 | E2 | M21 |
| LIM-054 | Free transcriptions per week | config:transcribe_audio_trial_weekly_number | 0 | messages | voice transcription | free | all | SRC-056 | 2026-11-26 | E2 | M22 |
| LIM-055 | Free transcription max duration | config:transcribe_audio_trial_duration_max | 300 | seconds | one trial transcription | free | all | SRC-056 | 2026-11-26 | E2 | M22 |
| LIM-056 | Real-time translation detection threshold | 8 |  | messages | language recognition before offering translation | premium | all | SRC-057 | 2026-11-26 | E2 | M33 |
| LIM-057 | Real-time translation detection rate | 35 |  | percent | messages with detected language | premium | all | SRC-057 | 2026-11-26 | E2 | M33 |
| LIM-058 | Real-time translation foreign-language share | 65 |  | percent | detected messages in a foreign language | premium | all | SRC-057 | 2026-11-26 | E2 | M33 |
| LIM-059 | Login attempts per phone number per day | 5 |  | attempts | auth.sendCode / sign-in per phone number | all | all | SRC-059 | 2026-11-26 | E2 | M24 |
| LIM-060 | Login code length | 5-7 |  | digits | service messages from user 777000 | all | all | SRC-059 | 2026-11-26 | E2 | M24 |
| LIM-061 | Future auth tokens stored per client | 20 |  | tokens | local future_auth_token database | all | all | SRC-059 | 2026-11-26 | E2 | M24 |
| LIM-062 | Deletion delay for a 2FA-protected active account | 1 |  | week | account.deleteAccount (2FA_CONFIRM_WAIT) | all | all | SRC-052 | 2026-11-26 | E2 | M24 |
| LIM-063 | Subscriber-only poll minimum membership age | 86400 |  | seconds | voting in a subscribers_only poll | all | all | SRC-064 | 2026-11-26 | E2 | M26 |
| LIM-064 | Reaction short-poll interval | 15-30 |  | seconds | visible messages with reactions | all | all | SRC-063 | 2026-11-26 | E2 | M26 |
| LIM-065 | Message effects list refresh | 1 |  | hour | messages.getAvailableEffects | all | all | SRC-065 | 2026-11-26 | E2 | M26 |
| LIM-066 | Reactions per message per user | appConfig:reactions_user_max_default | reactions_user_max_default=1 va _premium=3 | reactions | one message | free | all | SRC-063 | 2026-11-26 | E2 | M26 |
| LIM-067 | Unique reactions per message | appConfig:reactions_uniq_max | 11 | reactions | one message | all | all | SRC-063 | 2026-11-26 | E2 | M26 |
| LIM-068 | Reactions allowed in a chat set | appConfig:reactions_in_chat_max | 100 | reactions | chatReactionsSome | all | all | SRC-063 | 2026-11-26 | E2 | M26 |
| LIM-069 | Paid reactions per post | appConfig:stars_paid_reaction_amount_max | 10000 | stars | one channel post | all | all | SRC-063 | 2026-11-26 | E2 | M26 |
| LIM-070 | Countries per country-restricted poll | appConfig:poll_countries_max | 12 | ISO 3166-1 alpha-2 codes | one poll | all | all | SRC-064 | 2026-11-26 | E2 | M26 |
| LIM-071 | Window to delete an own added poll answer | appConfig:poll_answer_delete_period | 300 | seconds | open-answer poll | all | all | SRC-064 | 2026-11-26 | E2 | M26 |
| LIM-072 | Items per checklist | appConfig:todo_items_max | 30 | items | one to-do list | premium | all | SRC-066 | 2026-11-26 | E2 | M26 |
| LIM-073 | Checklist title length | appConfig:todo_title_length_max | 255 | characters | to-do list title | premium | all | SRC-066 | 2026-11-26 | E2 | M26 |
| LIM-074 | Checklist item length | appConfig:todo_item_length_max | 200 | characters | one to-do item | premium | all | SRC-066 | 2026-11-26 | E2 | M26 |
| LIM-075 | Star subscription period | 2592000 |  | seconds | channel subscription invite link | all | all | SRC-075 | 2026-11-26 | E2 | M27 |
| LIM-076 | Paid message share for the recipient | 85 |  | percent | stars paid to send one message | all | all | SRC-076 | 2026-11-26 | E2 | M27 |
| LIM-077 | Star payment form validity | 10 |  | minutes | payments.sendStarsForm | all | all | SRC-072 | 2026-11-26 | E2 | M27 |
| LIM-078 | Bot pre-checkout reply window | 10 |  | seconds | messages.setBotPrecheckoutResults | all | all | SRC-072 | 2026-11-26 | E2 | M27 |
| LIM-079 | Nanogram | 1000000000 |  | nanograms per Gram | TON amounts in the API | all | all | SRC-071 | 2026-11-26 | E2 | M27 |
| LIM-080 | Ad payment discount when paying with Stars | 30 |  | percent | Telegram Ad platform for own channel or bot | all | all | SRC-071 | 2026-11-26 | E2 | M27 |
| LIM-081 | Maximum price of one paid message | appConfig:stars_paid_message_amount_max | 35000 | stars | one incoming message | all | all | SRC-074 | 2026-11-26 | E2 | M27 |
| LIM-082 | Maximum price of one paid post | appConfig:stars_paid_post_amount_max | 25000 | stars | inputMediaPaidMedia | all | all | SRC-073 | 2026-11-26 | E2 | M27 |
| LIM-083 | Maximum star subscription price | appConfig:stars_subscription_amount_max | 10000 | stars | monthly channel subscription | all | all | SRC-075 | 2026-11-26 | E2 | M27 |
| LIM-084 | Minimum balance for revenue withdrawal | appConfig:stars_revenue_withdrawal_min | 1000 | stars | channel or bot balance | all | all | SRC-071 | 2026-11-26 | E2 | M27 |
| LIM-085 | Maximum stars per withdrawal | appConfig:stars_revenue_withdrawal_max | 25000000 | stars | one withdrawal operation | all | all | SRC-071 | 2026-11-26 | E2 | M27 |
| LIM-086 | Purchase price of 1000 stars in USD | appConfig:stars_usd_sell_rate_x1000 | 1410 | USD per 1000 stars | buying stars | all | all | SRC-071 | 2026-11-26 | E2 | M27 |
| LIM-087 | Withdrawal value of 1000 stars in USD | appConfig:stars_usd_withdraw_rate_x1000 | 1300 | USD per 1000 stars | withdrawing revenue | all | all | SRC-071 | 2026-11-26 | E2 | M27 |
| LIM-088 | Gifts combined in one craft | 1-4 |  | collectible gifts | payments.craftStarGift | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-089 | Gram reward withdrawal delay | 2 |  | days | channel Gram balance rewards | all | all | SRC-081 | 2026-11-26 | E2 | M28 |
| LIM-090 | Star reward withdrawal delay | 21 |  | days | channel Star balance rewards | all | all | SRC-081 | 2026-11-26 | E2 | M28 |
| LIM-091 | Gift conversion window | appConfig:stargifts_convert_period_max | 604800 | seconds | converting a gift back into stars | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-092 | Gift message length | appConfig:stargifts_message_length_max | 128 | characters | message attached to a gift | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-093 | Gifts pinned to a profile | appConfig:stargifts_pinned_to_top_limit | 6 | gifts | user or channel profile | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-094 | Minimum resale price in stars | appConfig:stars_stargift_resale_amount_min | 125 | stars | collectible gift marketplace | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-095 | Maximum resale price in stars | appConfig:stars_stargift_resale_amount_max | 100000 | stars | collectible gift marketplace and offers | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-096 | Resale commission in stars | appConfig:stars_stargift_resale_commission_permille | 800 | permille | seller proceeds on a resale or accepted offer | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-097 | Resale commission in TON | appConfig:ton_stargift_resale_commission_permille | 900 promille = 90% sotuvchiga | permille | seller proceeds when priced in nanograms | all | all | SRC-079 | 2026-11-26 | E2 | M28 |
| LIM-098 | TON to USD rate (documented default) | 3 |  | USD per Gram | ton_usd_rate app configuration key | all | all | SRC-087 | 2026-11-26 | E2 | M29 |
| LIM-099 | Minimum TON resale price (documented default) | 700 |  | nanograms | ton_stargift_resale_amount_min | all | all | SRC-087 | 2026-11-26 | E2 | M29 |
| LIM-100 | Maximum TON resale price (documented default) | 100000000000000 |  | nanograms | ton_stargift_resale_amount_max | all | all | SRC-087 | 2026-11-26 | E2 | M29 |
| LIM-101 | Suggested post commission in TON (documented default) | 850 |  | permille | ton_suggested_post_commission_permille | all | all | SRC-087 | 2026-11-26 | E2 | M29 |
| LIM-102 | Stars topup deep link range | 1-1000000000000 |  | stars | tg://stars_topup balance parameter | all | all | SRC-041 | 2026-11-26 | E2 | M29 |
| LIM-103 | Ad text length | 160 |  | characters including spaces | one sponsored message | all | all | SRC-090 | 2026-11-26 | E2 | M30 |
| LIM-104 | Optional links inside the ad text | 1 |  | link | ad text | all | all | SRC-090 | 2026-11-26 | E2 | M30 |
| LIM-105 | Sponsored message cache | 5 |  | minutes | messages.getSponsoredMessages result | all | all | SRC-088 | 2026-11-26 | E2 | M30 |
| LIM-106 | Channel ad revenue share | 50 |  | percent | valid impressions in eligible channels | all | all | SRC-088 | 2026-11-26 | E2 | M30 |
| LIM-107 | Star value as advertising credit | 0.02 |  | USD per star | stars earned by a channel used for ads | all | all | SRC-081 | 2026-11-26 | E2 | M30 |
| LIM-108 | Validity of stars earned from content | 3 |  | years | creator star balance | all | all | SRC-081 | 2026-11-26 | E2 | M30 |
| LIM-109 | Boost level needed to restrict sponsored messages | 50 |  | boost level | own channel | all | all | SRC-087 | 2026-11-26 | E2 | M30 |
| LIM-110 | Third-party app sponsored-message obligation | 2022-01-01 |  | date | apps exposing channel content via the API | all | all | SRC-088 | 2026-11-26 | E2 | M30 |
| LIM-111 | Maximum boost level for a channel | 100 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-112 | Extra boost slots for gifting Premium | 3 |  | boost slots | the gifting user | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-113 | Countries allowed in one giveaway | 10 |  | countries | giveaway setup | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-114 | Maximum giveaway duration | 2678400 |  | seconds | until_date | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-115 | Additional peers a giveaway may require | 10 |  | chats | giveaway setup | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-116 | Boosts a channel gains per giveaway winner | 4 |  | boosts | Premium giveaway | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-117 | Boost level for channel autotranslation | 3 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-118 | Boost level for message accent emoji | 4 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-119 | Boost level for profile accent emoji | 7 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-120 | Boost level for profile accent emoji | 5 |  | boost level | supergroups | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-121 | Boost level for preset wallpapers | 9 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-122 | Boost level for preset wallpapers | 9 |  | boost level | supergroups | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-123 | Boost level for custom wallpapers | 10 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-124 | Boost level for custom wallpapers | 10 |  | boost level | supergroups | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-125 | Boost level for custom emoji status | 8 |  | boost level | channels | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-126 | Boost level for custom emoji status | 8 |  | boost level | supergroups | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-127 | Boost level for a custom emoji stickerset | 4 |  | boost level | supergroups | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-128 | Boost level for unlimited voice transcription | 6 |  | boost level | supergroups | all | all | SRC-087 | 2026-11-27 | E2 | M31 |
| LIM-129 | Boosts required to bypass restrictions | 1-8 |  | boosts | supergroup members | all | all | SRC-093 | 2026-11-27 | E2 | M31 |
| LIM-130 | Extra stories per boost | 1 |  | stories per day | channels and supergroups | all | all | SRC-093 | 2026-11-27 | E2 | M31 |
| LIM-131 | Boost service message grouping delay | 15 |  | seconds | messageActionBoostApply | all | all | SRC-093 | 2026-11-27 | E2 | M31 |
| LIM-132 | Minimum scheduling lead time for a group call | 10 |  | seconds | schedule_date | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-133 | Maximum scheduling lead time for a group call | 8 |  | days | schedule_date | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-134 | Participants in a group call | 1000 |  | participants | supergroup and basic group video chats | all | all | SRC-087 | 2026-11-27 | E2 | M32 |
| LIM-135 | Viewers of a channel livestream | unlimited |  | participants | channel livestreams | all | all | SRC-087 | 2026-11-27 | E2 | M32 |
| LIM-136 | Participants in a conference call | 200 |  | participants | conference calls | all | all | SRC-087 | 2026-11-27 | E2 | M32 |
| LIM-137 | Simultaneous video chats per entity | 1 |  | video chat | basic group supergroup or channel | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-138 | Simultaneous live stories per peer | 1 |  | live story | any peer | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-139 | Stream-mode switch threshold (channel livestream) | 30 |  | participants | channel livestreams | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-140 | Stream-mode switch threshold (group video chat) | 1000 |  | participants | supergroup and basic group video chats | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-141 | Stream-mode switch threshold (test DC) | 100 |  | participants | test datacenter | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-142 | Stream segment duration | 1000 |  | milliseconds | stream mode playback | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-143 | Default stream playback buffer | 2000 |  | milliseconds | stream mode playback | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-144 | Stream chunk request size | 1048576 |  | bytes | upload.getFile with inputGroupCallStream | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-145 | Participant volume range | 1-20000 |  | volume units | phone.editGroupCallParticipant | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-146 | Group call connection re-check interval | 4 |  | seconds | phone.checkGroupCall | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-147 | Retry wait after TIME_TOO_BIG or flood-wait | 100 |  | milliseconds | stream chunk download | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-148 | Retry wait for an empty stream channel list | 1 |  | second | phone.getGroupCallStreamChannels | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-149 | Minimum results returned by phone.getGroupCall | 3 |  | participants | phone.getGroupCall | all | all | SRC-026 | 2026-11-27 | E2 | M32 |
| LIM-150 | Plural forms per language pack string | 6 |  | plural categories | langPackStringPluralized | all | all | SRC-096 | 2026-11-27 | E2 | M33 |
| LIM-151 | Bot API language_code parameter length | 2 |  | letters | setMyCommands and related bot methods | all | all | SRC-097 | 2026-11-27 | E2 | M33 |
| LIM-152 | App projects on the translation platform | 9 |  | projects | translations.telegram.org | all | all | SRC-098 | 2026-11-27 | E2 | M33 |
| LIM-153 | Bot command lookup steps in groups | 12 |  | lookup steps | group and supergroup chats | all | all | SRC-097 | 2026-11-27 | E2 | M33 |
| LIM-154 | Login code length | 5-7 |  | decimal digits | login codes | all | all | SRC-059 | 2026-11-27 | E2 | M34 |
| LIM-155 | Future auth tokens stored by a client | 20 |  | tokens | client-side token database | all | all | SRC-059 | 2026-11-27 | E2 | M34 |
| LIM-156 | Daily login attempts per phone number | 5 |  | attempts | one phone number per day | all | all | SRC-059 | 2026-11-27 | E2 | M34 |
| LIM-157 | QR login token lifetime | 30 |  | seconds | auth.exportLoginToken | all | all | SRC-099 | 2026-11-27 | E2 | M34 |
| LIM-158 | SRP PBKDF2 iterations | 100000 |  | iterations | 2FA password hashing | all | all | SRC-013 | 2026-11-27 | E2 | M34 |
| LIM-159 | SRP prime size | 2048 |  | bits | 2FA key exchange | all | all | SRC-013 | 2026-11-27 | E2 | M34 |
| LIM-160 | Random bytes appended to salt1 | 32 |  | bytes | setting a 2FA password | all | all | SRC-013 | 2026-11-27 | E2 | M34 |
| LIM-161 | Password and session freshness timer | 24 |  | hours | password reset and sensitive actions | all | all | SRC-013 | 2026-11-27 | E2 | M34 |
| LIM-162 | Server-side password reset wait | 7 |  | days | account.resetPassword | all | all | SRC-013 | 2026-11-27 | E2 | M34 |
| LIM-163 | Passkeys per account | 5 |  | passkeys | one account | all | all | SRC-087 | 2026-11-27 | E2 | M34 |
| LIM-164 | Unconfirmed session autoconfirm period | 604800 |  | seconds | new authorizations | all | all | SRC-087 | 2026-11-27 | E2 | M34 |
| LIM-165 | Maximum age of an autologin token | 10000 |  | seconds | autologin_domains | all | all | SRC-100 | 2026-11-27 | E2 | M34 |
| LIM-166 | OAUTH_REQUEST push validity | 60 |  | seconds | oauth push notifications | all | all | SRC-100 | 2026-11-27 | E2 | M34 |
| LIM-167 | Domains with automatic login | 9 |  | domains | autologin_domains | all | all | SRC-087 | 2026-11-27 | E2 | M34 |
| LIM-168 | Domains with manual url authorization | 5 |  | domains | url_auth_domains | all | all | SRC-087 | 2026-11-27 | E2 | M34 |
| LIM-169 | Gateway verification code length | 4-8 |  | digits | sendVerificationMessage | all | all | SRC-103 | 2026-11-27 | E2 | M34 |
| LIM-170 | Gateway message time-to-live | 30-3600 |  | seconds | sendVerificationMessage ttl | all | all | SRC-103 | 2026-11-27 | E2 | M34 |
| LIM-171 | Gateway price per verification code | 0.01 |  | USD | one verification code | all | all | SRC-054 | 2026-11-27 | E2 | M34 |
| LIM-172 | Gateway callback delivery retries | 10 |  | attempts | callback_url | all | all | SRC-103 | 2026-11-27 | E2 | M34 |
| LIM-173 | Gateway payload size | 128 / 256 |  | bytes | sendVerificationMessage payload | all | all | SRC-103 | 2026-11-27 | E2 | M34 |
| LIM-174 | OIDC access token lifetime | 3600 |  | seconds | oauth.telegram.org token endpoint | all | all | SRC-101 | 2026-11-27 | E2 | M34 |
| LIM-175 | Window to delete a message for all participants | 48 |  | hours | cloud chats in general | all | all | SRC-006 | 2026-11-27 | E2 | M03 |
| LIM-176 | Admin-log retention of deleted or edited originals | 48 |  | hours | supergroups and channels | all | all | SRC-006 | 2026-11-27 | E2 | M03 |
| LIM-177 | Telegram Passport file size | 10 |  | MB | one passport document file | all | all | SRC-104 | 2026-11-27 | E2 | M35 |
| LIM-178 | Passport data padding | 32-255 |  | bytes | each encrypted passport element | all | all | SRC-104 | 2026-11-27 | E2 | M35 |
| LIM-179 | Passport secret size | 32 |  | bytes | passport_secret / data_secret / credentials_secret | all | all | SRC-105 | 2026-11-27 | E2 | M35 |
| LIM-180 | Passport secret KDF iterations | 100000 |  | iterations | encrypting passport_secret with the 2FA password | all | all | SRC-105 | 2026-11-27 | E2 | M35 |
| LIM-181 | Passport KDF salt sizes | 8 / 32 |  | bytes | server salt / client salt | all | all | SRC-105 | 2026-11-27 | E2 | M35 |
| LIM-182 | Passport secret fingerprint | 8 |  | bytes | passport secret fingerprint | all | all | SRC-105 | 2026-11-27 | E2 | M35 |
| LIM-183 | Passport scope version | 1 |  | version | tg://passport scope | all | all | SRC-104 | 2026-11-27 | E2 | M35 |
| LIM-184 | Passport document types | 13 |  | document types | secureValueType constructors | all | all | SRC-104 | 2026-11-27 | E2 | M35 |
| LIM-185 | Verified platform accounts required | 2 |  | platforms | verification application | all | all | SRC-106 | 2026-11-27 | E2 | M35 |
| LIM-186 | Press article links required | 2 |  | links | verification application | all | all | SRC-106 | 2026-11-27 | E2 | M35 |
| LIM-187 | AES key and IV size | 32 / 16 |  | bytes | passport AES256-CBC | all | all | SRC-105 | 2026-11-27 | E2 | M35 |
| LIM-188 | Wikipedia substitution in a verification application | 1 |  | substitution | missing verified account OR missing press link | all | all | SRC-106 | 2026-11-27 | E2 | M35 |
| LIM-189 | Minimum age to view sensitive content | config:verify_age_min |  | age | age-gated content in jurisdictions requiring verification | all | all | SRC-108 | 2026-11-27 | E2 | M35 |
| LIM-190 | Live location sharing durations | 15min / 1h / 8h / until stopped |  | options | live location in the interface | all | all | SRC-004 | 2026-11-27 | E2 | M36 |
| LIM-191 | Live location heading range | 1-360 |  | degrees | inputMediaGeoLive heading | all | all | SRC-112 | 2026-11-27 | E2 | M36 |
| LIM-192 | Phone resolution rate limit | 1 per 3 |  | calls per seconds | contacts.resolvePhone | all | all | SRC-032 | 2026-11-27 | E2 | M36 |
| LIM-193 | Recent locations per chat participant | 1 |  | location message | messages.getRecentLocations | all | all | SRC-112 | 2026-11-27 | E2 | M36 |
| LIM-194 | Map preview dimensions | 16-1024 |  | pixels | inputWebFileGeoPointLocation w and h | all | all | SRC-112 | 2026-11-27 | E2 | M36 |
| LIM-195 | Map preview zoom | 13-20 |  | zoom level | inputWebFileGeoPointLocation zoom | all | all | SRC-112 | 2026-11-27 | E2 | M36 |
| LIM-196 | Map preview scale | 1-3 |  | scale factor | inputWebFileGeoPointLocation scale | all | all | SRC-112 | 2026-11-27 | E2 | M36 |
| LIM-197 | Contact note length | config:contact_note_length_limit |  | characters | contacts.updateContactNote | all | all | SRC-032 | 2026-11-27 | E2 | M36 |
| LIM-198 | Venue object fields | 6 |  | fields | inputMediaVenue and messageMediaVenue | all | all | SRC-096 | 2026-11-27 | E2 | M36 |
| LIM-199 | Voice message waveform value width | 5 |  | bits per value | documentAttributeAudio waveform | all | all | SRC-116 | 2026-11-28 | E2 | M37 |
| LIM-200 | Media group size | 10 |  | media per group | messages sent with the same grouped_id | all | all | SRC-113 | 2026-11-28 | E2 | M37 |
| LIM-201 | Upload file part content size | 512 |  | KB | upload.saveFilePart and saveBigFilePart | all | all | SRC-113 | 2026-11-28 | E2 | M37 |
| LIM-202 | Big-file upload threshold | 10 |  | MB | upload.saveBigFilePart vs upload.saveFilePart | all | all | SRC-113 | 2026-11-28 | E2 | M37 |
| LIM-203 | Saved GIFs limit | appConfig:saved_gifs_limit_default / saved_gifs_limit_premium |  | GIFs | messages.saveGif | free and premium | all | SRC-114 | 2026-11-28 | E2 | M37 |
| LIM-204 | GIF search catalogue size | over 350 million |  | GIFs | the GIF tab | all | all | SRC-004 | 2026-11-28 | E2 | M37 |
| LIM-205 | Documented video codecs | h264 / h265 / av1 |  | codec names | documentAttributeVideo video_codec | all | all | SRC-115 | 2026-11-28 | E2 | M37 |
| LIM-206 | Antispam minimum group size | appConfig:telegram_antispam_group_size_min |  | members | channels.toggleAntiSpam for supergroups | all | all | SRC-124 | 2026-11-28 | E2 | M38 |
| LIM-207 | Telegram Antispam bot id | appConfig:telegram_antispam_user_id |  | user id | official antispam bot | all | all | SRC-124 | 2026-11-28 | E2 | M38 |
| LIM-208 | Fact-check request bundling delay | 80 |  | milliseconds | client-side batching of messages.getFactCheck | all | all | SRC-126 | 2026-11-28 | E2 | M38 |
| LIM-209 | Fact-check text length | appConfig:factcheck_length_limit |  | UTF-8 characters | messages.editFactCheck | all | all | SRC-126 | 2026-11-28 | E2 | M38 |
| LIM-210 | No-forwards request expiry | appConfig:no_forwards_request_expire_period |  | seconds | pending messages.toggleNoForwards requests | all | all | SRC-122 | 2026-11-28 | E2 | M38 |
| LIM-211 | Similar channels shown | appConfig:recommended_channels_limit_default / recommended_channels_limit_premium |  | channels | channels.getChannelRecommendations | free and premium | all | SRC-127 | 2026-11-28 | E2 | M38 |
| LIM-212 | Account self-destruct after inactivity | 18 |  | months | inactive account deletion | all | all | SRC-006 | 2026-11-28 | E2 | M39 |
| LIM-213 | Anti-abuse metadata retention | 12 |  | months | IP address, devices, username change history | all | all | SRC-006 | 2026-11-28 | E2 | M39 |
| LIM-214 | History-import header check | 100 |  | lines | messages.checkHistoryImport import_head | all | all | SRC-129 | 2026-11-28 | E2 | M39 |
| LIM-215 | Takeout pagination | 100 |  | items per request | stories.getStoriesArchive, photos.getUserPhotos, contacts.getTopPeers, users.getSavedMusic, messages.getReplies, messages.getCustomEmojiDocuments | all | all | SRC-128 | 2026-11-28 | E2 | M39 |
| LIM-216 | Basic group members max | 200 |  | members | basic group (before migration to a supergroup) | all | all | SRC-130 | 2026-11-28 | E2 | M39 |
| LIM-217 | Ownership handover after leaving | 7 |  | days | channels and supergroups (basic groups: immediate) | all | all | SRC-130 | 2026-11-28 | E2 | M39 |
| LIM-218 | EU average monthly active recipients | fewer than 45 million |  | recipients per month | Telegram services in the EU (DSA threshold) | all | all | SRC-131 | 2026-11-28 | E2 | M39 |
| LIM-219 | Minimum target size (WCAG 2.2) | 24 by 24 |  | CSS pixels | success criterion 2.5.8 Target Size (Minimum) | all | all | SRC-132 | 2026-11-28 | E2 | M40 |
| LIM-220 | Enhanced target size (WCAG 2.2) | 44 by 44 |  | CSS pixels | success criterion 2.5.5 Target Size (Enhanced) | all | all | SRC-132 | 2026-11-28 | E2 | M40 |
| LIM-221 | Focus indicator contrast (WCAG 2.2) | 3:1 |  | contrast ratio | success criterion 2.4.13 Focus Appearance | all | all | SRC-132 | 2026-11-28 | E2 | M40 |
| LIM-222 | New and removed criteria in WCAG 2.2 | 9 added / 1 removed |  | success criteria | WCAG 2.2 vs 2.1 | all | all | SRC-132 | 2026-11-28 | E2 | M40 |
| LIM-223 | CSS pixel definition | 0.0213 |  | degrees of visual angle | WCAG glossary (used by the target-size criteria) | all | all | SRC-132 | 2026-11-28 | E2 | M40 |
