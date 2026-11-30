# Reemplaza la dirección de ejemplo por la dirección real donde se publique el sitio.
# Uso (desde PowerShell, dentro de la carpeta sitio):
#   .\poner-dominio.ps1 -Direccion "https://pradonogal.netlify.app"
param(
  [Parameter(Mandatory = $true)][string]$Direccion
)
$Direccion = $Direccion.TrimEnd('/')
if ($Direccion -notmatch '^https://[a-z0-9.-]+$') {
  Write-Error 'La dirección debe empezar con https:// y no llevar rutas. Ejemplo: https://pradonogal.netlify.app'
  exit 1
}
$viejo = 'https://www.pradonogal.com.uy'
$base = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
foreach ($nombre in 'index.html', 'robots.txt', 'sitemap.xml') {
  $ruta = Join-Path $base $nombre
  $texto = [System.IO.File]::ReadAllText($ruta, $utf8)
  $cantidad = ([regex]::Matches($texto, [regex]::Escape($viejo))).Count
  [System.IO.File]::WriteAllText($ruta, $texto.Replace($viejo, $Direccion), $utf8)
  "$nombre : $cantidad reemplazos"
}
