# Blacklist & DNS Guide

## Domain Blacklist (`--blacklist`)

By default, DPI packet processing applies to outbound connections handled by WinDivert. If you want **only specific domains** processed — leaving online banking, government portals, and local streaming untouched — enable **Domain Blacklist**:

1. Navigate to **Profiles & DNS → Blacklist**.
2. Toggle **Domain Blacklist Filtering** ON.
3. Add preset domain packs (**Discord**, **Roblox**, **Pastebin**, **Media**) or type custom domains (one per line).
4. peepDPI automatically generates `blacklist.txt` and appends `--blacklist` to your active profile.

---

## DNS Speed Benchmark (`v1.0.7`)

Different ISPs route public DNS resolvers differently. Under **Adapter DNS → DNS Speed Benchmark**, click **Run DNS Speed Test**:

- Sends 3 concurrent RFC 1035 UDP queries to **Cloudflare (`1.1.1.1`)**, **Google (`8.8.8.8`)**, **AdGuard (`94.140.14.14`)**, **Quad9 (`9.9.9.9`)**, and **Yandex (`77.88.8.8:1253` & `:53`)**.
- Displays the median round-trip latency (`ms`) sorted fastest-first.
- Offers 1-click actions next to every reachable server:
  - **Apply DoH** — Configures native Windows 11 DNS-over-HTTPS on your selected adapter.
  - **Apply to Adapter** — Sets standard IPv4 DNS on the selected Wi-Fi/Ethernet adapter.
  - **Set Built-in DNS** — Updates the built-in GoodbyeDPI DNS redirection preset.

---

## Windows 11 Native DNS-over-HTTPS (DoH)

On Windows 11 (Build 22000+), peepDPI configures native OS-level encrypted DNS via PowerShell `Add-DnsClientDohServerAddress` without installing extra background proxies:

- **Cloudflare DoH** (`1.1.1.1` / `1.0.0.1`)
- **Google DoH** (`8.8.8.8` / `8.8.4.4`)
- **AdGuard DoH** (`94.140.14.14` / `94.140.15.15`)
- **Quad9 DoH** (`9.9.9.9` / `149.112.112.112`)

> **Tip:** When Windows 11 DoH is active, pairing it with **Global Standard (`-9`, System DNS)** avoids redundant UDP DNS redirection while keeping queries encrypted over HTTPS.
