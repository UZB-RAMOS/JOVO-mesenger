<#
  qa_check.ps1 - MASTER PROMPT v2.0, section 11.1 (Q1-Q12) quality gate runner.
  READ-ONLY: this script never writes into the project it checks.

  Usage:
    .\qa_check.ps1 -ProjectRoot "C:\path\to\Telegram_ULTIMATE_ENCYCLOPEDIA"
    .\qa_check.ps1 -ProjectRoot "..." -Module 11            # bitta modul
    .\qa_check.ps1 -ProjectRoot "..." -Orthography classic   # oʻ/gʻ standarti
    .\qa_check.ps1 -ProjectRoot "..." -Csv report.csv        # natijani CSV ga yozish

  Exit code: 0 = FAIL yoq, 1 = kamida bitta FAIL.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$ProjectRoot,
  [ValidateSet('reform', 'classic')][string]$Orthography = 'reform',
  [string]$Module = '',
  [string]$Csv = '',
  [switch]$Quiet
)

$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath $ProjectRoot)) { throw "ProjectRoot topilmadi: $ProjectRoot" }
$root = (Resolve-Path -LiteralPath $ProjectRoot).Path

$STANDARD = @('guide.md', 'features.md', 'practical_examples.md', 'quiz.md', 'references.md', 'checklist.md')
$results = New-Object System.Collections.ArrayList

function Add-Result {
  param([string]$Check, [string]$Scope, [string]$Status, [int]$Count, [string]$Detail)
  $null = $results.Add([pscustomobject]@{
      Check  = $Check; Scope = $Scope; Status = $Status; Count = $Count; Detail = $Detail
    })
}

function Get-Text {
  param([string]$Path)
  if (-not (Test-Path -LiteralPath $Path)) { return '' }
  return [System.IO.File]::ReadAllText($Path)
}

# --- modul papkalari -------------------------------------------------------
$moduleDirs = Get-ChildItem -LiteralPath $root -Directory |
  Where-Object { $_.Name -match '^\d{2}_' } | Sort-Object Name
if ($Module -ne '') {
  $mm = $Module.PadLeft(2, '0')
  $moduleDirs = $moduleDirs | Where-Object { $_.Name -like "$mm`_*" }
  if (-not $moduleDirs) { throw "Modul topilmadi: $Module" }
}

# skeleton (PENDING) modullarni ajratamiz - ular hali DONE emas
$skeleton = @(); $active = @()
foreach ($d in $moduleDirs) {
  $g = Get-Text (Join-Path $d.FullName 'guide.md')
  if ($g -match 'Status:\s*PENDING' -or $g.Length -lt 400) { $skeleton += $d } else { $active += $d }
}
Add-Result 'INFO' 'project' 'INFO' $moduleDirs.Count "modul papkasi: $($moduleDirs.Count) · toldirilgan: $($active.Count) · skeleton(PENDING): $($skeleton.Count)"

# --- registrlar ------------------------------------------------------------
$assets = Join-Path $root 'ASSETS'
function Import-Registry { param([string]$Name)
  $p = Join-Path $assets $Name
  if (Test-Path -LiteralPath $p) { return @(Import-Csv -LiteralPath $p) }
  return @()
}
$srcRows = Import-Registry 'sources.csv'
$limRows = Import-Registry 'limits.csv'
$imgRows = Import-Registry 'image_sources.csv'
$srcIds = @($srcRows | ForEach-Object { $_.src_id })
$limIds = @($limRows | ForEach-Object { $_.lim_id })
$imgIds = @($imgRows | ForEach-Object { $_.img_id })

# tekshiriladigan md fayllar (public-safe doira)
$publicDirs = @()
$publicDirs += $moduleDirs.FullName
foreach ($n in @('ASSETS', 'FINAL', '_SYSTEM')) {
  $p = Join-Path $root $n; if (Test-Path -LiteralPath $p) { $publicDirs += $p }
}
$publicMd = @()
foreach ($d in $publicDirs) {
  $publicMd += Get-ChildItem -LiteralPath $d -Recurse -File -Filter *.md -ErrorAction SilentlyContinue
}
#  shablonlar namuna id lar bilan keladi -> tekshiruvdan chiqariladi
$publicMd = $publicMd | Where-Object { $_.FullName -notlike '*\_SYSTEM\templates\*' } | Sort-Object FullName -Unique

