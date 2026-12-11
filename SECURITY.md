# Security Policy — peepDPI Global

The security, transparency, and privacy of **peepDPI Global** are core design priorities. Because peepDPI interacts with Windows network settings, DNS-over-HTTPS (DoH), and the open-source `WinDivert` kernel driver, we treat every vulnerability report seriously.

---

## Supported Versions

Only the latest stable release is actively supported with security updates:

| Version | Security Support |
| :--- | :--- |
| `v1.1.x` (Latest) | ✅ Supported |
| `v1.0.x` | ❌ Please update to v1.1.0 or later |
| Older / Unofficial Builds | ❌ Not supported |

---

## Reporting a Vulnerability (Private Disclosure)

**Please do NOT report security vulnerabilities in public GitHub Issues or pull requests.**

Report suspected vulnerabilities privately via:

- **GitHub Private Vulnerability Reporting:** [Report a vulnerability](https://github.com/peepDPI/peepDPI-Global/security/advisories/new)
- **Email:** `info@peepdpi.com`

Please include:
1. Affected version (`peepDPI Global v1.x.x`) and Windows version/build.
2. Clear reproduction steps or proof-of-concept.
3. Expected security impact (e.g., command injection, privilege escalation, update integrity bypass).

We aim to acknowledge reports within **72 hours**.

---

## Security & Privacy Architecture

- **Zero Telemetry:** peepDPI does not collect analytics, usage metrics, browsing history, or crash dumps.
- **Strictly On-Demand Network Calls:**
  - **Update Checks:** Contacts only `api.github.com/repos/peepDPI/peepDPI-Global/releases` (can be disabled in Settings).
  - **Automatic Updates:** Downloads installers exclusively from `github.com/peepDPI/peepDPI-Global/releases/download/...` and verifies the exact SHA-256 hash against `SHA256SUMS.txt` before execution. Since v1.1.0 the updater fails closed: if `SHA256SUMS.txt` is missing, unreadable, or has no entry for the installer, the update is cancelled and nothing is run.
  - **ISP Advisor (Optional):** Only queries public ASN metadata (`ipwho.is` / `ipapi.co`) when the user explicitly clicks **Detect ISP**. Your public IP address is never logged or persisted to disk.
  - **DNS Speed Benchmark (Optional):** Sends standard RFC 1035 UDP DNS queries for `example.com` directly to well-known public resolvers only when clicked.
- **Command Injection Protection:** All custom CLI profile flags, domain blacklist entries, and Windows adapter DNS inputs are validated by strict allowlists before launching `goodbyedpi.exe` or PowerShell/netsh commands.
- **Masked Bug Reports:** Optional diagnostics and logs in the in-app Bug Report screen default to OFF and automatically scrub Windows usernames (`C:\Users\<USER>\...`).

---

## Verifying Official Downloads

Verify any downloaded setup or portable archive against the official `SHA256SUMS.txt` attached to each GitHub Release:

```powershell
Get-FileHash .\peepDPI-Global_1.1.0_x64-setup.exe -Algorithm SHA256
```

Download peepDPI Global **only** from [GitHub Releases](https://github.com/peepDPI/peepDPI-Global/releases) or [peepdpi.com](https://peepdpi.com).
