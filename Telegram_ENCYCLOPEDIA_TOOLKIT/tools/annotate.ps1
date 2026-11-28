<#
  annotate.ps1 - MASTER PROMPT v2.0, section 9.3: annotatsiya uslubi.
  Qizil 3 px tortburchak + raqamli doiralar (qadamlar bilan mos) + ixtiyoriy strelka.

  Usage:
    .\annotate.ps1 -In clean.png -Out final.png -Box "120,240,260,34" -Circle "100,250,1" -Circle "100,300,2"
    .\annotate.ps1 -In clean.png -Out final.png -Arrow "40,40,180,240"

  Faqat redaksiya qilingan faylga qollanadi (section 9.3 quvuri: capture -> redact -> annotate).
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$In,
  [Parameter(Mandatory = $true)][string]$Out,
  [string[]]$Box = @(),
  [string[]]$Circle = @(),
  [string[]]$Arrow = @(),
  [int]$Thickness = 3,
  [int]$CircleRadius = 14
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

if (-not (Test-Path -LiteralPath $In)) { throw "Manba topilmadi: $In" }
if (Test-Path -LiteralPath $Out) { throw "Chiqish fayli allaqachon bor (H9 - ustiga yozmaymiz): $Out" }
if ($Box.Count -eq 0 -and $Circle.Count -eq 0 -and $Arrow.Count -eq 0) { throw "Kamida bitta -Box / -Circle / -Arrow kerak" }

$red = [System.Drawing.Color]::FromArgb(255, 220, 38, 38)
$src = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $In).Path)
try {
  $dst = New-Object System.Drawing.Bitmap($src.Width, $src.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($dst)
  try {
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
    $g.DrawImage($src, 0, 0, $src.Width, $src.Height)

    $pen = New-Object System.Drawing.Pen($red, $Thickness)
    $brush = New-Object System.Drawing.SolidBrush($red)
    $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $font = New-Object System.Drawing.Font('Segoe UI', [float]($CircleRadius), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $fmt = New-Object System.Drawing.StringFormat
    $fmt.Alignment = [System.Drawing.StringAlignment]::Center
    $fmt.LineAlignment = [System.Drawing.StringAlignment]::Center

    foreach ($b in $Box) {
      $p = $b -split '\s*,\s*'
      if ($p.Count -ne 4) { throw "Box format: 'x,y,w,h' (olingan: $b)" }
      $g.DrawRectangle($pen, [int]$p[0], [int]$p[1], [int]$p[2], [int]$p[3])
    }

    foreach ($a in $Arrow) {
      $p = $a -split '\s*,\s*'
      if ($p.Count -ne 4) { throw "Arrow format: 'x1,y1,x2,y2' (olingan: $a)" }
      $ap = New-Object System.Drawing.Pen($red, $Thickness)
      $ap.EndCap = [System.Drawing.Drawing2D.LineCap]::ArrowAnchor
      $g.DrawLine($ap, [int]$p[0], [int]$p[1], [int]$p[2], [int]$p[3])
      $ap.Dispose()
    }

    foreach ($c in $Circle) {
      $p = $c -split '\s*,\s*'
      if ($p.Count -ne 3) { throw "Circle format: 'x,y,raqam' (olingan: $c)" }
      $cx = [int]$p[0]; $cy = [int]$p[1]; $num = $p[2]
      $r = $CircleRadius
      $g.FillEllipse($brush, ($cx - $r), ($cy - $r), ($r * 2), ($r * 2))
      $rect = New-Object System.Drawing.RectangleF(($cx - $r), ($cy - $r), ($r * 2), ($r * 2))
      $g.DrawString($num, $font, $white, $rect, $fmt)
    }

    $pen.Dispose(); $brush.Dispose(); $white.Dispose(); $font.Dispose()
  }
  finally { $g.Dispose() }

  $dir = Split-Path -Parent $Out
  if ($dir -and -not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  $dst.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
  $dst.Dispose()
}
finally { $src.Dispose() }

Write-Output "ANNOTATED -> $((Get-Item -LiteralPath $Out).FullName)"
Write-Output "Fayl nomi qoidasi: NN_<feature>_<platform>_v<appversion>_<seq>.png (section 9.3)"