# ===== Q1: standart fayllar mavjud va bosh emas =============================
$q1Fail = @()
foreach ($d in $moduleDirs) {
  foreach ($f in $STANDARD) {
    $p = Join-Path $d.FullName $f
    if (-not (Test-Path -LiteralPath $p)) { $q1Fail += "$($d.Name)/$f (yoq)"; continue }
    if ((Get-Item -LiteralPath $p).Length -lt 40) { $q1Fail += "$($d.Name)/$f (bosh)" }
  }
}
if ($q1Fail.Count -eq 0) { Add-Result 'Q1 standart fayllar' 'all modules' 'PASS' 0 'barcha 6 fayl mavjud' }
else { Add-Result 'Q1 standart fayllar' 'all modules' 'FAIL' $q1Fail.Count (($q1Fail | Select-Object -First 8) -join '; ') }

# ===== Q2: seed qoplamasi (qolda) ===========================================
Add-Result 'Q2 seed qoplamasi' 'all modules' 'MANUAL' $skeleton.Count 'seedlar MASTER_PROMPT section 15 bilan qolda solishtiriladi; skeleton modullarda hali qoplama yoq'

# ===== Q3: dalil teglari ====================================================
$q3Warn = @(); $q3Fail = @()
foreach ($d in $active) {
  $p = Join-Path $d.FullName 'features.md'
  $txt = Get-Text $p
  if ($txt -eq '') { continue }
  $tags = [regex]::Matches($txt, '\[E[1-6](\|[A-Z]{3}-\d+)?[^\]]*\]').Count
  if ($tags -eq 0) { $q3Fail += "$($d.Name)/features.md (0 teg)"; continue }
  # E5 faqat NOT VERIFIED yonida bolishi kerak
  foreach ($line in ($txt -split "`r?`n")) {
    if ($line -match 'E5' -and $line -notmatch 'NOT VERIFIED') { $q3Warn += "$($d.Name): E5 NOT VERIFIED siz" ; break }
  }
}
if ($q3Fail.Count -gt 0) { Add-Result 'Q3 dalil teglari' 'features.md' 'FAIL' $q3Fail.Count ($q3Fail -join '; ') }
elseif ($q3Warn.Count -gt 0) { Add-Result 'Q3 dalil teglari' 'features.md' 'WARN' $q3Warn.Count (($q3Warn | Select-Object -Unique) -join '; ') }
else { Add-Result 'Q3 dalil teglari' 'features.md' 'PASS' 0 'har bir toldirilgan modulda [E#] teglari bor, qoralama E5 yoq' }

# ===== Q4: SRC/LIM/IMG havolalari registrda bor =============================
$missingRefs = @()
foreach ($f in $publicMd) {
  $txt = Get-Text $f.FullName
  foreach ($m in [regex]::Matches($txt, '\b(SRC|LIM|IMG)-\d+\b')) {
    $id = $m.Value
    $ok = $false
    if ($id -like 'SRC-*') { $ok = $srcIds -contains $id }
    elseif ($id -like 'LIM-*') { $ok = $limIds -contains $id }
    else { $ok = $imgIds -contains $id }
    if (-not $ok) { $missingRefs += "$($f.Name): $id" }
  }
}
$missingRefs = $missingRefs | Select-Object -Unique
if ($missingRefs.Count -eq 0) { Add-Result 'Q4 registr havolalari' 'public md' 'PASS' 0 'barcha SRC/LIM/IMG id registrda topildi' }
else { Add-Result 'Q4 registr havolalari' 'public md' 'FAIL' $missingRefs.Count (($missingRefs | Select-Object -First 10) -join '; ') }

