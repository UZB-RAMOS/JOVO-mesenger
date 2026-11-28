<#
  assemble_final.ps1 - MASTER PROMPT v2.0, section 16: FINAL/ hujjatlarini GENERATSIYA qilish.
  Hech narsa qolda kochirilmaydi: hamma narsa modul fayllari va ASSETS registrlaridan yigiladi.

  Xavfsizlik:
   * H9 - mavjud FINAL fayllari ustiga yozilmaydi; avval _ARCHIVE/final_<timestamp>/ ga kochiriladi.
   * section 8.4 - REPORTS/ ichidagi MAXFIY fayllar (environment, ap_inventory,
     recommended_configuration) FINAL ga QOSHILMAYDI.
   * Yozishdan oldin har bir generatsiya qilingan fayl Q9 (sir/PII) namunalari bilan tekshiriladi.

  Usage:
    .\assemble_final.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA"
    .\assemble_final.ps1 -ProjectRoot "..." -WhatIf     # faqat nima yaratilishini korsatadi
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$ProjectRoot,
  [switch]$WhatIf,
  [switch]$IncludeSkeletons
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $ProjectRoot).Path
$final = Join-Path $root 'FINAL'
$assets = Join-Path $root 'ASSETS'
$reports = Join-Path $root 'REPORTS'
$stamp = (Get-Date).ToString('yyyy-MM-dd')
$now = (Get-Date).ToString('yyyy-MM-dd HH:mm')

$fence = [string]([char]96) * 3   # markdown kod chizigi (```)
#  qattiq blok (Q9): token va telefon raqami
$PII_HARD = @(
  '\b\d{6,12}:[A-Za-z0-9_-]{30,}\b',
  '\+998[\s\-]?\d{2}[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}'
)
#  ogohlantirish: IP ga oxshash qator (versiya raqamlari bundan mustasno)
$PII_SOFT = @('\b(?:\d{1,3}\.){3}\d{1,3}\b')
$VERSION_CTX = '(?i)version|build|\bv\d|telegram desktop|10\.0\.|prompt_version'

$moduleDirs = Get-ChildItem -LiteralPath $root -Directory | Where-Object { $_.Name -match '^\d{2}_' } | Sort-Object Name
if (-not $moduleDirs) { throw "Modul papkalari topilmadi: $root" }

function Read-File { param([string]$p)
  if (Test-Path -LiteralPath $p) { return [System.IO.File]::ReadAllText($p) }
  return ''
}
function Get-Dir { param([int]$n)
  $mm = ([string]$n).PadLeft(2, '0')
  return ($moduleDirs | Where-Object { $_.Name -like "$mm`_*" } | Select-Object -First 1)
}
function Is-Skeleton { param($dir)
  $g = Read-File (Join-Path $dir.FullName 'guide.md')
  return ($g -match 'Status:\s*PENDING' -or $g.Length -lt 400)
}
function Demote-Headings { param([string]$txt)
  # modul sarlavhalarini bir pog'ona pastga tushiramiz (yigma hujjatda tuzilma buzilmasin)
  return [regex]::Replace($txt, '(?m)^(#{1,5})\s', '#$1 ')
}
function Get-ModuleText { param($dir, [string[]]$Files)
  $sb = New-Object System.Text.StringBuilder
  foreach ($f in $Files) {
    $t = Read-File (Join-Path $dir.FullName $f)
    if ($t.Trim() -eq '') { continue }
    #  FINAL/ ichidan qaralganda barcha nisbiy yoʻllar (screenshots/, examples/,
    #  workflows/, solutions/, qoʻshni .md fayllar) buzilmasligi uchun qayta yoziladi.
    #  Tashqi URL, oʻsha sahifadagi langar va allaqachon nisbiy ../ yoʻllar tegilmaydi.
    $t = $t -replace '\]\((?!https?:|#|/|\.\./|mailto:)', "](../$($dir.Name)/"
    $null = $sb.AppendLine("### [$f]").AppendLine()
    $null = $sb.AppendLine((Demote-Headings $t)).AppendLine()
  }
  return $sb.ToString()
}
function Get-Title { param($dir)
  $g = Read-File (Join-Path $dir.FullName 'guide.md')
  $m = [regex]::Match($g, '(?m)^#\s+(.+)$')
  if ($m.Success) { return $m.Groups[1].Value.Trim() }
  return $dir.Name
}
function Header { param([string]$Title, [string]$Built)
  return @"
# $Title

> **GENERATSIYA QILINGAN FAYL — qolda tahrirlamang.**
> Manba: $Built
> Yigilgan: $now · Loyiha: Telegram ULTIMATE ENCYCLOPEDIA (MASTER PROMPT v2.0, section 16)
> Toldirilmagan (PENDING) modullar bu yerda "skelet" deb belgilanadi va mazmun hisoblanmaydi.

"@
}

