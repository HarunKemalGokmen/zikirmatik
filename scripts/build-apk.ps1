$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$jdkHome = (Get-ChildItem "$env:LOCALAPPDATA\Java" -Directory -Filter "jdk-21*" | Select-Object -First 1).FullName
$sdkRoot = "$env:LOCALAPPDATA\Android\Sdk"
$buildTools = "$sdkRoot\build-tools\35.0.0"

if (-not $jdkHome) { throw "JDK 21 not found in $env:LOCALAPPDATA\Java" }
if (-not (Test-Path $buildTools)) { throw "Android Build Tools 35.0.0 not found in $buildTools" }

$env:JAVA_HOME = $jdkHome
$env:ANDROID_HOME = $sdkRoot
$env:ANDROID_SDK_ROOT = $sdkRoot
$env:PATH = "$jdkHome\bin;$buildTools;$env:PATH"

Push-Location $projectRoot
try {
  npm run build
  if ($LASTEXITCODE -ne 0) { throw "Web build failed" }

  npx cap sync android
  if ($LASTEXITCODE -ne 0) { throw "Capacitor sync failed" }

  Push-Location (Join-Path $projectRoot "android")
  try {
    & ".\gradlew.bat" assembleRelease
    if ($LASTEXITCODE -ne 0) { throw "Gradle assembleRelease failed" }
  } finally {
    Pop-Location
  }

  $unsignedApk = Join-Path $projectRoot "android\app\build\outputs\apk\release\app-release-unsigned.apk"
  $alignedApk = Join-Path $projectRoot "android\app\build\outputs\apk\release\app-release-aligned.apk"
  $finalApk = Join-Path $projectRoot "Zikirmatik.apk"

  $ksDir = "$env:USERPROFILE\.zikirmatik-signing"
  $ksPath = "$ksDir\zikirmatik-release.jks"
  $ksPassFile = "$ksDir\keystore-pass.txt"
  if (-not (Test-Path $ksPath)) { throw "Keystore not found at $ksPath" }
  $pass = (Get-Content $ksPassFile -Raw).Trim()

  & "$buildTools\zipalign.exe" -f -p 4 $unsignedApk $alignedApk
  if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

  & "$buildTools\apksigner.bat" sign --ks $ksPath --ks-key-alias zikirmatik --ks-pass "pass:$pass" --key-pass "pass:$pass" --out $finalApk $alignedApk
  if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

  & "$buildTools\apksigner.bat" verify $finalApk
  if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

  Write-Host "Ready: $finalApk" -ForegroundColor Green
} finally {
  Pop-Location
}
