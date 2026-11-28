<#
  redact.ps1 - MASTER PROMPT v2.0, section 9.3/9.4: qaytarilmas redaksiya.
  Belgilangan sohalarni qattiq rang bilan toldiradi yoki kuchli blur qiladi,
  sungra tasvirni YANGI bitmapga qayta kodlaydi - shu bilan EXIF/metadata yoqoladi.

  Usage:
    .\redact.ps1 -In raw.png -Out clean.png -Rect "12,40,320,28","12,96,320,28"
    .\redact.ps1 -In raw.png -Out clean.png -Rect "0,0,400,60" -Mode blur

  Eslatma: chiqish fayli manba faylning ustiga yozilmaydi (H9).
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$In,
  [Parameter(Mandatory = $true)][string]$Out,
  [Parameter(Mandatory = $true)][string[]]$Rect,
  [ValidateSet('solid', 'blur')][string]$Mode = 'solid',
  [string]$FillColor = 'Black',
  [int]$BlurPasses = 14
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

if (-not (Test-Path -LiteralPath $In)) { throw "Manba topilmadi: $In" }
if (Test-Path -LiteralPath $Out) { throw "Chiqish fayli allaqachon bor (H9 - ustiga yozmaymiz): $Out" }

function Parse-Rect { param([string]$s)
  $p = $s -split '\s*,\s*'
  if ($p.Count -ne 4) { throw "Rect format: 'x,y,w,h' (olingan: $s)" }
  return New-Object System.Drawing.Rectangle([int]$p[0], [int]$p[1], [int]$p[2], [int]$p[3])
}

$src = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $In).Path)
try {
  # qayta kodlash uchun yangi bitmap (metadata kochirilmaydi)
  $dst = New-Object System.Drawing.Bitmap($src.Width, $src.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($dst)
  try {
    $g.DrawImage($src, 0, 0, $src.Width, $src.Height)

    foreach ($r in $Rect) {
      $rc = Parse-Rect $r
      $rc = [System.Drawing.Rectangle]::Intersect($rc, (New-Object System.Drawing.Rectangle(0, 0, $dst.Width, $dst.Height)))
      if ($rc.Width -le 0 -or $rc.Height -le 0) { Write-Warning "Soha rasm tashqarisida: $r"; continue }

      if ($Mode -eq 'solid') {
        $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromName($FillColor))
        $g.FillRectangle($brush, $rc)
        $brush.Dispose()
      }
      else {
        # kuchli blur: sohani kichraytirib, qayta kattalashtirish (bir necha marta)
        for ($i = 0; $i -lt $BlurPasses; $i++) {
          $w = [Math]::Max(1, [int]($rc.Width / 14)); $h = [Math]::Max(1, [int]($rc.Height / 14))
          $small = New-Object System.Drawing.Bitmap($w, $h)
          $gs = [System.Drawing.Graphics]::FromImage($small)
          $gs.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
          $gs.DrawImage($dst, (New-Object System.Drawing.Rectangle(0, 0, $w, $h)), $rc, [System.Drawing.GraphicsUnit]::Pixel)
          $gs.Dispose()
          $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
          $g.DrawImage($small, $rc)
          $small.Dispose()
        }
      }
    }
  }
  finally { $g.Dispose() }

  $dir = Split-Path -Parent $Out
  if ($dir -and -not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  $dst.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
  $dst.Dispose()
}
finally { $src.Dispose() }

$info = Get-Item -LiteralPath $Out
Write-Output "REDACTED -> $($info.FullName) ($([int]($info.Length/1024)) KB, $Mode, $($Rect.Count) soha)"
Write-Output "Keyingi qadam: annotate.ps1, sungra image_sources.csv ga yozuv (redaction_status=DONE)."
