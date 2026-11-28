# normalize_uz.ps1 — Uzbek new-alphabet normalizer (ASCII-only source; encoding-agnostic)
# Usage: powershell -File normalize_uz.ps1 -Dir "C:\...\NN_MODULE"
# Converts oe/ge digraphs -> special letters, Cyrillic -> Latin, tutuq -> U+2019, fixes wrong-UPPER suffixes.
# All non-ASCII chars are built from code points so the .ps1 need not be read as UTF-8.
# Writes only when content changed by ORDINAL comparison (PowerShell -ne is case-insensitive!).
param([Parameter(Mandatory=$true)][string]$Dir)
$ErrorActionPreference='Stop'
$oL=[char]0x00F6; $oU=[char]0x00D6   # o-umlaut
$gL=[char]0x011F; $gU=[char]0x011E   # g-breve
$sL=[char]0x015F; $sU=[char]0x015E   # s-cedilla
$cL=[char]0x00E7; $cU=[char]0x00C7   # c-cedilla
$rs=[char]0x2019; $u2018=[char]0x2018; $u02BB=[char]0x02BB
$cls = "[$u2018$u02BB" + "']"
$utf8 = New-Object System.Text.UTF8Encoding($false)

# Cyrillic -> Latin (any Cyrillic is an error). Values via vars so source stays ASCII.
$low = @('a','b','v','g','d','e','j','z','i','y','k','l','m','n','o','p','r','s','t','u','f','x','ts',$cL,$sL,$sL,'','i','','e','yu','ya')
$up  = @('A','B','V','G','D','E','J','Z','I','Y','K','L','M','N','O','P','R','S','T','U','F','X','Ts',$cU,$sU,$sU,'','I','','E','Yu','Ya')
$cyr=@{}
for($i=0;$i -lt $low.Count;$i++){ $cyr[[string][char](0x0430+$i)]=$low[$i] }
for($i=0;$i -lt $up.Count;$i++){ $cyr[[string][char](0x0410+$i)]=$up[$i] }
$cyr[[string][char]0x045E]=$oL; $cyr[[string][char]0x040E]=$oU  # Cyrillic u-short (uzbek o)
$cyr[[string][char]0x0493]=$gL; $cyr[[string][char]0x0492]=$gU
$cyr[[string][char]0x049B]='q'; $cyr[[string][char]0x049A]='Q'
$cyr[[string][char]0x04B3]='h'; $cyr[[string][char]0x04B2]='H'

$changed=0
foreach($f in (Get-ChildItem -Path $Dir -Filter *.md -File)){
  $t=[System.IO.File]::ReadAllText($f.FullName,$utf8); $o=$t
  # digraphs -> special letters (case-sensitive)
  $t = $t -creplace "o$cls",$oL -creplace "O$cls",$oU -creplace "g$cls",$gL -creplace "G$cls",$gU
  # tutuq normalize
  $t = $t -creplace "'", $rs -creplace $u2018, $rs
  # Cyrillic -> Latin (ordinal literal replace)
  foreach($k in $cyr.Keys){ $t=$t.Replace($k,$cyr[$k]) }
  # Lowercase word-internal UPPERCASE runs that follow a lowercase letter
  # (Cyrillic-uppercase-suffix artifacts like ...ADA/...GA). Protect `code` and ```fences``` first.
  $spans = New-Object System.Collections.ArrayList
  $mark = [char]1
  $protect = { param($m) [void]$spans.Add($m.Value); $mark + ($spans.Count-1).ToString() + $mark }
  $t = [regex]::Replace($t, '(?s)```.*?```', $protect)   # fenced blocks
  $t = [regex]::Replace($t, '`[^`]*`', $protect)          # inline code
  $t = [regex]::Replace($t, '\b(iOS|macOS|iPadOS|tvOS|watchOS|GitHub|WebApp|BotFather|CloudStorage|HapticFeedback|BackButton|BottomButton|MainButton)\b', $protect)  # proper nouns
  $lowCls = 'a-z' + $oL + $gL + $sL + $cL
  $upCls  = 'A-Z' + $oU + $gU + $sU + $cU
  # Only runs of 2+ consecutive uppercase (Cyrillic-suffix artifacts like ADA/GA); spares CamelCase (PremiumBot).
  $t = [regex]::Replace($t, "([$lowCls])([$upCls]{2,})", { param($m) $m.Groups[1].Value + $m.Groups[2].Value.ToLower() })
  for($j=0; $j -lt $spans.Count; $j++){ $t = $t.Replace($mark + $j.ToString() + $mark, $spans[$j]) }
  if(-not [System.String]::Equals($t,$o,[System.StringComparison]::Ordinal)){ [System.IO.File]::WriteAllText($f.FullName,$t,$utf8); $changed++; Write-Output ("normalized: "+$f.Name) }
}
Write-Output ("files changed: "+$changed)
