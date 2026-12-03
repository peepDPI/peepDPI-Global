# Security & Privacy

## Zero-Telemetry Guarantee

**peepDPI Global** is engineered with strict local-first privacy:
- No analytics SDKs, tracking IDs, advertising frameworks, or background ping beacons.
- Settings, custom profiles, and domain lists are stored solely on your local machine (`%APPDATA%\com.peepdpi.global`).
- The **ISP Advisor** and **DNS Speed Benchmark** only make network requests when you explicitly click their buttons, and never store or log your public IP address.

---

## SHA-256 Verified Automatic Updates

When you check for updates or accept an automatic update:
1. peepDPI queries only the official repository: `api.github.com/repos/peepDPI/peepDPI-Global/releases`.
2. Download URLs are strictly restricted to `github.com/peepDPI/peepDPI-Global/releases/download/...`.
3. Before launching any update installer, peepDPI downloads `SHA256SUMS.txt` and verifies the exact **SHA-256 digest** of the downloaded binary. If verification fails, the file is discarded immediately.

---

## Masked In-App Bug Reports

To keep GitHub Issues clean and spam-free:
- Bug reports are opened via **peepDPI Global → Report Bug**, which generates a cryptographically verified report marker.
- Diagnostics summaries and logs are **opt-in (OFF by default)**.
- Any local Windows username paths (`C:\Users\<Name>\...`) are automatically redacted to `C:\Users\<USER>\...` before opening the pre-filled GitHub Issue form in your browser.

---

## Third-Party Open-Source Licenses

peepDPI Global bundles unmodified third-party open-source components under their original licenses:
- **GoodbyeDPI** — Apache License 2.0
- **WinDivert 2.2** — GNU LGPL v3.0
- **uthash / getline** — BSD / Permissive licenses

See [THIRD_PARTY_LICENSES.md](https://github.com/peepDPI/peepDPI-Global/blob/main/THIRD_PARTY_LICENSES.md) and [SECURITY.md](https://github.com/peepDPI/peepDPI-Global/blob/main/SECURITY.md) for complete details.