# ===== Q5: URL lar sources.csv da ===========================================
$srcUrls = @($srcRows | ForEach-Object { $_.url })
$unregUrls = @()
foreach ($f in $publicMd) {
  if ($f.FullName -like "*\_SYSTEM\*") { continue }
  #  kod ichidagi URL lar - bu misollar (deep link shakllari), manba emas
  $txt = [regex]::Replace((Get-Text $f.FullName), '`[^`]*`', ' ')
  $txt = [regex]::Replace($txt, '(?s)```.*?```', ' ')
  foreach ($m in [regex]::Matches($txt, 'https?://[^\s\)\]>`"'']+')) {
    $u = [regex]::Replace($m.Value, '[\.,;·]+$', '')
    $hit = $false
    foreach ($su in $srcUrls) { if ($su -and ($u -eq $su -or $u.StartsWith($su))) { $hit = $true; break } }
    if (-not $hit) { $unregUrls += "$($f.Directory.Name)/$($f.Name): $u" }
  }
}
$unregUrls = $unregUrls | Select-Object -Unique
if ($unregUrls.Count -eq 0) { Add-Result 'Q5 URL registratsiyasi' 'public md' 'PASS' 0 'barcha URL sources.csv da' }
else { Add-Result 'Q5 URL registratsiyasi' 'public md' 'WARN' $unregUrls.Count (($unregUrls | Select-Object -First 6) -join '; ') }

# ===== Q6: rasmlar mavjud, registrda va redaksiya DONE ======================
$imgProblems = @()
foreach ($f in $publicMd) {
  $txt = Get-Text $f.FullName
  foreach ($m in [regex]::Matches($txt, '!\[[^\]]*\]\(([^)]+)\)')) {
    $rel = $m.Groups[1].Value
    if ($rel -match '^https?://') { continue }
    $abs = Join-Path $f.Directory.FullName $rel
    if (-not (Test-Path -LiteralPath $abs)) { $imgProblems += "$($f.Name): fayl yoq $rel"; continue }
    $name = Split-Path $rel -Leaf
    $row = $imgRows | Where-Object { $_.file -eq $name } | Select-Object -First 1
    if (-not $row) { $imgProblems += "$($f.Name): registrda yoq $name" }
    elseif ($row.redaction_status -ne 'DONE') { $imgProblems += "$name redaction_status=$($row.redaction_status)" }
  }
}
if ($imgProblems.Count -eq 0) { Add-Result 'Q6 rasmlar' 'public md' 'PASS' $imgRows.Count "havola qilingan rasmlar butun · registrda $($imgRows.Count) yozuv" }
else { Add-Result 'Q6 rasmlar' 'public md' 'FAIL' $imgProblems.Count (($imgProblems | Select-Object -First 8) -join '; ') }

# ===== Q7: placeholderlar ===================================================
$ph = @()
foreach ($f in $publicMd) {
  if ($f.FullName -like "*\_SYSTEM\templates\*") { continue }
  $ln = 0
  foreach ($line in ((Get-Text $f.FullName) -split "`r?`n")) {
    $ln++
    if ($line -match 'Q7') { continue }   # Q7 qoidasining ozini sanamaymiz
    foreach ($m in [regex]::Matches($line, '\b(TODO|TBD|lorem|XXX)\b|\?\?\?')) {
      $ph += "$($f.Directory.Name)/$($f.Name):$ln $($m.Value)"
    }
  }
}
$ph = $ph | Select-Object -Unique
if ($ph.Count -eq 0) { Add-Result 'Q7 placeholderlar' 'public md' 'PASS' 0 'TODO/TBD/lorem/XXX/??? yoq' }
else { Add-Result 'Q7 placeholderlar' 'public md' 'FAIL' $ph.Count (($ph | Select-Object -First 8) -join '; ') }

