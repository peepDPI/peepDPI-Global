# Troubleshooting & FAQ

## Frequently Asked Questions

### Is peepDPI Global a VPN? Does it slow down my internet or add gaming ping?
**No.** peepDPI does not tunnel your traffic through any remote server. It modifies packet headers locally in memory using WinDivert, so your full bandwidth and native ping remain intact.

### Why did Windows Defender or my antivirus flag `WinDivert64.sys` or `goodbyedpi.exe`?
WinDivert is an open-source, digitally signed kernel packet capture driver used by network analyzers and DPI tools. Some heuristic engines generate false positives.
- You can inspect all binaries and source code directly on GitHub.
- Open **Diagnostics → Defender Exclusion Helper** to add or remove peepDPI's core folder from Windows Defender exclusions with explicit confirmation.

### Why doesn't connection work when Kaspersky is installed?
Kaspersky's network filter driver frequently blocks `WinDivert` even when protection is paused. The **Diagnostics** tab detects Kaspersky automatically and alerts you.

### My connection stops working after Windows wakes from Sleep or switches Wi-Fi ↔ Ethernet
Enable **Auto-Recover on Sleep / Network Change** under **Settings → Automation & Hotkey** (enabled by default in `v1.0.7`). peepDPI detects system resume and network interface switches and refreshes WinDivert automatically.

---

## 5-Step Emergency Network Recovery

If internet connectivity ever feels stuck after experimenting with services, DNS, or DoH:
1. Open **Diagnostics & Logs**.
2. Click **Emergency Network Recovery** and confirm.
3. peepDPI automatically executes 5 clean recovery steps:
   - Stops Instant Mode processes
   - Stops & removes any `GoodbyeDPI` Windows Service
   - Unloads `WinDivert` / `WinDivert14` drivers
   - Disables DoH overrides and resets active adapters to **DHCP (Automatic DNS)**
   - Flushes the Windows DNS resolver cache (`ipconfig /flushdns`)

---

## Settings Backup & Language Switching

- **Switch Language (`EN / TR`):** Click the globe button in the top-right titlebar or visit **Settings → Appearance & Language**.
- **Global Hotkey:** Customize the background connect/disconnect shortcut (default `Ctrl+Alt+P`) under **Settings → Automation & Hotkey**.
- **Backup / Restore / Factory Reset:** Export all settings, custom profiles, and domain lists to a single `.json` file under **Settings → General & Test**.