$generated = @{}

# ---------- 1. registrlardan generatsiya ------------------------------------
function Csv-ToTable { param([string]$Path, [string[]]$Cols)
  if (-not (Test-Path -LiteralPath $Path)) { return "_Registr fayli yoq: $(Split-Path $Path -Leaf)_`n" }
  $rows = @(Import-Csv -LiteralPath $Path)
  if ($rows.Count -eq 0) { return "_Registr bosh: $(Split-Path $Path -Leaf) — hali yozuv yoq._`n" }
  if (-not $Cols) { $Cols = $rows[0].PSObject.Properties.Name }
  $sb = New-Object System.Text.StringBuilder
  $null = $sb.AppendLine('| ' + ($Cols -join ' | ') + ' |')
  $null = $sb.AppendLine('|' + (($Cols | ForEach-Object { '---' }) -join '|') + '|')
  foreach ($r in $rows) {
    $cells = foreach ($c in $Cols) { ([string]$r.$c) -replace '\|', '\|' }
    $null = $sb.AppendLine('| ' + ($cells -join ' | ') + ' |')
  }
  $null = $sb.AppendLine()
  $null = $sb.AppendLine("_Jami yozuv: $($rows.Count)_")
  return $sb.ToString()
}

#  O-10 / VR-048: izohdagi "hujjatdagi standart: N" qiymati alohida ustun sifatida
#  chiqariladi. Bu JONLI server qiymati emas - api/config dagi standart (default).
$limRows = @(Import-Csv -LiteralPath (Join-Path $assets 'limits.csv') -Encoding UTF8)
$limSb = New-Object System.Text.StringBuilder
$null = $limSb.AppendLine('| lim_id | subject | value | standart (SRC-087) | unit | applies_to | plan | platform | src_id | accessed_on | evidence | module |')
$null = $limSb.AppendLine('|---|---|---|---|---|---|---|---|---|---|---|---|')
foreach ($lr in $limRows) {
  $std = ''
  if ($lr.notes -match 'hujjatdagi standart(?:\s+qiymat)?:\s*([^;(]+)') { $std = $matches[1].Trim() }
  elseif ($lr.notes -match 'TOPILMADI') { $std = 'topilmadi' }
  $null = $limSb.AppendLine("| $($lr.lim_id) | $($lr.subject) | $($lr.value) | $std | $($lr.unit) | $($lr.applies_to) | $($lr.plan) | $($lr.platform) | $($lr.src_id) | $($lr.accessed_on) | $($lr.evidence) | $($lr.module) |")
}

$generated['TELEGRAM_LIMITS_REFERENCE.md'] = (Header 'Telegram limitlari — malumotnoma' 'ASSETS/limits.csv') +
"Har bir son registrdan keladi: manba (src_id), olingan sana va dalil darajasi bilan. 30 kundan oshgan sonlar Stage 3 da qayta tekshiriladi (section 5.6).`n`n" +
"**standart (SRC-087)** ustuni - api/config sahifasidagi STANDART (default) qiymat. U jonli server qiymati EMAS va narx kafolati emas (VR-046, VR-048).`n`n" +
$limSb.ToString()

$generated['TELEGRAM_SHORTCUTS_REFERENCE.md'] = (Header 'Telegram Desktop klaviatura qisqartmalari' 'ASSETS/shortcuts.csv') +
"Uy moduli: M19 (section 15.0 egalik xaritasi).`n`n" +
(Csv-ToTable (Join-Path $assets 'shortcuts.csv') $null)

