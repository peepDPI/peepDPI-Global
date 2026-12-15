import type { GithubRelease } from "./types";

export const APP_VERSION = "1.1.2";
export const IS_GLOBAL_EDITION = true;
export const GITHUB_REPO_SLUG = "peepDPI/peepDPI-Global";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_SLUG}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;

export const FALLBACK_RELEASES: GithubRelease[] = [
  {
    tagName: "v1.1.2",
    name: "peepDPI Global v1.1.2 — Safer Links",
    body: [
      "### What's New",
      "- **Safer link opening:** links you open from inside peepDPI (Release Notes, download links, Report a Bug and similar) now open only if the address really points to an official peepDPI page: peepDPI's pages on GitHub or peepdpi.com. Links that look like the official address but lead to a different site are not opened.",
      "",
      "Nothing changes in how peepDPI connects. Your settings, profiles and blacklist stay exactly as they were.",
    ].join("\n"),
    publishedAt: "2026-12-15T18:00:00Z",
    htmlUrl: `${GITHUB_RELEASES_URL}/tag/v1.1.2`,
    prerelease: false,
    assets: [],
  },
  {
    tagName: "v1.1.1",
    name: "peepDPI Global v1.1.1 — Tidier Screens",
    body: [
      "### What's New",
      "- **Tidier screens:** Settings, Diagnostics and Adapter DNS are now split into clear tabs, so each screen shows one topic at a time instead of one long page.",
      "- **Settings:** startup, hotkey and notifications are under **Startup & Hotkey**. Wi-Fi rules, app detection and backup profiles now have their own **Smart Rules** tab.",
      "- **Diagnostics:** four tabs: System Check, Recovery & Security, Discord & Browser, and Live Logs. The System Check tab shows how many checks need your attention.",
      "- **Adapter DNS:** choose your network adapter at the top, then switch between Encrypted DNS (DoH), Standard DNS and DNS Benchmark.",
      "",
      "Nothing was removed: every option is still there, just easier to find. Your settings, profiles and blacklist stay exactly as they were.",
    ].join("\n"),
    publishedAt: "2026-12-12T12:00:00Z",
    htmlUrl: `${GITHUB_RELEASES_URL}/tag/v1.1.1`,
    prerelease: false,
    assets: [],
  },
  {
    tagName: "v1.1.0",
    name: "peepDPI Global v1.1.0 — Safer Automatic Updates",
    body: [
      "### What's New",
      "- **Safer automatic updates:** peepDPI now installs an update only after confirming that the downloaded file exactly matches the official checksum published with the release. If this check can't be completed, the update is cancelled and nothing is installed. You can always download the new version manually from the Releases page.",
      "- **Extra protection for the app window:** The interface can only load peepDPI's own built-in files and can't connect to outside websites, which adds another layer of protection against malicious content.",
      "- **Clearer update messages:** If an update can't be verified, you'll see a short explanation, and the same message is saved in Diagnostics & Logs.",
      "",
      "Your settings, profiles and blacklist stay exactly as they were.",
    ].join("\n"),
    publishedAt: "2026-12-12T09:00:00Z",
    htmlUrl: `${GITHUB_RELEASES_URL}/tag/v1.1.0`,
    prerelease: false,
    assets: [],
  },
  {
    tagName: "v1.0.9",
    name: "peepDPI Global v1.0.9 — Single-Instance Lock, Browser QUIC & Voice RTC Optimizer, Live Health Graph & Rich Blacklist",
    body: [
      "### Fixes & Highlights",
      "- **Native Single-Instance Lock & Ghost Tray Fix:** Launching peepDPI again while minimized to the system tray no longer spawns duplicate copies or stacks multiple tray icons — it instantly wakes and focuses the running window and cleans up the tray icon on exit.",
      "- **Rich System Tray & Close Behavior (`Tray / Ask / Exit`):** Left-clicking the tray icon now toggles show/hide; the tray menu gains Mini-Widget toggle, Quick Connectivity Probe, and live network name. Choose between Minimize to Tray, Always Ask, or Exit on close.",
      "- **Discord Voice (RTC) Diagnostics & Browser QUIC (HTTP/3) Policy Manager:** 4-point Voice/RTC check (Voice Gateway, Media, EU Voice DNS, and real RFC 5389 UDP STUN probe) plus 1-click reversible `QuicAllowed = 0` policy management for Chrome, Edge, Brave, Opera, and Vivaldi.",
      "- **Live Connection Health Monitor & Monochrome Ping Sparkline:** Real-time latency sparkline on the Dashboard showing last ping, average latency, uptime rate, drop counter, and daily protection time.",
      "- **Upgraded Blacklist:** 5 new ready-made domain packs (Steam & Epic, YouTube & Twitch, Spotify, Telegram, Reddit), instant domain search filter, 1-click per-domain connectivity test, and scheduled automatic remote list refresh (Daily / Weekly).",
    ].join("\n"),
    publishedAt: "2026-12-08T21:00:00Z",
    htmlUrl: `${GITHUB_RELEASES_URL}/tag/v1.0.9`,
    prerelease: false,
    assets: [],
  },
  {
    tagName: "v1.0.8",
    name: "peepDPI Global v1.0.8 — Per-Network Rules, Process Watcher, Smart Failover, Discord Repair & Mini-Widget",
    body: [
      "### What's New",
      "- **Wi-Fi / Per-Network Profile Rules:** Automatically switches to the matching DPI profile or stops protection when moving between Wi-Fi SSIDs or Ethernet networks (supports `*` wildcards).",
      "- **Process Watcher (Auto-Trigger & Anti-Cheat Protection):** Zero-overhead native Win32 process detection that starts peepDPI when apps like `discord.exe` or `robloxplayerbeta.exe` launch, and pauses or switches to Blacklist-only mode while anti-cheat / competitive games (`vgc.exe`, `VALORANT`, `faceitclient.exe`) are running.",
      "- **Smart Profile Failover:** Periodic health check against your test URL that automatically switches to the next working backup profile in your failover chain if your ISP changes DPI filtering.",
      "- **1-Click 'Discord Update Failed' Diagnostic & Repair:** Probes all 4 critical Discord endpoints (`discord.com`, `updates.discord.com`, `gateway.discord.gg`, `cdn.discordapp.com`), flushes DNS, clears conflicting processes, and activates a verified working profile automatically.",
      "- **Blacklist `.txt` Import / Export & Remote HTTPS Sync:** Import/export plain-text domain lists or sync from any public HTTPS list URL with Merge or Replace options.",
      "- **Compact Mini-Widget Mode:** Detachable `360×192` Always-on-Top monochrome floating widget with one-click connect, live uptime, and quick profile switching.",
    ].join("\n"),
    publishedAt: "2026-12-06T21:00:00Z",
    htmlUrl: `${GITHUB_RELEASES_URL}/tag/v1.0.8`,
    prerelease: false,
    assets: [],
  },
  {
    tagName: "v1.0.7",
    name: "peepDPI Global v1.0.7 — Universal DPI Profiles, DNS Speed Benchmark & ISP Advisor",
    body: [
      "### What's New",
      "- **7 Universal Global DPI Profiles:** Ships with worldwide presets (`-9 + Built-in DNS`, `-9 System DNS / DoH-friendly`, `-5 Balanced`, `-e 2 --native-frag` SNI split, `-9 --wrong-checksum`, `-5 --set-ttl 5`, and `-1 Safe Minimal`) plus the Custom Profile Builder.",
      "- **DNS Speed Benchmark:** Concurrently benchmarks Cloudflare, Google, AdGuard, Quad9, and Yandex DNS resolvers over UDP and applies the fastest server to Windows 11 DoH, Adapter DNS, or Built-in DNS in one click.",
      "- **On-Demand ISP Detection & Smart Profile Advisor:** Zero-telemetry, strictly user-triggered ISP/ASN lookup that recommends the ideal starting profile for your network.",
      "- **Full English & Turkish Localization (EN / TR / System):** Native bilingual interface defaulting to English with instant switching from the titlebar or Settings → Appearance & Language.",
      "- **Complete Windows Desktop Suite:** Windows 11 native DoH manager, multi-target profile benchmarking, domain Blacklist (`--blacklist`), sleep/network auto-recovery, customizable global hotkey (`Ctrl+Alt+P`), JSON backup/restore, and 5-step Emergency Network Recovery.",
    ].join("\n"),
    publishedAt: "2026-12-03T07:45:00Z",
    htmlUrl: `${GITHUB_RELEASES_URL}/tag/v1.0.7`,
    prerelease: false,
    assets: [],
  },
];
