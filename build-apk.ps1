$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$jdk21 = Get-ChildItem "C:\Program Files\Microsoft" -Directory -Filter "jdk-21*" | Sort-Object Name -Descending | Select-Object -First 1 -ExpandProperty FullName
$env:JAVA_HOME = $jdk21
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:PATH = "$jdk21\bin;$env:ANDROID_HOME\platform-tools;$env:PATH"

Write-Host "Building web bundle & syncing Capacitor..." -ForegroundColor Cyan
Set-Location "$root\app"
npm run cap:sync
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Compiling Android debug APK..." -ForegroundColor Green
Set-Location "$root\app\android"
.\gradlew.bat assembleDebug
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$apk = "$root\app\android\app\build\outputs\apk\debug\app-debug.apk"
Write-Host "`nAPK ready: $apk" -ForegroundColor Yellow
