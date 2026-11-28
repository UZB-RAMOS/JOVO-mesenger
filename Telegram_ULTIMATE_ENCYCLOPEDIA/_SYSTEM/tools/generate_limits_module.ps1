<#
  generate_limits_module.ps1 - M25 LIMITS_RESTRICTIONS modulini ASSETS/limits.csv dan
  generatsiya qiladi (MASTER PROMPT v2.0, section 15: M25 - generatsiya moduli).

  Qoida: bu modulda qoʻlda fakt yozilmaydi. Registr oʻzgarsa, skript qayta ishga
  tushiriladi va features.md yangilanadi.

  H9: mavjud features.md _ARCHIVE/ ga nusxalanadi.

  Usage:
    .\generate_limits_module.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA"
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$ProjectRoot
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $ProjectRoot).Path
$csv  = Join-Path $root 'ASSETS\limits.csv'
$dir  = Join-Path $root '25_LIMITS_RESTRICTIONS'
$out  = Join-Path $dir  'features.md'
if (-not (Test-Path $csv)) { throw "limits.csv topilmadi: $csv" }
if (-not (Test-Path $dir)) { throw "modul papkasi topilmadi: $dir" }

$rows = @(Import-Csv -LiteralPath $csv -Encoding UTF8)
if ($rows.Count -eq 0) { throw 'limits.csv boʻsh' }

#  modul -> kategoriya nomi (tartib shu yerda belgilanadi)
$catOrder = [ordered]@{
  'M01' = 'Akkaunt va profil'
  'M10' = 'Telegram Premium'
  'M11' = 'Telegram Business'
  'M05' = 'Guruhlar'
  'M06' = 'Kanallar'
  'M03' = 'Xabarlar'
  'M09' = 'Fayllar va bulut'
  'M12' = 'Storylar'
  'M13' = 'Qoʻngʻiroqlar'
  'M14' = 'Stikerlar va emoji'
  'M15' = 'Qidiruv'
  'M16' = 'Koʻrinish va sozlamalar'
  'M17' = 'Bildirishnomalar'
  'M18' = 'Tarmoq va ma@TU@lumot markazlari'
  'M19' = 'Telegram Desktop'
  'M20' = 'Telegram Web'
  'M21' = 'Ishlab chiquvchi platformasi'
  'M22' = 'Qulaylik va transkripsiya'
  'M33' = 'Tarjima'
  'M34' = 'Autentifikatsiya va kirish'
  'M35' = 'Telegram Passport va verifikatsiya'
  'M36' = 'Joylashuv va kontaktlar'
  'M37' = 'Media yaratish va tahrirlash'
  'M38' = 'Ijtimoiy aloqalar va moderatsiya'
  'M39' = 'Maʼlumot boshqaruvi va migratsiya'
  'M40' = 'Qulaylik (WCAG mezonlari - Telegram chegarasi emas)'
  'M24' = 'Autentifikatsiya va nosozliklar'
  'M26' = 'Interaktiv xabarlar (reaksiya, soʻrovnoma, cheklist)'
  'M27' = 'Toʻlovlar va Telegram Stars'
  'M28' = 'Sovgʻalar va kolleksiya buyumlari'
  'M29' = 'TON va nanogramlar'
  'M30' = 'Reklama va homiylik xabarlari'
  'M31' = 'Boostlar va giveawaylar'
  'M32' = 'Efir va tadbirlar (live streaming)'
  'M07' = 'Botlar'
  'M08' = 'Mini Apps'
}

function Is-ServerConfigured([string]$v) { return ($v -match '^(config:|appConfig:)') }

#  dalil tegi: markdown jadvalda | ishlatilmaydi -> ' · ' ajratgichi
function Get-Tag($r) {
  if ($r.src_id -like 'SRC-*') { return '[' + $r.evidence + ' · ' + $r.src_id + ']' }
  return '[' + $r.evidence + ' · ilovada kuzatilgan]'
}

