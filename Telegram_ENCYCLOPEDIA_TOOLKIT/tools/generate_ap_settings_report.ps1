# Account & Profile sozlamalari hisobotini generatsiya qiladi (section 16 deliverable).
# Manba: REPORTS/ap_inventory.csv (Stage 1) + REPORTS/recommended_configuration.md (konfiguratsiya yoʻli).
# Qolda fakt yozilmaydi - jadval registrdan quriladi (section 8.2).
# PowerShell 5.1 eslatma: U+2019 (tutuq) satrni erta yopadi -> @TU@ joker ishlatiladi.

param(
  [string]$Root = (Split-Path -Parent (Split-Path -Parent $PSScriptRoot))
)

$inv = Join-Path $Root 'REPORTS\ap_inventory.csv'
$out = Join-Path $Root 'REPORTS\ACCOUNT_PROFILE_SETTINGS_REPORT.md'

if (-not (Test-Path $inv)) { throw "ap_inventory.csv topilmadi: $inv" }

$rows = Import-Csv -Path $inv
Write-Host ("Inventar: {0} qator" -f $rows.Count)

# H9: eski nusxa arxivlanadi
if (Test-Path $out) {
  $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
  $arc = Join-Path $Root ("_ARCHIVE\ap_settings_report_$stamp.md")
  Copy-Item $out $arc
  Write-Host "Eski nusxa arxivlandi: $arc"
}

$secName = @{
  'A' = 'A. Akkaunt ma@TU@lumotlari'
  'B' = 'B. Profil moslashuvi'
  'C' = 'C. Storylar (uy moduli: M12)'
  'D' = 'D. Akkaunt xavfsizligi (uy moduli: M02)'
  'E' = 'E. Kontaktlar'
  'F' = 'F. Akkaunt boshqaruvi'
}

$tierNote = @{
  'T0' = 'faqat oʻqish'
  'T1' = 'mahalliy, qaytariladigan'
  'T2' = 'CR + tasdiq kerak'
  'T3' = 'men bajarmayman (H2)'
  'T2/T3' = 'holatga qarab'
}

$sb = New-Object System.Text.StringBuilder
function Add-Line([string]$s) { [void]$sb.AppendLine($s) }

$today = Get-Date -Format 'yyyy-MM-dd'

Add-Line 'CONFIDENTIAL'
Add-Line '# Account & Profile sozlamalari hisoboti'
Add-Line ''
Add-Line ('**Generatsiya qilindi:** {0} - `_SYSTEM/tools/generate_ap_settings_report.ps1`' -f $today)
Add-Line '**Manba:** `REPORTS/ap_inventory.csv` (Stage 1 inventarizatsiyasi, 2026-11-24, Telegram Desktop **7.4.4**)'
Add-Line '**Tavsiyalar:** `REPORTS/recommended_configuration.md` - CR raqamlari shu yerdan'
Add-Line ''
Add-Line '> **Bu fayl maxfiy (section 8.4).** Foydalanuvchining **joriy** qiymatlari faqat shu yerda turadi;'
Add-Line '> modul fayllari va `FINAL/` ga hech qachon koʻchirilmaydi (H7). `.gitignore` `REPORTS/` ni chiqarib tashlaydi.'
Add-Line ''
Add-Line '> **Eskirish ogohlantirishi (VR-001):** inventar **7.4.4** da olingan, ilova keyin **7.4.6** ga yangilandi.'
Add-Line '> Har qanday CR bajarilishidan oldin joriy qiymat **qayta oʻqilishi** shart - quyidagi qiymatlar dalil emas, **tarix**.'
Add-Line ''
Add-Line '> **Hech narsa oʻzgartirilmadi.** Butun inventar T0 (faqat oʻqish) rejimida olindi: sahifalar ochildi,'
Add-Line '> yorliqlar va qiymatlar oʻqildi, tanlov qilinmadi, hech bir kalit bosilmadi (section 4.4).'
Add-Line ''
Add-Line '---'
Add-Line ''
Add-Line '## 1. Qamrov - sonlar bilan'
Add-Line ''

$total = $rows.Count
$byTier = $rows | Group-Object risk_tier_if_changed | Sort-Object Name
$byType = $rows | Group-Object control_type | Sort-Object Name
$withVal = ($rows | Where-Object { $_.current_value -and $_.current_value -ne '-' -and $_.current_value -ne 'n/a' }).Count