$generated['TELEGRAM_OFFICIAL_SOURCES.md'] = (Header 'Rasmiy manbalar registri' 'ASSETS/sources.csv') +
"Tier A = telegram.org / core.telegram.org va rasmiy repozitoriyalar (section 5.4).`n`n" +
(Csv-ToTable (Join-Path $assets 'sources.csv') @('src_id', 'url', 'title', 'publisher', 'tier', 'type', 'accessed_on', 'http_status', 'used_in_modules'))

$generated['TELEGRAM_VISUAL_INDEX.md'] = (Header 'Vizual indeks (skrinshotlar)' 'ASSETS/image_sources.csv') +
"Har bir rasm redaksiya holati va dalil darajasi bilan royxatga olinadi (section 9.5).`n`n" +
(Csv-ToTable (Join-Path $assets 'image_sources.csv') @('img_id', 'file', 'module', 'feature', 'platform', 'source_type', 'app_version', 'date', 'redaction_status', 'verification_status'))

# ASSETS/image_sources.md ham shu registrdan tiklanadi (section 9.5)
$imgIndexMd = "# Image index (generatsiya: $now)`n`n" + (Csv-ToTable (Join-Path $assets 'image_sources.csv') $null)

# ---------- 2. holat matritsasi va TOC --------------------------------------
$statusRows = New-Object System.Text.StringBuilder
$null = $statusRows.AppendLine('| Modul | Nomi | Holat | guide | features | quiz | screenshots |')
$null = $statusRows.AppendLine('|---|---|---|---|---|---|---|')
$doneCount = 0
foreach ($d in $moduleDirs) {
  $sk = Is-Skeleton $d
  if (-not $sk) { $doneCount++ }
  $st = 'DONE (core)'
  if ($sk) { $st = 'PENDING (skelet)' }
  $gs = (Get-Item -LiteralPath (Join-Path $d.FullName 'guide.md') -ErrorAction SilentlyContinue).Length
  $fs = (Get-Item -LiteralPath (Join-Path $d.FullName 'features.md') -ErrorAction SilentlyContinue).Length
  $qz = Read-File (Join-Path $d.FullName 'quiz.md')
  $qn = ([regex]::Matches($qz, '(?m)^\s*(\d+[\.\)]|\*\*\d+)')).Count
  $shots = @(Get-ChildItem -LiteralPath (Join-Path $d.FullName 'screenshots') -File -ErrorAction SilentlyContinue).Count
  $null = $statusRows.AppendLine("| $($d.Name.Substring(0,2)) | $($d.Name.Substring(3)) | $st | $gs B | $fs B | $qn savol | $shots |")
}

$toc = New-Object System.Text.StringBuilder
foreach ($d in $moduleDirs) {
  $sum = ''
  $g = Read-File (Join-Path $d.FullName 'guide.md')
  foreach ($line in ($g -split "`r?`n")) {
    $l = $line.Trim()
    if ($l -eq '' -or $l.StartsWith('#') -or $l.StartsWith('>') -or $l.StartsWith('|') -or $l.StartsWith('-')) { continue }
    $sum = $l; break
  }
  if ($sum -eq '') { $sum = '_(skelet — mazmun hali yozilmagan)_' }
  $null = $toc.AppendLine("### $($d.Name)").AppendLine()
  $null = $toc.AppendLine("**$(Get-Title $d)**").AppendLine()
  $null = $toc.AppendLine($sum).AppendLine()
}

$generated['TELEGRAM_COMPLETE_50_MODULES.md'] = (Header '50 modul — mundarija va holat matritsasi' '50 modul papkasi (guide.md sarlavhalari)') +
"## Holat matritsasi`n`n" + $statusRows.ToString() + "`n**Toldirilgan modul: $doneCount / $($moduleDirs.Count)**`n`n## Modullar`n`n" + $toc.ToString()