$sb = New-Object System.Text.StringBuilder
function W([string]$s = '') { $null = $sb.AppendLine($s) }

$today   = Get-Date -Format 'yyyy-MM-dd'
$total   = $rows.Count
$srvRows = @($rows | Where-Object { Is-ServerConfigured $_.value })
#  O-10 / VR-048: standart qiymati bor va standart obyektda topilmagan yozuvlar soni
$withDef = @($srvRows | Where-Object { $_.notes -match 'hujjatdagi standart' }).Count
$noDef   = @($srvRows | Where-Object { $_.notes -match 'TOPILMADI' }).Count
$e1Rows  = @($rows | Where-Object { $_.evidence -eq 'E1' })
$e6Rows  = @($rows | Where-Object { $_.evidence -eq 'E6' })
$e2Count = @($rows | Where-Object { $_.evidence -eq 'E2' }).Count
$srcIds  = @($rows | ForEach-Object { $_.src_id } | Where-Object { $_ -like 'SRC-*' } | Sort-Object -Unique)
$modules = @($rows | ForEach-Object { $_.module } | Sort-Object -Unique)

$n = 0
function NextId { $script:n++; return ('M25-{0:d3}' -f $script:n) }

# ---------- sarlavha ----------
W '# M25 — LIMITS & RESTRICTIONS · limitlar registri'
W ''
W "**Generatsiya sanasi:** $today · **Manba:** `ASSETS/limits.csv` ($total yozuv)"
W "**Generator:** `_SYSTEM/tools/generate_limits_module.ps1` · **Manbalar:** $($srcIds -join ', ')"
W ''
W '> **Modulning qoidasi (section 15).** Bu modul **generatsiya qilinadi**: bu yerda'
W '> qoʻlda fakt yozilmaydi. Har bir qator `ASSETS/limits.csv` dan keladi va oʻz'
W '> dalil darajasi hamda manbasini saqlaydi. Registr oʻzgarsa, skript qayta ishga'
W '> tushiriladi va bu fayl **toʻliq** yangilanadi.'
W '>'
W '> Shuning uchun bu faylni **qoʻlda tahrirlamang** — tahrir keyingi generatsiyada'
W '> yoʻqoladi. Tuzatish **registrda** qilinadi.'
W ''
W '---'
W ''

# ---------- M25-001 qanday oqiladi ----------
$id = NextId
W "### $id · Registr qanday oʻqiladi"
W ''
W 'Har bir limit yozuvi quyidagi maydonlarga ega:'
W ''
W '| Maydon | Ma@TU@nosi |'
W '|---|---|'
W '| `lim_id` | barqaror identifikator (boshqa modullar shu id ga havola qiladi) |'
W '| `subject` | nima cheklanadi |'
W '| `value` / `unit` | qiymat va oʻlchov birligi |'
W '| `applies_to` | aynan nimaga tegishli (kontekst) |'
W '| `plan` | `all` / `free` / `premium` / `business` |'
W '| `platform` | `all` yoki aniq platforma (masalan `windows`) |'
W '| `src_id` / `evidence` | manba va dalil darajasi (E1…E6) |'
W '| `module` | uy moduli — toʻliq tushuntirish shu yerda |'
W ''
W '**Qiymatning uch koʻrinishi bor va ularni aralashtirmaslik kerak:**'
W ''
W '1. **Aniq son** (masalan `512`, `2 GB`, `24000`) — rasmiy hujjatda soʻzma-soʻz.'
W '2. **Server sozlamasi** (`config:…` yoki `appConfig:…`) — chegaraning **borligi**'
W '   hujjatlangan, lekin **soni** mijozga server konfiguratsiyasi bilan beriladi.'
W '   Bunday yozuvlarda son `NOT VERIFIED`.'
W '3. **Diapazon yoki tavsif** (`1-5`, `-100..100`, `5-7`) — hujjatda shunday berilgan.'
W ''
W '**Bogʻliq:** har bir qatorning uy moduli; metodologiya — section 5 (dalil darajalari)'
W ''
W '---'
W ''

