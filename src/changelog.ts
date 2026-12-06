import type { GithubRelease } from "./types";

export const APP_VERSION = "1.0.8";
export const IS_GLOBAL_EDITION = true;
export const GITHUB_REPO_SLUG = "peepDPI/peepDPI-Global";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_SLUG}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;

export const FALLBACK_RELEASES: GithubRelease[] = [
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
