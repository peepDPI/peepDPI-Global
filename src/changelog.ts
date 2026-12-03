import type { GithubRelease } from "./types";

export const APP_VERSION = "1.0.7";
export const IS_GLOBAL_EDITION = true;
export const GITHUB_REPO_SLUG = "peepDPI/peepDPI-Global";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_SLUG}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;

export const FALLBACK_RELEASES: GithubRelease[] = [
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