# ---------- 3. mavzuli toplamlar --------------------------------------------
$bundles = [ordered]@{
  'TELEGRAM_COMPLETE_ENCYCLOPEDIA.md'            = @{ t = 'Telegram toliq ensiklopediyasi'; m = 1..50 }
  'TELEGRAM_PRIVACY_SECURITY_GUIDE.md'           = @{ t = 'Maxfiylik va xavfsizlik qollanmasi'; m = @(2, 34, 35, 45) }
  'TELEGRAM_SECURITY_REFERENCE.md'               = @{ t = 'Xavfsizlik malumotnomasi'; m = @(2, 34, 35, 45) }
  'TELEGRAM_POWER_USER_GUIDE.md'                 = @{ t = 'Power user qollanmasi'; m = @(23, 50) }
  'TELEGRAM_BOT_DEVELOPMENT_GUIDE.md'            = @{ t = 'Bot ishlab chiqish qollanmasi'; m = @(7, 42) }
  'TELEGRAM_MINI_APPS_GUIDE.md'                  = @{ t = 'Mini Apps qollanmasi'; m = @(8, 43) }
  'TELEGRAM_PREMIUM_BUSINESS_GUIDE.md'           = @{ t = 'Premium va Business qollanmasi'; m = @(10, 11) }
  'TELEGRAM_PAYMENTS_AND_STARS_GUIDE.md'         = @{ t = 'Tolovlar, Stars, sovgalar, reklama, boostlar'; m = @(27, 28, 29, 30, 31) }
  'TELEGRAM_MEDIA_AND_SOCIAL_GUIDE.md'           = @{ t = 'Media va ijtimoiy funksiyalar'; m = @(12, 14, 37, 38) }
  'TELEGRAM_INTERNAL_ARCHITECTURE_GUIDE.md'      = @{ t = 'Ichki arxitektura va tarmoq'; m = @(41, 44) }
  'TELEGRAM_AUTOMATION_AND_INTEGRATIONS.md'      = @{ t = 'Avtomatlashtirish va integratsiyalar'; m = @(47, 49) }
  'TELEGRAM_ADVANCED_TECHNICAL_REFERENCE.md'     = @{ t = 'Ilgor texnik malumotnoma'; m = @(21, 41, 42, 43, 44, 48) }
  'TELEGRAM_API_REFERENCE.md'                    = @{ t = 'API malumotnomasi'; m = @(21, 41, 42, 43, 44, 48) }
  'TELEGRAM_WEB_COMPLETE_GUIDE.md'               = @{ t = 'Telegram Web qollanmasi'; m = @(20) }
}
foreach ($name in $bundles.Keys) {
  $spec = $bundles[$name]
  $sb = New-Object System.Text.StringBuilder
  $incl = @(); $skip = @()
  foreach ($n in $spec.m) {
    $d = Get-Dir $n
    if (-not $d) { continue }
    if ((Is-Skeleton $d) -and -not $IncludeSkeletons) { $skip += $d.Name; continue }
    $incl += $d.Name
    $null = $sb.AppendLine("## $($d.Name) — $(Get-Title $d)").AppendLine()
    $null = $sb.AppendLine((Get-ModuleText $d @('guide.md', 'features.md', 'practical_examples.md', 'quiz.md', 'references.md')))
    $null = $sb.AppendLine('---').AppendLine()
  }
  $head = (Header $spec.t ("modullar: " + (($spec.m | ForEach-Object { 'M' + ([string]$_).PadLeft(2, '0') }) -join ', ')))
  if ($skip.Count -gt 0) { $head += "> **Qoshilmagan (hali skelet):** $($skip -join ', ')`n`n" }
  if ($incl.Count -eq 0) { $head += "> Bu toplam uchun toldirilgan modul yoq — Stage 2 tugagach qayta generatsiya qiling.`n`n" }
  $generated[$name] = $head + $sb.ToString()
}