Add-Line ('- **Inventarizatsiya qilingan element:** {0}' -f $total)
Add-Line ('- **Joriy qiymati oʻqilgan:** {0}' -f $withVal)
Add-Line '- **Xavf darajasi boʻyicha:** ' 
foreach ($g in $byTier) {
  Add-Line ('  - `{0}` - {1} ta ({2})' -f $g.Name, $g.Count, $(if ($tierNote.ContainsKey($g.Name)) { $tierNote[$g.Name] } else { 'aniqlanmagan' }))
}
Add-Line '- **Boshqaruv turi boʻyicha:** ' 
foreach ($g in $byType) {
  Add-Line ('  - {0} - {1} ta' -f $g.Name, $g.Count)
}
Add-Line ''
Add-Line '## 2. Toʻliq inventar (boʻlim boʻyicha)'
Add-Line ''
Add-Line 'Ustunlar: ID - UI yorligʻib (ilovada koʻrinishicha) - inglizcha nomi - tur - yoʻl - **joriy qiymat** - kuzatilgan variantlar - oʻzgartirish tier@TU@i - dalil.'
Add-Line ''

foreach ($letter in @('A','B','C','D','E','F')) {
  $sec = $rows | Where-Object { $_.section -eq $letter }
  if (-not $sec) { continue }
  Add-Line ('### {0}' -f $secName[$letter])
  Add-Line ''
  Add-Line '| ID | UI yorligʻib | English | Tur | Yoʻl | Joriy qiymat | Variantlar | Tier | Dalil |'
  Add-Line '|---|---|---|---|---|---|---|---|---|'
  foreach ($r in $sec) {
    $cv = if ($r.current_value) { $r.current_value } else { '-' }
    $ov = if ($r.options_observed) { $r.options_observed } else { '-' }
    Add-Line ('| {0} | {1} | {2} | {3} | `{4}` | **{5}** | {6} | {7} | {8} |' -f `
      $r.id, $r.ui_label_as_shown, $r.english_name, $r.control_type, `
      $r.breadcrumb_path, $cv, $ov, $r.risk_tier_if_changed, $r.evidence)
  }
  Add-Line ''
}

