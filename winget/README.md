# WinGet Manifests — peepDPI Global

This directory contains official **Windows Package Manager (`winget`)** v1.6.0 manifests for **peepDPI Global**:

```
winget/manifests/p/peepDPI/peepDPI-Global/<version>/
├── peepDPI.peepDPI-Global.yaml
├── peepDPI.peepDPI-Global.installer.yaml
└── peepDPI.peepDPI-Global.locale.en-US.yaml
```

## Submitting to `microsoft/winget-pkgs`

1. Fork [microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs).
2. Copy `winget/manifests/p/peepDPI/peepDPI-Global/<version>/` into your fork under `manifests/p/peepDPI/peepDPI-Global/<version>/`.
3. Validate locally:
   ```powershell
   winget validate --manifest manifests\p\peepDPI\peepDPI-Global\1.0.7
   ```
4. Open a Pull Request. Once merged, users can install in one command:
   ```powershell
   winget install peepDPI.peepDPI-Global
   ```

> Looking for the Turkey Edition WinGet manifests? See [peepDPI/peepDPI-Turkey](https://github.com/peepDPI/peepDPI-Turkey).