# ---------- M25-002 statistika ----------
$id = NextId
W "### $id · Registr statistikasi ($today)"
W ''
W '| Koʻrsatkich | Qiymat |'
W '|---|---|'
W "| Jami yozuv | **$total** |"
W "| Aniq son bilan | **$($total - $srvRows.Count)** |"
W "| Server sozlamasi (kalit bilan) | **$($srvRows.Count)**  |"
W "| - shundan hujjatdagi **standart** qiymati bor | **$($withDef)** |"
W "| - standart obyektda topilmadi | **$($noDef)** |"
W "| E2 (rasmiy hujjat) | $e2Count |"
W "| E1 (ilovada kuzatilgan) | $($e1Rows.Count) |"
W "| E6 (eskirgan hujjat) | $($e6Rows.Count) |"
W "| Turli manba | $($srcIds.Count) |"
W "| Qamrab olingan modul | $($modules.Count) |"
W ''
W '**Eng muhim xulosa:** registrning **ta@TU@sirli qismi** aniq son **emas** — chegaraning'
W 'borligi hujjatlangan, soni esa serverdan keladi. Shuning uchun «Telegramda limit'
W 'X ga teng» degan har qanday da@TU@vo **sanasi va manbasi** bilan berilishi kerak.'
W ''
W '---'
W ''

# ---------- M25-003 server sozlamasi ----------
$id = NextId
W "### $id · Server sozlamasidagi chegaralar ($($srvRows.Count) ta)"
W ''
W 'Bu qatorlarda **jonli son yoʻq** — hujjat konfiguratsiya **kalitini** beradi.'
W 'Mijoz uni `help.getConfig` / `help.getAppConfig` orqali oladi, shuning uchun'
W 'qiymat vaqt oʻtishi va hisob turiga qarab **oʻzgaradi**.'
W ''
W '**Lekin standart qiymat bor (O-10, VR-046):** `api/config` sahifasi **standart'
W '(default) obyektni** ham beradi — kalit ishlash vaqtida mavjud boʻlmasa, shu qiymat'
W 'ishlatiladi. Quyidagi **Standart** ustuni aynan shu qiymat; u **jonli server'
W 'qiymati emas** va **narx kafolati emas**.'
W ''
W '| LIM | Nima cheklanadi | Konfiguratsiya kaliti | Standart (SRC-087) | Reja | Uy moduli | Manba |'
W '|---|---|---|---|---|---|---|'
foreach ($r in $srvRows) {
  $def = '—'
  if ($r.notes -match 'hujjatdagi standart(?:\s+qiymat)?:\s*([^;(]+)') { $def = $matches[1].Trim() }
  elseif ($r.notes -match 'TOPILMADI') { $def = '**topilmadi**' }
  W "| $($r.lim_id) | $($r.subject) | ``$($r.value)`` | $def | $($r.plan) | $($r.module) | $($r.src_id) |"
}
W ''
W '**Amaliy ma@TU@nosi:** bu chegaralarni **sinab** bilib olish mumkin (ilova chegaraga'
W 'yetganda aniq xabar beradi), lekin **hujjatdan** aniq sonni olish mumkin emas.'
W 'Mashqlar orqali topilgan sonlar registrga **sana bilan** yoziladi.'
W ''
W '---'
W ''