# ===== Q8: imlo va yozuv tizimi =============================================
$orthHits = @(); $cyr = @(); $mojibake = @(); $camel = @()
if ($Orthography -eq 'classic') { $badApo = "o'|g'|o\u2018|g\u2018" } else { $badApo = "o'|g'|o\u2018|g\u2018|o\u02bb|g\u02bb" }
foreach ($f in $publicMd) {
  $txt = Get-Text $f.FullName
  $plain = [regex]::Replace($txt, '`[^`]*`', ' ')           # inline kod himoyalanadi
  $plain = [regex]::Replace($plain, '(?s)```.*?```', ' ')   # kod bloklari himoyalanadi
  $n1 = [regex]::Matches($plain, $badApo).Count
  if ($n1 -gt 0) { $orthHits += "$($f.Directory.Name)/$($f.Name):$n1" }
  $n2 = [regex]::Matches($txt, '[\u0400-\u04FF]').Count
  if ($n2 -gt 0) { $cyr += "$($f.Directory.Name)/$($f.Name):$n2" }
  $n3 = [regex]::Matches($txt, '\u00c3[\u0080-\u00bf]|\u00c2[\u0080-\u00bf]').Count
  if ($n3 -gt 0) { $mojibake += "$($f.Name):$n3" }
  # proper-noun allowlist (macOS, iOS, ...) registr artefakti emas
  $plainC = [regex]::Replace($plain, '\b(macOS|iOS|iPadOS|tvOS|watchOS|iPhone|iPad|eSIM|initData|mTLS|gRPC|OAuth|IPv4|IPv6)\b', ' ')
  $n4 = [regex]::Matches($plainC, '\b[a-z]+[A-Z]{2,}').Count
  if ($n4 -gt 0) { $camel += "$($f.Name):$n4" }
}
$q8 = @()
if ($orthHits.Count) { $q8 += "eski apostrof: $($orthHits -join ' ')" }
if ($cyr.Count) { $q8 += "kirill: $($cyr -join ' ')" }
if ($mojibake.Count) { $q8 += "mojibake: $($mojibake -join ' ')" }
if ($camel.Count) { $q8 += "registr artefakti: $($camel -join ' ')" }
if ($q8.Count -eq 0) { Add-Result "Q8 imlo ($Orthography)" 'public md' 'PASS' 0 'apostrof/kirill/mojibake/registr toza' }
else { Add-Result "Q8 imlo ($Orthography)" 'public md' 'FAIL' ($orthHits.Count + $cyr.Count + $mojibake.Count + $camel.Count) ($q8 -join ' | ') }

# ===== Q9: sir va PII skaneri ===============================================
$patterns = [ordered]@{
  'bot token'   = '\b\d{6,12}:[A-Za-z0-9_-]{30,}\b'
  'telefon'     = '\+998[\s\-]?\d{2}[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}|\+\d{1,3}\s?\(?\d{2,3}\)?[\s\-]\d{3}[\s\-]\d{2}[\s\-]\d{2}'
  'email'       = '\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b'
  'IPv4'        = '\b(?:\d{1,3}\.){3}\d{1,3}\b'
  'tdata'       = '(?i)\btdata\b'
  'api_hash'    = '(?i)\bapi_hash\s*[=:]\s*[A-Za-z0-9]{8,}'
  'session str' = '(?i)\bsession_string\s*[=:]\s*\S{20,}'
}
#  rasmiy va namunaviy manzillar PII emas
$allowEmail = '(?i)(example\.com|example\.org|placeholder|<[A-Z_]+>|noreply@|@telegram\.org|@jovo\.local)'
$scanFiles = @()
foreach ($d in $publicDirs) { $scanFiles += Get-ChildItem -LiteralPath $d -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -match '^\.(md|csv|ts|js|py|json|example|ps1|txt)$' } }
#  skanerning ozi namunalarni saqlaydi -> _SYSTEM/tools skanlanmaydi
$scanFiles = $scanFiles | Where-Object { $_.FullName -notlike '*\_SYSTEM\tools\*' }
$versionCtx = '(?i)version|build|\bv\d|telegram desktop|node|prisma|npm|^\s*\|?\s*LIM-'
$hits = @()
foreach ($f in ($scanFiles | Sort-Object FullName -Unique)) {
  $ln = 0
  foreach ($line in ((Get-Text $f.FullName) -split "`r?`n")) {
    $ln++
    foreach ($k in $patterns.Keys) {
      foreach ($m in [regex]::Matches($line, $patterns[$k])) {
        $v = $m.Value
        if ($k -eq 'email' -and $v -match $allowEmail) { continue }
        if ($k -eq 'tdata' -and $f.Extension -ne '.csv') { continue }   # tdata haqida YOZISH ruxsat (M19/M39), qiymat sifatida yoq
        #  IPv4 faqat IP kontekstida belgilanadi: aks holda bu versiya raqami (7.4.6.0) boladi
        if ($k -eq 'IPv4' -and ($line -match $versionCtx -or $line -notmatch '(?i)\bip\b|ip-manzil|address|manzili|seans|session|login')) { continue }
        $hits += "$($f.Directory.Name)/$($f.Name):$ln $k"
      }
    }
  }
}
$hits = $hits | Select-Object -Unique
if ($hits.Count -eq 0) { Add-Result 'Q9 sir/PII skaneri' 'public-safe' 'PASS' 0 'token/telefon/email/IP/api_hash topilmadi' }
else { Add-Result 'Q9 sir/PII skaneri' 'public-safe' 'FAIL' $hits.Count (($hits | Select-Object -First 10) -join '; ') }

