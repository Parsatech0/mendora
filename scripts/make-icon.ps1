param(
  [string]$Out = "desktop/assets/icon.png",
  [int]$Size = 512
)
Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap $Size, $Size
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([System.Drawing.Color]::Transparent)
$scale = $Size / 512.0

function New-RoundRect([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

$rect = New-RoundRect 16 16 480 480 112
$c1 = [System.Drawing.ColorTranslator]::FromHtml("#0D8A72")
$c2 = [System.Drawing.ColorTranslator]::FromHtml("#2DD4BF")
$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  (New-Object System.Drawing.PointF 16, 16),
  (New-Object System.Drawing.PointF 496, 496),
  $c1, $c2)
$g.FillPath($brush, $rect)

# Subtle highlight
$hl = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(28, 255, 255, 255))
$g.FillEllipse($hl, 40, 20, 360, 240)

$white = [System.Drawing.ColorTranslator]::FromHtml("#F2F7F5")
$pen = New-Object System.Drawing.Pen $white, ([float](44 * $scale))
$pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round

$pts = @(
  (New-Object System.Drawing.PointF ([float](150 * $scale)), ([float](372 * $scale))),
  (New-Object System.Drawing.PointF ([float](150 * $scale)), ([float](140 * $scale))),
  (New-Object System.Drawing.PointF ([float](256 * $scale)), ([float](288 * $scale))),
  (New-Object System.Drawing.PointF ([float](362 * $scale)), ([float](140 * $scale))),
  (New-Object System.Drawing.PointF ([float](362 * $scale)), ([float](372 * $scale)))
)
$g.DrawLines($pen, $pts)

$amber = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml("#F4B740"))
$r = 30 * $scale
$g.FillEllipse($amber, 256 * $scale - $r, 318 * $scale - $r, $r * 2, $r * 2)

$dir = Split-Path -Parent $Out
if ($dir -and -not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Output "icon written: $Out ($Size x $Size)"
