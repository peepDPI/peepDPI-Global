# Installation & Quick Start

## System Requirements

- **OS:** Windows 10 (1809+) or Windows 11 — **64-bit (`x64`)**
- **Runtime:** Microsoft Edge WebView2 (pre-installed on Windows 11 and modern Windows 10)
- **Privileges:** Administrator (UAC) access to load the digitally signed `WinDivert` network driver and configure Windows DNS/DoH

---

## Choosing a Package

1. **Windows Installer (`peepDPI-Global_<ver>_x64-setup.exe`) — Recommended**
   - Installs cleanly into `Program Files\peepDPI Global` with Start Menu and Desktop shortcuts.
   - Supports one-click **Automatic Updates** that preserve all settings, custom profiles, and domain lists.
2. **Portable Archive (`peepDPI-Global_<ver>_x64_portable.zip`)**
   - No installation required; extract to any local folder and launch `peepdpi.exe` as Administrator.
   - Settings remain safely stored in `%APPDATA%\com.peepdpi.global`.

### SHA-256 Verification
Before running any downloaded file, verify its checksum against `SHA256SUMS.txt` on GitHub Releases:

```powershell
Get-FileHash .\peepDPI-Global_1.0.7_x64-setup.exe -Algorithm SHA256
```

---

## 3-Step First-Run Setup Wizard

On first launch, peepDPI Global guides you through:
1. **Environment Check:** Verifies Administrator elevation, core binaries (`goodbyedpi.exe`, `WinDivert64.sys`), and antivirus conflicts.
2. **Multi-Target Profile Benchmark:** Optionally benchmarks profiles against your chosen HTTPS targets and selects the fastest winner.
3. **Automation & DoH Preferences:** Optionally enables UAC-free Windows startup, Watchdog auto-recovery, and Windows 11 native DoH.

You can reopen the wizard anytime under **Settings → General & Test**.

---

## Instant Mode vs. Windows Service

| Feature | Instant Mode (Recommended) | Windows Service |
| :--- | :--- | :--- |
| **Tray Management** | Minimizes to system tray with live badge | Runs in background even after app exit |
| **Watchdog & Sleep Recovery** | ✅ Automatic restart & Wi-Fi/Sleep refresh | Managed by Windows SCM |
| **Profile Switching** | Instant 1-click switch | Reinstalls/restarts service |
| **Global Hotkey (`Ctrl+Alt+P`)** | ✅ Toggles connection from any app | — |
