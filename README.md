# HEN — Horizon Equilibrium Network

Public documentation website and published documents for **HEN (Horizon Equilibrium Network)**, a decentralized public chain designed for long-term, rule-based operation.

> **Scope of this repository:** the documentation website and published documents only.
> The protocol implementation is maintained separately — see [Protocol source](#protocol-source).

## Documents

| Document | Web | Download |
|---|---|---|
| Detailed Project Whitepaper v2.3 (EN) | [whitepaper.html](whitepaper.html) | [.docx](downloads/HEN-Whitepaper-v2.3-EN.docx) |
| Security Vulnerability Disclosure Statement (EN) | [security.html](security.html) | [.docx](downloads/HEN-Security-Vulnerability-Disclosure-EN.docx) |
| Deployment Plan v1.0 (EN · 27 pages) | [deployment.html](deployment.html) | [.pdf](downloads/HEN-Deployment-Plan-EN.pdf) |

Live sites:
- GitHub Pages: https://leehyunseokhen.github.io/HorizonEquilibriumNetwork/
- Mirror: https://37mpnszopjre0riemd4.traesite.cn

## Status

- Whitepaper **v2.3**, public draft, MIT licence.
- Testnet stage: continuous research and engineering validation.
- Smart-contract snippets in the whitepaper are **illustrative and not deployable**;
  no audit or mainnet deployment is claimed.
- No token sale, yield, buyback or price commitment is made anywhere in these documents.

## Repository structure

```
.
├── index.html              # Documentation portal
├── whitepaper.html         # Whitepaper reader (generated static HTML)
├── security.html           # Security disclosure (English edition)
├── assets/
│   ├── style.css
│   ├── app.js
│   └── media/media/        # Figures used by the whitepaper
├── downloads/              # Published .docx documents (English only)
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

The HTML is committed as static output: there is no runtime dependency and no build step
required to serve the site.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Protocol source

The chain implementation, contracts and node software are **not** part of this repository
and are **not published here**. They are transferred privately to a selected lead maintainer
after a trial task and a public handover notice.

This repository publishes the documentation and the website only. It does not claim that
the protocol source is open source.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Documentation fixes, translations and accessibility
improvements are welcome.

## Security

Please do **not** open public issues for unfixed vulnerabilities. See [SECURITY.md](SECURITY.md)
and [security.html](security.html) for the private reporting channel and disclosure timeline.

## Licence

[MIT](LICENSE) © 2026 HEN contributors.
