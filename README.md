<div align="center">

<img src="src/assets/peeplogo.png" alt="peepDPI Global Logo" width="84" />

# peepDPI Global

**Minimalist Monochrome Windows DPI Bypass, DNS Speed Benchmark & Encrypted DNS (DoH) Desktop Utility**

[![Latest Release](https://img.shields.io/github/v/release/peepDPI/peepDPI-Global?style=flat-square&color=111111&labelColor=000000&label=Release)](https://github.com/peepDPI/peepDPI-Global/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%20%2F%2011%20(x64)-111111?style=flat-square&labelColor=000000)](https://github.com/peepDPI/peepDPI-Global/releases/latest)
[![Stack](https://img.shields.io/badge/Built%20With-Rust%20%2B%20Tauri%20v2-111111?style=flat-square&labelColor=000000)](https://tauri.app)
[![Telemetry](https://img.shields.io/badge/Telemetry-Zero-111111?style=flat-square&labelColor=000000)](SECURITY.md)
[![Wiki](https://img.shields.io/badge/Docs-GitHub%20Wiki-111111?style=flat-square&labelColor=000000)](https://github.com/peepDPI/peepDPI-Global/wiki)

**Official Website:** [peepdpi.com](https://peepdpi.com) · **Turkey Edition (Turkish ISP Presets):** [peepDPI/peepDPI-Turkey](https://github.com/peepDPI/peepDPI-Turkey)

</div>

---

## Overview

**peepDPI Global** is a lightweight, zero-telemetry Windows 10 & Windows 11 desktop application built with **Rust** and **Tauri v2**. It brings universal **GoodbyeDPI** packet manipulation profiles, concurrent **DNS speed benchmarking**, native **Windows 11 DNS-over-HTTPS (DoH)** management, domain-scoped **Blacklist (`--blacklist`)** filtering, and **Emergency Network Recovery** into one clean black-and-white interface — with zero CMD windows and zero VPN latency overhead.

> **Looking for Turkish ISP-specific profiles (Superonline, Türk Telekom, TurkNet, Kablonet)?**
> Check out the dedicated Turkey Edition: **[peepDPI/peepDPI-Turkey](https://github.com/peepDPI/peepDPI-Turkey)**.

> **Not a VPN:** peepDPI modifies packet headers locally via the digitally signed WinDivert 2.2 driver. Your traffic is never routed through remote proxy/VPN servers — no bandwidth cap, no added gaming ping.

---

## Interface Gallery

<p align="center">
  <img src="docs/screenshots/dashboard-dark.png" alt="peepDPI Global Dashboard — Dark Mode" width="49%" />
  <img src="docs/screenshots/dashboard-light.png" alt="peepDPI Global Dashboard — Light Mode" width="49%" />
</p>

<details>
<summary><b>View more screenshots (DNS Benchmark &amp; DoH, Profiles, Multi-Target Benchmark, Diagnostics, Settings)</b></summary>

<p align="center">
  <img src="docs/screenshots/adapter-dns-dark.png" alt="DNS Speed Benchmark & Windows 11 DoH" width="49%" />
  <img src="docs/screenshots/profiles-dark.png" alt="Universal Global Profiles & Blacklist" width="49%" />
</p>
<p align="center">
  <img src="docs/screenshots/autotest-dark.png" alt="Multi-Target Smart Profile Benchmark" width="49%" />
  <img src="docs/screenshots/diagnostics-dark.png" alt="System Diagnostics & Emergency Network Recovery" width="49%" />
</p>
<p align="center">
  <img src="docs/screenshots/settings-dark.png" alt="Automation, Global Hotkey & Notifications" width="49%" />
  <img src="docs/screenshots/changelog-dark.png" alt="Release Notes & Automatic Updater" width="49%" />
</p>

</details>

---

## Key Features

- **Native Single-Instance Lock, Rich Tray & Live Health Sparkline (`v1.0.9`)** — Relaunching while minimized to the tray wakes the existing window instead of stacking duplicate tray icons, with clean tray removal on exit, tray left-click toggle, Mini-Widget/Quick Probe tray actions, 3-way close behavior (`Tray / Always Ask / Exit`), and a live monochrome latency sparkline + daily uptime counter on the Dashboard.
- **Discord Voice (RTC) Diagnostics & Browser QUIC (HTTP/3) Policy Optimizer (`v1.0.9`)** — 4-point Voice/RTC check (Voice Gateway, Media, EU Voice DNS, real RFC 5389 UDP STUN) plus 1-click reversible `QuicAllowed = 0` policy management for Chrome, Edge, Brave, Opera, and Vivaldi.
- **Wi-Fi / Per-Network Profile Rules, Process Watcher & Smart Failover (`v1.0.8`)** — Automatically switches profiles or stops protection by Wi-Fi SSID / Ethernet name (`*` wildcards), auto-starts on apps like `discord.exe` / `robloxplayerbeta.exe` while pausing or switching to Blacklist-only for anti-cheat/games (`vgc.exe`, `VALORANT`, `faceitclient.exe`) via zero-overhead Win32 APIs, and fails over automatically to the next working backup profile if ISP filtering changes.
- **1-Click "Discord Update Failed" Diagnostic & Repair (`v1.0.8`)** — Concurrently probes `discord.com`, `updates.discord.com`, `gateway.discord.gg`, and `cdn.discordapp.com`, flushes DNS, clears duplicate processes, and activates a verified profile automatically.
- **Compact Mini-Widget Mode (`v1.0.8`)** — One-click `360×192` Always-on-Top monochrome floating widget with quick connect, live uptime, and profile switching.
- **7 Universal Global DPI Profiles + Custom Profile Builder** — Tuned for ISPs worldwide (`-9`, `-9 System DNS / DoH`, `-5 Balanced`, `-e 2 --native-frag` SNI split, `-9 --wrong-checksum`, `-5 --set-ttl 5`, `-1 Safe Minimal`), plus a validated custom CLI argument builder.
- **DNS Speed Benchmark (`v1.0.7`)** — Concurrently probes Cloudflare (`1.1.1.1`), Google (`8.8.8.8`), AdGuard (`94.140.14.14`), Quad9 (`9.9.9.9`), and Yandex (`77.88.8.8:1253` & `:53`) over UDP and applies the lowest-latency server to **Windows 11 DoH**, **Adapter DNS**, or **Built-in DNS** in one click.
- **On-Demand ISP Detection & Smart Advisor (`v1.0.7`)** — Strictly user-triggered (zero background telemetry) ASN/ISP detector that recommends the best starting profile for your network without logging your IP address.
- **Full English & Turkish Localization (`v1.0.7`)** — Defaults to English with instant switching (`EN / TR / System`) from the titlebar globe button or **Settings → Appearance & Language**.
- **Windows 11 Native Encrypted DNS (DoH)** — One-click native DoH encryption for Cloudflare, Google, AdGuard, and Quad9 on any active Wi-Fi or Ethernet adapter, plus instant DHCP reset and DNS cache flush.
- **Domain Blacklist (`--blacklist`), `.txt` Import/Export & Remote HTTPS Sync (`v1.0.8`)** — Apply DPI bypass strictly to domains you choose (ready-made Discord, Roblox, Pastebin, Media packs + custom domains, `.txt` import/export, and public HTTPS URL sync) so banking and local websites stay untouched.
- **Multi-Target Concurrent Profile Benchmark** — Benchmarks built-in and custom profiles across multiple HTTPS targets simultaneously to rank the fastest, most reliable configuration.
- **Instant Mode + Dynamic Tray + Windows Service** — Runs silently in the system tray with a live monochrome badge, or installs as a persistent Windows Service. Includes **Watchdog** auto-restart and **Sleep/Network Switch Auto-Recovery**.
- **Global Hotkey (`Ctrl+Alt+P`) & Optional Windows Toasts** — Connect/disconnect from any app in the background; optional granular Windows notifications.
- **5-Step Emergency Network Recovery & JSON Backup** — Reset services, WinDivert, DoH, adapter DNS, and DNS cache in one confirmed click; export/import all settings and custom profiles as validated JSON.
- **SHA-256 Verified Automatic Updates** — Downloads updates exclusively from official GitHub Releases and verifies `SHA256SUMS.txt` before launching silent upgrades.

---

## Universal Global Profiles

| Profile | Core Flags | Built-in DNS | Best For |
| :--- | :--- | :---: | :--- |
| **Global Standard (`-9 + DNS`)** *(Default)* | `-9` | Yes | Recommended first choice for most ISPs worldwide |
| **Global Standard (`-9`, System DNS)** | `-9` | No | Pairing with Windows 11 native DoH or router DNS |
| **Balanced Mode (`-5 + DNS`)** | `-5` | Yes | Balanced fragmentation if `-9` slows down certain sites |
| **SNI Fragmentation (`-e 2 --native-frag`)** | `-e 2 --native-frag` | Yes | Strict HTTPS / TLS SNI inspection middleboxes |
| **Wrong Checksum (`-9 --wrong-checksum`)** | `-9 --wrong-checksum` | Yes | Stateful DPI appliances that ignore basic fragmentation |
| **TTL Hop Limit (`-5 --set-ttl 5`)** | `-5 --set-ttl 5` | Yes | Edge ISP DPI devices sensitive to hop-limited fake packets |
| **Safe Minimal (`-1`, System DNS)** | `-1` | No | Lightest footprint; maximum compatibility with games & banking |

---

## Installation

### Option 1 — Windows Installer (Recommended)
1. Download **`peepDPI-Global_1.0.9_x64-setup.exe`** from [GitHub Releases](https://github.com/peepDPI/peepDPI-Global/releases/latest).
2. Run the setup wizard and launch **peepDPI Global** (approve the UAC Administrator prompt required by the WinDivert driver).
3. Follow the 3-step First-Run Setup Wizard or click **Connect**.

### Option 2 — Portable Package
Download **`peepDPI-Global_1.0.9_x64_portable.zip`**, extract to any folder, and run `peepdpi.exe` as Administrator.

### Verify Integrity (SHA-256)
```powershell
Get-FileHash .\peepDPI-Global_1.0.9_x64-setup.exe -Algorithm SHA256
```
Compare the output against the `SHA256SUMS.txt` file attached to the release.

---

## Documentation & Support

- **Wiki Guide:** [peepDPI Global Wiki](https://github.com/peepDPI/peepDPI-Global/wiki)
- **Security & Zero-Telemetry Policy:** [SECURITY.md](SECURITY.md)
- **Bug Reports:** Please submit bug reports using the in-app **Report Bug** screen (GitHub Issues automatically rejects unverified manual spam).
- **Third-Party Open-Source Credits:** [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) — powered by [GoodbyeDPI](https://github.com/ValdikSS/GoodbyeDPI) (Apache-2.0) and [WinDivert](https://github.com/basil00/Divert) (LGPL-3.0).

---

## License

**Copyright © 2026 Emir Can (`peepDPI` / `1emircanturan`). All Rights Reserved.**

peepDPI Global is published as **Source-Available** solely for public transparency and security auditing. Official binaries are free for personal, non-commercial use. Copying, redistributing, modifying, or using this software commercially without written permission is prohibited. See [LICENSE](LICENSE) for full terms.
