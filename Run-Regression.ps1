$ErrorActionPreference='Stop'
$base='http://127.0.0.1:8080'
$job='Cloudberry-Playwright-Day31'
$user=Read-Host 'Jenkins administrator username'
$token=Read-Host 'Jenkins API token (hidden input)' -AsSecureString
$ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($token)
try {
  $plain=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
  $headers=@{Authorization=('Basic '+[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("${user}:$plain")))}
  $who=Invoke-RestMethod "$base/whoAmI/api/json" -Headers $headers -DisableKeepAlive -TimeoutSec 30
  if(-not $who.authenticated){throw 'Authentication failed'}
  $uri="$base/job/$job/config.xml"
  $response=Invoke-WebRequest $uri -Headers $headers -UseBasicParsing -DisableKeepAlive -TimeoutSec 30
  [xml]$doc=($response.Content -replace 'version="1.1"','version="1.0"')
  $wrappers=$doc.SelectSingleNode('/project/buildWrappers')
  if(-not $wrappers){$wrappers=$doc.CreateElement('buildWrappers');$null=$doc.DocumentElement.AppendChild($wrappers)}
  $binding=$wrappers.SelectSingleNode('org.jenkinsci.plugins.credentialsbinding.impl.SecretBuildWrapper')
  if(-not $binding){$binding=$doc.CreateElement('org.jenkinsci.plugins.credentialsbinding.impl.SecretBuildWrapper');$null=$wrappers.AppendChild($binding)}
  $bindings=$binding.SelectSingleNode('bindings')
  if(-not $bindings){$bindings=$doc.CreateElement('bindings');$null=$binding.AppendChild($bindings)}
  foreach($id in @('TEST_EMAIL','TEST_PASSWORD')){
    $existing=$bindings.SelectSingleNode("*[variable='$id']")
    if($existing){if($existing.credentialsId -ne $id){throw "Existing binding for $id differs; not overwriting"};continue}
    $entry=$doc.CreateElement('org.jenkinsci.plugins.credentialsbinding.impl.StringBinding')
    foreach($key in @('credentialsId','variable')){$e=$doc.CreateElement($key);$e.InnerText=$id;$null=$entry.AppendChild($e)}
    $null=$bindings.AppendChild($entry)
  }
  $body=[Text.Encoding]::UTF8.GetBytes($doc.OuterXml)
  $null=Invoke-WebRequest $uri -Method Post -Headers $headers -ContentType 'application/xml; charset=utf-8' -Body $body -UseBasicParsing -DisableKeepAlive -TimeoutSec 30
  Write-Host 'Credential bindings saved.'
  $null=Invoke-WebRequest "$base/job/$job/buildWithParameters?SUITE=regression" -Method Post -Headers $headers -UseBasicParsing -DisableKeepAlive -TimeoutSec 30
  Write-Host "Regression build requested: $base/job/$job/"
} finally {[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr);Remove-Variable plain,headers -ErrorAction SilentlyContinue}
