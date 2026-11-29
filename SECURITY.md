# Security Policy

## Reporting a vulnerability

**Do not open a public issue, discussion or social-media post for an unfixed vulnerability.**

Use the private channel described in the
[Security Vulnerability Disclosure Statement](security.html) instead.

<!-- TODO: replace with the live private reporting address before publishing. -->
Private contact: _to be announced_

Please include, as far as possible:

- vulnerability summary and severity assessment;
- affected module, protocol rule or interface path;
- affected version or commit;
- environment and minimal reproduction steps;
- potential impact and suggested remediation.

## Scope

- Consensus and fork choice (forks, double spends, state rollback).
- Signature verification and transaction validation.
- P2P networking and denial-of-service resistance.
- Conditional transactions and fail-closed behaviour.
- Ledger conservation and burn/issuance accounting.
- Contract logic as described in the whitepaper (illustrative code only).

## Disclosure timeline

1. **Acknowledgement and triage** — confirm receipt and assess severity.
2. **Fix and verification** — patch, regression and adversarial testing, then a security
   advisory and upgrade instructions.
3. **Public disclosure** — full technical details only after the patch is released and
   node operators have had a reasonable upgrade window.

## Testnet boundary

The testnet is for research and engineering validation. Do not use mainnet production
funds or high-security production keys on the testnet.

## Out of scope

- Reports requiring physical access to a device.
- Social engineering of contributors.
- Issues in third-party dependencies that are already publicly disclosed and patched.