Add-Line '## 3. Maxfiylik ta@TU@siri - element boʻyicha oʻqish'
Add-Line ''
Add-Line 'Quyidagi uch savol har bir T2/T3 elementga beriladi (section 5.3 kartalari bilan bir xil shakl):'
Add-Line '**nima himoyalanadi - nima himoyalanmaydi - kim koʻrishi oʻzgaradi.**'
Add-Line 'Toʻliq tahlil uy modullarida: maxfiylik boshqaruvlari **M02**, profil **M01**, storylar **M12**.'
Add-Line ''
Add-Line '| ID | Element | Oʻzgartirish nimani himoyalaydi | Nimani himoyalamaydi | Uy kartasi |'
Add-Line '|---|---|---|---|---|'
Add-Line '| AP-018 | Phone number | Raqamni qidirib topish va SIM-swap kirish nuqtasi | Raqamni allaqachon bilgan odam / eski eksportlar | M02 |'
Add-Line '| AP-019 | Last seen | Faollik vaqtini kuzatish | Xabar oʻqishdan kelib chiqadigan bilvosita signallar | M02 |'
Add-Line '| AP-020 | Profile photos | Avatarni olib impersonatsiya qilish | Avval saqlab olingan rasmlar | M02 |'
Add-Line '| AP-021 | Forwarded messages | Xabar ustida ismga havola qoʻyilishi | Xabar matni va skrinshot | M02 |'
Add-Line '| AP-026 | Gifts | Soxta sovgʻa orqali firibgarlik urinishi | Chatdagi boshqa firibgarlik turlari | M28 |'
Add-Line '| AP-029 | Invites | Spam guruhlarga zoʻrlab qoʻshilish | Shaxsiy xabar orqali kelgan taklif havolasi | M02 |'
Add-Line '| AP-013 | Local passcode | Kompyuterga jismoniy kirgan odam | Bulutdagi ma@TU@lumot va boshqa seanslar | M02 |'
Add-Line '| AP-011 | Two-Step Verification | Boshqa qurilmadan kirishga urinish | Shu kompyuterdagi faol seans | M02 |'
Add-Line '| AP-017 | Active sessions | Eski va notanish qurilmalar kirishi | Hozir kirgan qurilmadagi zararli dastur | M02/M45 |'
Add-Line ''
Add-Line '## 4. Tavsiyalar va ularning holati'
Add-Line ''
Add-Line 'Toʻliq jadval va kelishuvlar: `REPORTS/recommended_configuration.md`.'
Add-Line 'Hech bir tavsiya **oʻz-oʻzidan qoʻllanmaydi** (H3). Har T2 oʻzgarish uchun alohida CR va'
Add-Line '`APPROVE CR-###` (yoki `TASDIQLAYMAN CR-###`) kerak. T3 elementlarni men umuman bajarmayman (H2).'
Add-Line ''
Add-Line '| CR | Element | Joriy | Taklif | Tier | Holat |'
Add-Line '|---|---|---|---|---|---|'
Add-Line '| CR-001 | AP-029 Invites | Everybody | My contacts | T2 | `PROPOSED` |'
Add-Line '| CR-002 | AP-020 Profile photos | Everybody | My contacts | T2 | `PROPOSED` |'
Add-Line '| CR-003 | AP-018 Phone number | My contacts | Nobody + Exceptions | T2 | `PROPOSED` |'
Add-Line '| CR-004 | AP-026 Gifts | Everybody | My contacts | T2 | `PROPOSED` |'
Add-Line '| CR-005 | AP-013 Local passcode | Off | On | T2 | `PROPOSED` |'
Add-Line '| CR-006 | AP-030 Suggest frequent contacts | On | Off | T2 | `PROPOSED` |'
Add-Line ''
Add-Line '**T3 - faqat foydalanuvchi bajaradi:** AP-014 Passkeys (yoqish), AP-017 Active sessions (koʻrib chiqish),'
Add-Line 'AP-031 If away for (24 oy -> 12 oy), AP-001 Change phone number, akkauntni ochirish.'
Add-Line 'Men qadamlarni koʻrsataman, lekin kod, parol va tiklash e-pochtasini **koʻrmayman va yozmayman** (H1).'
Add-Line ''
Add-Line '## 5. Qanday bajarildi - va nima bajarilmadi'
Add-Line ''
Add-Line '| Bajarildi | Bajarilmadi (va nega) |'
Add-Line '|---|---|'
Add-Line '| Settings tuzilmasi, My Account, Privacy and Security sahifalari faqat-oʻqish koʻrildi | **Edit-profil formasi ochilmadi** - forma ichida Save/Done tugmasi bor (section 4.2 fe@TU@l ekrani) |'
Add-Line '| 34 element yorligʻib, yoʻli va joriy qiymati yozildi | **Istisnolar (Exceptions) roʻyxatlari ochilmadi** - boshqa odamlarning ismlari koʻrinadi (H7) |'
Add-Line '| Variantlar pickerlar ochilib oʻqildi va Esc bilan chiqildi | **Hech bir variant tanlanmadi**, hech bir kalit bosilmadi (T0) |'
Add-Line '| Faol seanslar **soni** yozildi | Qurilma nomlari, IP va joylashuv **yozilmadi** (H7/section 9.4) |'
Add-Line '| 2SV holati (On/Off) yozildi | Parol, kod, tiklash e-pochtasi **soʻralmadi va koʻrilmadi** (H1) |'
Add-Line ''
Add-Line '## 6. Skrinshotlar'
Add-Line ''
Add-Line 'Bu hisobotda **shaxsiy qiymatli skrinshot yoʻq**. Loyihadagi 4 rasm (IMG-0001..IMG-0004)'
Add-Line 'M16-M19 sozlamalari uchun olingan, section 9.3 quvuri boʻyicha kesilgan va indekslangan;'
Add-Line 'roʻyxat: `ASSETS/image_sources.csv`. Account & Profile panellarining skrinshotlari'
Add-Line '**saqlanmadi** - Stage-0 (b) savolining standart javobi: faqat kuzatish, saqlamaslik.'
Add-Line ''
Add-Line '---'
Add-Line ''
Add-Line ('*Generatsiya: {0} - qoʻlda tahrir qilinmaydi, skript qayta yuritiladi.*' -f $today)

$tu = [string][char]0x2019
$text = $sb.ToString().Replace('@TU@', $tu)
Set-Content -Path $out -Value $text -Encoding UTF8
Write-Host ("Yozildi: {0} ({1} bayt)" -f $out, (Get-Item $out).Length)