# ---------- 4. platforma qollanmalari ---------------------------------------
$platforms = [ordered]@{
  'TELEGRAM_WINDOWS_COMPLETE_GUIDE.md' = 'Windows'
  'TELEGRAM_ANDROID_COMPLETE_GUIDE.md' = 'Android'
  'TELEGRAM_IOS_COMPLETE_GUIDE.md'     = 'iOS'
}
foreach ($name in $platforms.Keys) {
  $plat = $platforms[$name]
  $sb = New-Object System.Text.StringBuilder
  foreach ($d in $moduleDirs) {
    if (Is-Skeleton $d) { continue }
    $txt = Read-File (Join-Path $d.FullName 'features.md')
    if ($txt -eq '') { continue }
    $lines = $txt -split "`r?`n"
    $card = ''; $buf = @()
    $out = New-Object System.Text.StringBuilder
    foreach ($l in $lines) {
      if ($l -match '^###\s') {
        if ($card -ne '' -and $buf.Count -gt 0) { $null = $out.AppendLine("**$card**").AppendLine(); foreach ($b in $buf) { $null = $out.AppendLine($b) }; $null = $out.AppendLine() }
        $card = $l -replace '^###\s*', ''; $buf = @()
        continue
      }
      if ($l -match [regex]::Escape($plat)) {
        #  barcha nisbiy yoʻllar FINAL/ dan koʻrinadigan boʻlsin (yuqoridagi qoida bilan bir xil)
        $line = $l.Trim() -replace '\]\((?!https?:|#|/|\.\./|mailto:)', "](../$($d.Name)/"
        $buf += $line
      }
    }
    if ($card -ne '' -and $buf.Count -gt 0) { $null = $out.AppendLine("**$card**").AppendLine(); foreach ($b in $buf) { $null = $out.AppendLine($b) }; $null = $out.AppendLine() }
    if ($out.Length -gt 0) {
      $null = $sb.AppendLine("## $($d.Name) — $(Get-Title $d)").AppendLine()
      $null = $sb.AppendLine($out.ToString())
    }
  }
  $body = $sb.ToString()
  if ($body.Trim() -eq '') { $body = "_Hali bu platforma uchun qatorlar yoq (NOT VERIFIED)._`n" }
  $generated[$name] = (Header "Telegram — $plat qollanmasi" "barcha toldirilgan modullarning features.md fayllari ($plat ustuni/qatorlari)") +
  "> Bu fayl avtomatik ajratma: har bir kartadan **$plat** soz uchragan qatorlar olinadi. Toliq karta uchun modulga qarang.`n`n" + $body
}

# ---------- 5. checklist / progress / final hisobot -------------------------
$sbC = New-Object System.Text.StringBuilder
foreach ($d in $moduleDirs) {
  $t = Read-File (Join-Path $d.FullName 'checklist.md')
  if ($t.Trim() -eq '') { continue }
  $null = $sbC.AppendLine("## $($d.Name)").AppendLine().AppendLine((Demote-Headings $t)).AppendLine()
}
$generated['TELEGRAM_COMPLETE_CHECKLIST.md'] = (Header 'Toliq checklist (barcha modullar)' '50 modul checklist.md fayllari') + $sbC.ToString()

$progress = Read-File (Join-Path $root 'PROGRESS_CHECKLIST.md')
$stateTxt = Read-File (Join-Path $root 'STATE.md')
$stateFm = ''
$m = [regex]::Match($stateTxt, '(?s)^---(.*?)---')
if ($m.Success) { $stateFm = $m.Groups[1].Value.Trim() }
$generated['TELEGRAM_50_MODULE_PROGRESS_REPORT.md'] = (Header '50 modul — progress hisoboti' 'PROGRESS_CHECKLIST.md + STATE.md (front matter)') +
"## Holat matritsasi`n`n" + $statusRows.ToString() + "`n## PROGRESS_CHECKLIST.md`n`n" + (Demote-Headings $progress) +
"`n## STATE (front matter)`n`n" + $fence + "yaml`n" + $stateFm + "`n" + $fence + "`n"

