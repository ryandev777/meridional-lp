# Gera as fotos das salas em tamanhos de web (JPEG 800px e 1600px de largura) em public/imgs/salas.
# As originais (algumas com 6016x4012 px e 17 MB) travam a rolagem: cada uma ocupa ~96 MB decodificada.
#
# Uso (Windows):  npm run images            # baixa as originais para public/imgs
#                 npm run images:optimize   # gera public/imgs/salas/<id>-800.jpg e <id>-1600.jpg

Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root 'public/imgs'
$out = Join-Path $root 'public/imgs/salas'
New-Item -ItemType Directory -Force $out | Out-Null

# id da sala (room.model.ts) -> arquivo original
$rooms = [ordered]@{
  'turquesa'    = 'Salao turquesa.png'
  'rubi'        = 'Salao rubi.png'
  'esmeralda-1' = 'esmeralda1.jpeg'
  'safira'      = 'salasafira.jpg'
  'esmeralda-2' = 'esmeralda2.jpeg'
  'topazio'     = 'salatopazio.jpg'
  'diamante'    = 'Salao diamante.png'
  'brilhante'   = 'salabrilhante.jpeg'
}

$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 80L

foreach ($id in $rooms.Keys) {
  $file = Join-Path $src $rooms[$id]
  if (-not (Test-Path $file)) { Write-Warning "faltando: $file (rode npm run images)"; continue }
  $img = [System.Drawing.Image]::FromFile($file)
  foreach ($w in 800, 1600) {
    $tw = [Math]::Min($w, $img.Width) # nunca amplia
    $th = [int][Math]::Round($img.Height * $tw / $img.Width)
    $bmp = New-Object System.Drawing.Bitmap $tw, $th
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.PixelOffsetMode = 'HighQuality'
    $g.SmoothingMode = 'HighQuality'
    $g.DrawImage($img, 0, 0, $tw, $th)
    $dest = Join-Path $out "$id-$w.jpg"
    $bmp.Save($dest, $jpeg, $params)
    $g.Dispose(); $bmp.Dispose()
    "{0,-26} {1}x{2}  {3:N0} KB" -f "$id-$w.jpg", $tw, $th, ((Get-Item $dest).Length / 1KB)
  }
  $img.Dispose()
}
