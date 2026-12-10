$ErrorActionPreference='Stop'
$base='http://127.0.0.1:8080'
$user=Read-Host 'Jenkins administrator username'
$token=Read-Host 'Jenkins API token (hidden input)' -AsSecureString
$ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($token)
try {
  $plain=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
  $headers=@{Authorization=('Basic '+[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("${user}:$plain")))}
  $who=Invoke-RestMethod "$base/whoAmI/api/json" -Headers $headers -DisableKeepAlive -TimeoutSec 30
  if (-not $who.authenticated) {throw 'Authentication failed'}
  Write-Host "Authenticated as $($who.name)"
  $job='Cloudberry-Playwright-Day31'
  $listing=Invoke-RestMethod "$base/api/json?tree=jobs%5Bname%5D" -Headers $headers -DisableKeepAlive -TimeoutSec 30
  if ($listing.jobs.name -contains $job) {Write-Host 'Job already exists; leaving configuration intact.'}
  else {
    $null=Invoke-WebRequest "$base/createItem?name=$job" -Method Post -Headers $headers -ContentType 'application/xml' -InFile (Join-Path $PSScriptRoot 'config.xml') -UseBasicParsing -DisableKeepAlive -TimeoutSec 30
    Write-Host 'Job created.'
  }
  $null=Invoke-WebRequest "$base/job/$job/buildWithParameters?SUITE=smoke" -Method Post -Headers $headers -UseBasicParsing -DisableKeepAlive -TimeoutSec 30
  Write-Host "Smoke build requested: $base/job/$job/"
} finally {[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr); Remove-Variable plain,headers -ErrorAction SilentlyContinue}