$ver = Read-File (Join-Path $reports 'verification_report.md')
$miss = Read-File (Join-Path $reports 'missing_features.md')
$generated['TELEGRAM_FINAL_REPORT.md'] = (Header 'Yakuniy hisobot' 'REPORTS/verification_report.md + REPORTS/missing_features.md + holat matritsasi') +
"> Maxfiy fayllar (environment.md, ap_inventory.csv, recommended_configuration.md) bu hisobotga QOSHILMAYDI (section 8.4).`n`n" +
"## Tugallanganlik`n`n**Toldirilgan modul: $doneCount / $($moduleDirs.Count)**`n`n" + $statusRows.ToString() +
"`n## Tekshiruv hisoboti`n`n" + (Demote-Headings $ver) + "`n## Yetishmayotgan / NOT VERIFIED reestri`n`n" + (Demote-Headings $miss)

# ---------- 6. yozish (arxiv + PII tekshiruv) -------------------------------
Write-Output "Generatsiya: $($generated.Count) fayl -> FINAL/ + ASSETS/image_sources.md"
$blocked = @(); $softHits = @()
foreach ($k in $generated.Keys) {
  $ln = 0
  foreach ($line in ($generated[$k] -split "`r?`n")) {
    $ln++
    foreach ($p in $PII_HARD) { if ([regex]::IsMatch($line, $p)) { $blocked += "$k`:$ln (qattiq namuna)" } }
    if ($line -match $VERSION_CTX -or $line -notmatch '(?i)\bip\b|ip-manzil|address|manzili|seans|session|login') { continue }
    foreach ($p in $PII_SOFT) { if ([regex]::IsMatch($line, $p)) { $softHits += "$k`:$ln (IP ga oxshash)" } }
  }
}
if ($softHits.Count -gt 0) {
  Write-Output 'OGOHLANTIRISH (Q9 yumshoq) — qolda korib chiqing:'
  $softHits | Select-Object -First 10 | ForEach-Object { Write-Output "  ? $_" }
}
if ($blocked.Count -gt 0) {
  Write-Output 'TOXTATILDI — generatsiya qilingan matnda sir/PII namunasi topildi (Q9):'
  $blocked | ForEach-Object { Write-Output "  - $_" }
  throw 'Q9 bloklashi: FINAL yozilmadi.'
}

if ($WhatIf) {
  $generated.Keys | Sort-Object | ForEach-Object { Write-Output ("  [WhatIf] FINAL/{0} ({1} belgi)" -f $_, $generated[$_].Length) }
  Write-Output "  [WhatIf] ASSETS/image_sources.md ($($imgIndexMd.Length) belgi)"
  return
}

if (-not (Test-Path -LiteralPath $final)) { New-Item -ItemType Directory -Path $final | Out-Null }
$existing = @(Get-ChildItem -LiteralPath $final -File -ErrorAction SilentlyContinue)
if ($existing.Count -gt 0) {
  $arch = Join-Path (Join-Path $root '_ARCHIVE') ("final_" + (Get-Date).ToString('yyyyMMdd-HHmmss'))
  New-Item -ItemType Directory -Path $arch -Force | Out-Null
  $existing | ForEach-Object { Move-Item -LiteralPath $_.FullName -Destination (Join-Path $arch $_.Name) }
  Write-Output "H9: eski FINAL fayllari arxivlandi -> $arch"
}
$enc = New-Object System.Text.UTF8Encoding($false)
foreach ($k in ($generated.Keys | Sort-Object)) {
  [System.IO.File]::WriteAllText((Join-Path $final $k), $generated[$k], $enc)
  Write-Output ("  yozildi FINAL/{0} ({1} KB)" -f $k, [int]($generated[$k].Length / 1024))
}
$imgMdPath = Join-Path $assets 'image_sources.md'
if (Test-Path -LiteralPath $imgMdPath) {
  $arch2 = Join-Path (Join-Path $root '_ARCHIVE') ("assets_" + (Get-Date).ToString('yyyyMMdd-HHmmss'))
  New-Item -ItemType Directory -Path $arch2 -Force | Out-Null
  Copy-Item -LiteralPath $imgMdPath -Destination (Join-Path $arch2 'image_sources.md')
}
[System.IO.File]::WriteAllText($imgMdPath, $imgIndexMd, $enc)
Write-Output '  yozildi ASSETS/image_sources.md'
Write-Output ''
Write-Output "TUGADI. Keyingi qadam: qa_check.ps1 ni qayta ishga tushiring (section 16: generatsiyadan keyin QA)."
