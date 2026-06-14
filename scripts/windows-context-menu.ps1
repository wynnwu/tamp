<#
.SYNOPSIS
  Registers (or removes) a "Compress with tamp" entry in the Windows Explorer
  right-click menu for video files. Per-user (HKCU) — no admin required.

  Each entry runs `tamp.exe "<file>"`; tamp's single-instance handler forwards
  the path to the running app (or launches it) and compresses with the default
  preset. On Windows 11 the entry appears under "Show more options".

.EXAMPLE
  # Register, pointing at a built exe (dev or installed):
  pwsh scripts/windows-context-menu.ps1 -ExePath "C:\path\to\tamp.exe"

  # Remove:
  pwsh scripts/windows-context-menu.ps1 -Unregister
#>
param(
  [string]$ExePath = "$PSScriptRoot\..\src-tauri\target\debug\tamp.exe",
  [switch]$Unregister
)

$exts = @(".mov", ".mp4", ".m4v", ".webm", ".mkv", ".avi")

if (-not $Unregister) {
  $ExePath = (Resolve-Path $ExePath).Path
  Write-Host "Registering 'Compress with tamp' -> $ExePath"
}

foreach ($ext in $exts) {
  $key = "HKCU:\Software\Classes\SystemFileAssociations\$ext\shell\tamp.compress"
  if ($Unregister) {
    Remove-Item -Path $key -Recurse -Force -ErrorAction SilentlyContinue
    continue
  }
  New-Item -Path "$key\command" -Force | Out-Null
  Set-ItemProperty -Path $key -Name "(default)" -Value "Compress with tamp"
  Set-ItemProperty -Path $key -Name "Icon" -Value "`"$ExePath`""
  Set-ItemProperty -Path "$key\command" -Name "(default)" -Value "`"$ExePath`" `"%1`""
}

if ($Unregister) {
  Write-Host "Removed 'Compress with tamp' from $($exts.Count) video types."
} else {
  Write-Host "Registered for: $($exts -join ', ')"
}
