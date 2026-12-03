# Profiles & ISP Guide

peepDPI Global includes **7 universal DPI profiles** designed for ISPs worldwide, plus a **Custom Profile Builder** and an **On-Demand ISP Advisor**.

---

## Built-in Global Profiles

| Profile | Core Arguments | Built-in DNS | Recommended Scenario |
| :--- | :--- | :---: | :--- |
| **Global Standard (`-9 + Built-in DNS`)** | `-9` | Yes | Default starting profile; handles most HTTP/HTTPS DPI filters out of the box |
| **Global Standard (`-9`, System DNS)** | `-9` | No | Best when using **Windows 11 DoH** or a custom router/Pi-hole DNS |
| **Balanced Mode (`-5 + Built-in DNS`)** | `-5` | Yes | Lighter fragmentation if `-9` causes hiccups on certain CDN sites |
| **SNI Fragmentation (`-e 2 --native-frag`)** | `-e 2 --native-frag` | Yes | Splits TLS ClientHello SNI at byte 2 for strict HTTPS SNI appliances |
| **Wrong Checksum (`-9 --wrong-checksum`)** | `-9 --wrong-checksum` | Yes | Sends fake packets with invalid TCP checksums for stateful DPI equipment |
| **TTL Hop Limit (`-5 --set-ttl 5`)** | `-5 --set-ttl 5` | Yes | Combines `-5` with hop-limited fake packets for near-edge ISP boxes |
| **Safe Minimal (`-1`, System DNS)** | `-1` | No | Lightest possible footprint; minimal impact on online games and banking |

---

## On-Demand ISP Detection & Smart Advisor

On the **Dashboard**, click **Detect ISP** to query your public ASN/ISP metadata on demand (zero background telemetry; your IP address is never stored or logged). peepDPI recommends the best starting profile and backup preset for your provider, with a one-click **Apply Recommended Profile** button.

---

## Multi-Target Auto Benchmark

Not sure which profile performs best on your connection?
1. Open **Auto Benchmark** in the sidebar.
2. Pick one or more HTTPS test targets (Discord, Roblox, Pastebin, YouTube, GitHub, or add custom domains).
3. Optionally toggle **Include Custom Profiles** and click **Start Benchmark**.
4. peepDPI tests each profile cleanly and ranks them by success rate and average latency, letting you apply the winner in one click.

---

## Custom Profile Builder

Under **Profiles & DNS → Custom Profiles**, you can define your own GoodbyeDPI CLI flags (e.g., `-9 --fake-gen 5 --fake-from-hex ...`) and choose whether built-in DNS redirection is appended. All custom arguments pass through a strict security allowlist before execution.