# ---------- M25-004 rejaga bogliq ----------
$id = NextId
W "### $id · Rejaga bogʻliq chegaralar (free / premium / business)"
W ''
foreach ($plan in @('free', 'premium', 'business', 'free+premium')) {
  $pr = @($rows | Where-Object { $_.plan -eq $plan })
  if ($pr.Count -eq 0) { continue }
  W "**`$plan`** — $($pr.Count) yozuv:"
  W ''
  W '| LIM | Nima | Qiymat | Uy moduli |'
  W '|---|---|---|---|'
  foreach ($r in $pr) {
    $v = $r.value
    if (Is-ServerConfigured $v) { $v = 'server sozlamasi' } else { $v = "$v $($r.unit)" }
    W "| $($r.lim_id) | $($r.subject) | $v | $($r.module) |"
  }
  W ''
}
W 'Qolgan yozuvlar `all` — reja turidan qat@TU@i nazar amal qiladi.'
W ''
W '**Bogʻliq:** M10 (Premium), M11 (Business)'
W ''
W '---'
W ''

# ---------- kategoriyalar ----------
#  VR-039: catOrder da nomi yoʻq modul JIMGINA tushib qolmasligi kerak.
#  Roʻyxatda boʻlmagan har bir modul oxirida umumiy nom bilan beriladi va
#  skript bu haqda ogohlantiradi.
$known = @($catOrder.Keys)
$unlisted = @($rows | ForEach-Object { $_.module } | Sort-Object -Unique |
             Where-Object { $known -notcontains $_ })
$catAll = [ordered]@{}
foreach ($k in $known) { $catAll[$k] = $catOrder[$k] }
foreach ($k in $unlisted) { $catAll[$k] = "$k limitlari (kategoriya nomi belgilanmagan)" }

foreach ($m in $catAll.Keys) {
  $mr = @($rows | Where-Object { $_.module -eq $m })
  if ($mr.Count -eq 0) { continue }
  $id = NextId
  W "### $id · $($catAll[$m]) (→$m)"
  W ''
  W '| LIM | Nima cheklanadi | Qiymat | Birlik | Kontekst | Reja | Dalil |'
  W '|---|---|---|---|---|---|---|'
  foreach ($r in $mr) {
    $v = $r.value
    if (Is-ServerConfigured $v) { $v = "``$v``" }
    W "| $($r.lim_id) | $($r.subject) | $v | $($r.unit) | $($r.applies_to) | $($r.plan) | $(Get-Tag $r) |"
  }
  W ''
  #  izohlar (notes) bor qatorlar
  $withNotes = @($mr | Where-Object { $_.notes -and $_.notes.Trim() -ne '' })
  if ($withNotes.Count -gt 0) {
    W '**Izohlar:**'
    foreach ($r in $withNotes) { W "- **$($r.lim_id):** $($r.notes)" }
    W ''
  }
  W "**Toʻliq tushuntirish:** modul **$m**"
  W ''
  W '---'
  W ''
}

# ---------- E1 ----------
if ($e1Rows.Count -gt 0) {
  $id = NextId
  W "### $id · Ilovada kuzatilgan chegaralar (E1, $($e1Rows.Count) ta)"
  W ''
  W 'Bu qiymatlar **hujjatda emas**, balki Telegram Desktop 7.4.6 x64 interfeysida'
  W 'koʻrilgan. Shuning uchun ular **platformaga va versiyaga** bogʻliq.'
  W ''
  W '| LIM | Nima | Qiymat | Platforma | Dalil | Izoh |'
  W '|---|---|---|---|---|---|'
  foreach ($r in $e1Rows) {
    W "| $($r.lim_id) | $($r.subject) | $($r.value) $($r.unit) | $($r.platform) | $(Get-Tag $r) | $($r.notes) |"
  }
  W ''
  W '**Ogohlantirish:** E1 qiymat ilova yangilanganda **eskirishi** mumkin; registrda'
  W '`accessed_on` sanasi shu uchun saqlanadi.'
  W ''
  W '---'
  W ''
}

