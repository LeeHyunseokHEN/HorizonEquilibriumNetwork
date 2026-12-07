# HEN — Horizon Equilibrium Network

Research design document for a hypothetical protocol, HEN (Horizon Equilibrium Network), explored over a long operating horizon.

## Documents

| Document | Web | Download |
|---|---|---|
| Mechanism Design — research design document (EN) | [whitepaper.html](whitepaper.html) | [.docx](downloads/HEN-Mechanism-Design-v2.3-EN.docx) |
| Design and Documentation Review Notes (EN) | [security.html](security.html) | — |

## Status

Research stage: design documents and simulations only; no implementation, no running network, no open testnet, no audit, and no launch commitment. No token, allocation, airdrop, whitelist or role is offered.

## Repository structure

```
.
├── index.html              # Documentation portal
├── whitepaper.html         # Research design document
├── security.html           # Design and documentation review notes
├── assets/
│   ├── style.css
│   ├── app.js
│   └── media/media/        # Figure used by the design document
├── downloads/              # Mechanism Design (.docx)
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

The HTML is committed as static output: there is no runtime dependency and no build step required to serve the site.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Documentation corrections and simulation contributions are welcome.

## Review comments

Comments on the design and documentation go through public issues. There is no running system, so no vulnerability-reporting or security-advisory channel is provided. See [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE) © 2026 HEN contributors.
