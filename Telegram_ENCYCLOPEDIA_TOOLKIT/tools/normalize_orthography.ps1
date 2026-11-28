<#
  normalize_orthography.ps1 - MASTER PROMPT v2.0, section 10 imlo standartiga keltirish.
  Islohot alifbosi (o Ö g G s S c C) -> prompt standarti: o' g' (U+02BB), sh, ch, tutuq ' (U+2019).

  Himoyalanadi: inline kod (`...`), kod bloklari (```...```), URL lar, markdown havola maqsadi.
  H9: ozgartirishdan oldin har bir fayl _ARCHIVE/orthography_<timestamp>/ ga nusxalanadi.

  Usage:
    .\normalize_orthography.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA" -WhatIf
    .\normalize_orthography.ps1 -ProjectRoot "C:\...\Telegram_ULTIMATE_ENCYCLOPEDIA"
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$ProjectRoot,
  [switch]$WhatIf,
  [string[]]$Include = @('*.md', '*.csv'),
  [string[]]$ExcludeFile = @('CHANGELOG.md')
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $ProjectRoot).Path
$OQ = [char]0x02BB   # modifier letter turned comma -> o' g'
$TU = [char]0x2019   # right single quotation mark -> tutuq belgisi

function Convert-Segment {
  param([string]$s)
  # 1) o'/g' ning barcha eski shakllari -> U+02BB
  foreach ($bad in @([char]0x2018, [char]0x2019, [char]0x02BC, "'")) {
    $s = $s.Replace("o$bad", "o$OQ").Replace("O$bad", "O$OQ").Replace("g$bad", "g$OQ").Replace("G$bad", "G$OQ")
  }
  # 2) islohot harflari (ikkala argument ham STRING bolishi shart - PS overload)
  $s = $s.Replace([string][char]0x00F6, "o$OQ").Replace([string][char]0x00D6, "O$OQ")   # o -> o'
  $s = $s.Replace([string][char]0x011F, "g$OQ").Replace([string][char]0x011E, "G$OQ")   # g -> g'
  $s = $s.Replace([string][char]0x015F, 'sh').Replace([string][char]0x00E7, 'ch')       # s -> sh, c -> ch
  # bosh harfli S / C: keyingi harf katta bolsa SH/CH, aks holda Sh/Ch
  $s = [regex]::Replace($s, [string][char]0x015E + '(?=[A-Z' + [char]0x00C7 + [char]0x015E + '])', 'SH')
  $s = [regex]::Replace($s, [string][char]0x00C7 + '(?=[A-Z' + [char]0x00C7 + [char]0x015E + '])', 'CH')
  $s = $s.Replace([string][char]0x015E, 'Sh').Replace([string][char]0x00C7, 'Ch')
  # 3) mojibake qoldiqlari
  $s = $s.Replace([string][char]0x0131, 'i').Replace([string][char]0x0130, 'I')         # nuqtasiz i
  $s = $s.Replace("To" + [char]0x00C1 + "liq", "To$($OQ)liq")
  # 4) qolgan tutuq belgilari
  $s = $s.Replace([char]0x02BC, $TU).Replace([char]0x2018, $TU)
  #  tutuq belgisi: harf'harf -> harf'harf (U+2019); inglizcha qisqartmalar bundan mustasno
  $s = [regex]::Replace($s, "(?<=[a-zA-Z])'(?=(?!(s|t|re|ve|ll|d|m)\b)[a-z])", [string]$TU)
  return $s
}

function Convert-Text {
  param([string]$t)
  # kod bloklari va inline kodni ajratib, faqat matn qismini ozgartiramiz
  $pattern = '(?s)(```.*?```|`[^`\r\n]*`|https?://\S+|\]\([^)]*\))'
  $parts = [regex]::Split($t, $pattern)
  $sb = New-Object System.Text.StringBuilder
  foreach ($p in $parts) {
    if ($p -match '^(```|`|https?://|\]\()') { $null = $sb.Append($p) }
    else { $null = $sb.Append((Convert-Segment $p)) }
  }
  return $sb.ToString()
}

$files = @()
foreach ($i in $Include) { $files += Get-ChildItem -LiteralPath $root -Recurse -File -Filter $i -ErrorAction SilentlyContinue }
$files = $files | Where-Object { $_.FullName -notlike '*\_ARCHIVE\*' } |
  Where-Object { $ExcludeFile -notcontains $_.Name } | Sort-Object FullName -Unique

$changed = @(); $enc = New-Object System.Text.UTF8Encoding($false)
$archive = Join-Path (Join-Path $root '_ARCHIVE') ("orthography_" + (Get-Date).ToString('yyyyMMdd-HHmmss'))

foreach ($f in $files) {
  $orig = [System.IO.File]::ReadAllText($f.FullName)
  $new = Convert-Text $orig
  if (-not [string]::Equals($orig, $new, [System.StringComparison]::Ordinal)) {
    $diff = 0
    $max = [Math]::Min($orig.Length, $new.Length)
    for ($i = 0; $i -lt $max; $i++) { if ($orig[$i] -ne $new[$i]) { $diff++ } }
    $rel = $f.FullName.Substring($root.Length + 1)
    $changed += [pscustomobject]@{ File = $rel; Before = $orig.Length; After = $new.Length }
    if (-not $WhatIf) {
      $bak = Join-Path $archive $rel
      New-Item -ItemType Directory -Path (Split-Path $bak -Parent) -Force | Out-Null
      Copy-Item -LiteralPath $f.FullName -Destination $bak
      [System.IO.File]::WriteAllText($f.FullName, $new, $enc)
    }
  }
}

if ($WhatIf) { Write-Output "[WhatIf] ozgaradigan fayllar: $($changed.Count)" }
else { Write-Output "ozgartirildi: $($changed.Count) fayl · zaxira: $archive" }
$changed | Format-Table -AutoSize | Out-String -Width 160 | Write-Output
Write-Output "ESLATMA: CHANGELOG.md ataylab chetlab otildi (tarixiy mojibake misollari saqlanadi)."