# ---------- E6 ----------
if ($e6Rows.Count -gt 0) {
  $id = NextId
  W "### $id · Eskirgan hujjatdan olingan chegara (E6, $($e6Rows.Count) ta)"
  W ''
  W '| LIM | Nima | Qiymat | Dalil | Izoh |'
  W '|---|---|---|---|---|'
  foreach ($r in $e6Rows) {
    W "| $($r.lim_id) | $($r.subject) | $($r.value) $($r.unit) | $(Get-Tag $r) | $($r.notes) |"
  }
  W ''
  W 'E6 — **amaldagi** hujjatda takrorlanmagan qiymat. U tarixiy ma@TU@lumot sifatida'
  W 'saqlanadi va **joriy xatti-harakat** uchun asos boʻlmaydi (section 5.1).'
  W ''
  W '---'
  W ''
}

# ---------- yangilash tartibi ----------
$id = NextId
W "### $id · Registr qanday yangilanadi"
W ''
W '1. Yangi chegara **manba bilan** topiladi (rasmiy hujjat yoki ilovada kuzatish).'
W '2. `ASSETS/limits.csv` ga yangi qator qoʻshiladi: `lim_id` ketma-ket, `src_id`'
W '   `sources.csv` da roʻyxatdan oʻtgan boʻlishi shart (QA **Q4**).'
W '3. Uy modulida karta yoziladi yoki mavjud karta kengaytiriladi.'
W '4. Shu skript qayta ishga tushiriladi — bu fayl yangilanadi.'
W '5. `assemble_final.ps1` `FINAL/TELEGRAM_LIMITS_REFERENCE.md` ni qayta yozadi.'
W '6. `qa_check.ps1` ishga tushiriladi (Q4 va Q5 registr muvofiqligini tekshiradi).'
W ''
W '**Bogʻliq:** M49 (tekshirish va debug), M21 (API xatolari), M24 (chegaraga yetganda'
W 'qanday xato chiqadi)'
W ''
W '---'
W ''

# ---------- qoplama ----------
W '## Qoplama (section 15)'
W ''
W 'Account Limits → M25-004 va akkaunt kategoriyasi · Group/Channel Limits → guruh va'
W 'kanal kategoriyalari · File Size Limits → fayllar kategoriyasi · Message Limits →'
W 'xabarlar va nosozlik kategoriyalari · Rate Limits → M24 (`FLOOD_WAIT`, `SLOWMODE_WAIT`)'
W 'va qidiruv kategoriyasi · Premium Limits → M25-004 (`premium`) · Business Limits →'
W 'M25-004 (`business`) · Bot Limits → botlar va Mini Apps kategoriyalari ·'
W 'Server-side Config → M25-003 · Platform-specific Limits → M25 E1 kartasi ·'
W 'Deprecated Limits → M25 E6 kartasi · Registry Maintenance → oxirgi karta.'
W ''
W "**Jami kartalar:** M25-001 … M25-$('{0:d3}' -f $n)"
W ''
W "**Qayd:** bu fayl `generate_limits_module.ps1` tomonidan $today kuni generatsiya"
W 'qilindi. Qoʻlda tahrirlanmaydi.'

#  H9: eski nusxani arxivlash
if (Test-Path $out) {
  $arch = Join-Path $root ('_ARCHIVE\m25_features_' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.md')
  $null = New-Item -ItemType Directory -Force -Path (Split-Path $arch)
  Copy-Item -LiteralPath $out -Destination $arch -Force
}

#  PowerShell 5.1 U+2019 ni qoʻshtirnoq sifatida qabul qiladi -> matnda joker ishlatiladi
$text = $sb.ToString().Replace("@TU@", [string][char]0x2019)
$enc = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($out, $text, $enc)

if ($unlisted.Count -gt 0) {
  Write-Warning ("catOrder da nomi yoq modullar umumiy nom bilan berildi: {0}" -f ($unlisted -join ", "))
}
Write-Output ("generatsiya tugadi: {0}" -f $out)
Write-Output ("  limitlar: {0} · kartalar: {1} · manbalar: {2}" -f $total, $n, $srcIds.Count)