# ===== Q10: nisbiy havolalar ================================================
$badLinks = @()
foreach ($f in $publicMd) {
  $txt = Get-Text $f.FullName
  foreach ($m in [regex]::Matches($txt, '(?<!!)\[[^\]]+\]\(([^)]+)\)')) {
    $t = $m.Groups[1].Value
    if ($t -match '^(https?:|mailto:|tg:|#)') { continue }
    $target = ($t -split '#')[0]
    if ($target -eq '') { continue }
    $abs = Join-Path $f.Directory.FullName $target
    if (-not (Test-Path -LiteralPath $abs)) { $badLinks += "$($f.Directory.Name)/$($f.Name) -> $target" }
  }
}
if ($badLinks.Count -eq 0) { Add-Result 'Q10 nisbiy havolalar' 'public md' 'PASS' 0 'barcha nisbiy havolalar yechildi' }
else { Add-Result 'Q10 nisbiy havolalar' 'public md' 'FAIL' $badLinks.Count (($badLinks | Select-Object -First 8) -join '; ') }

# ===== Q11: kod bloklari muvozanati =========================================
$unbal = @()
foreach ($f in $publicMd) {
  $n = ([regex]::Matches((Get-Text $f.FullName), '(?m)^\s*```')).Count
  if ($n % 2 -ne 0) { $unbal += "$($f.Directory.Name)/$($f.Name)" }
}
if ($unbal.Count -eq 0) { Add-Result 'Q11 kod bloklari' 'public md' 'PASS' 0 'ochilgan/yopilgan ``` juft' }
else { Add-Result 'Q11 kod bloklari' 'public md' 'FAIL' $unbal.Count ($unbal -join '; ') }

# ===== Q12: test (>=8 savol + kalit) ========================================
$q12 = @()
foreach ($d in $active) {
  $txt = Get-Text (Join-Path $d.FullName 'quiz.md')
  $qn = ([regex]::Matches($txt, '(?m)^\s*(\d+[\.\)]|\*\*\d+)')).Count
  $hasKey = ($txt -match '(?i)javob|kalit|answer')
  if ($qn -lt 8 -or -not $hasKey) { $q12 += "$($d.Name): savol=$qn kalit=$hasKey" }
}
if ($q12.Count -eq 0) { Add-Result 'Q12 test va kalit' 'quiz.md' 'PASS' $active.Count 'har bir toldirilgan modulda >=8 savol va javob kaliti bor' }
else { Add-Result 'Q12 test va kalit' 'quiz.md' 'FAIL' $q12.Count ($q12 -join '; ') }

# ===== hisobot ==============================================================
if (-not $Quiet) {
  Write-Output ''
  Write-Output "QA CHECK - $root"
  Write-Output ("imlo standarti: {0} · sana: {1}" -f $Orthography, (Get-Date).ToString('yyyy-MM-dd HH:mm'))
  Write-Output ''
  $results | Format-Table -AutoSize -Wrap | Out-String -Width 200 | Write-Output
  $fails = @($results | Where-Object { $_.Status -eq 'FAIL' })
  $warns = @($results | Where-Object { $_.Status -eq 'WARN' })
  Write-Output ("XULOSA: FAIL={0} WARN={1} MANUAL={2} PASS={3}" -f $fails.Count, $warns.Count,
    @($results | Where-Object { $_.Status -eq 'MANUAL' }).Count,
    @($results | Where-Object { $_.Status -eq 'PASS' }).Count)
}
if ($Csv -ne '') { $results | Export-Csv -LiteralPath $Csv -NoTypeInformation -Encoding UTF8 }
if (@($results | Where-Object { $_.Status -eq 'FAIL' }).Count -gt 0) { exit 1 } else { exit 0 }
