# Contributing to HEN documentation

Thanks for helping improve the HEN public documentation. This repository covers the
documentation website and published documents only.

## What is welcome

- Corrections to facts, numbers, tables or references in the whitepaper.
- Translation improvements (English / Chinese).
- Accessibility, mobile layout and readability fixes.
- Broken links, typos and consistency fixes.
- Security-policy wording improvements (do not include exploit details).

## What is not accepted

- Price, yield, buyback, listing or investment claims.
- Changes that contradict the whitepaper's stated principles
  (no team reserve, no post-genesis privileges, no concealed control).
- Content that discloses unfixed vulnerabilities or exploitable payloads.
- Promotional content for unrelated projects.

## Workflow

1. Open an issue describing the problem and the affected document/section.
2. Fork the repository and create a branch:
   `git checkout -b docs/short-description`
3. Make focused changes. One topic per pull request.
4. For factual changes, cite the section or table being corrected and the source.
5. Open a pull request using the template below.

## Pull request checklist

- [ ] Change is limited to the stated topic.
- [ ] Links and anchors still resolve.
- [ ] No new price, yield or investment claims.
- [ ] Mobile layout checked (narrow viewport).
- [ ] If a `.docx` changed, the corresponding HTML was updated too.

## Style

- Documents follow the wording and terminology of whitepaper v2.3.
- Use "maintainer", not "owner", for project roles.
- Keep the distinction between **illustrative** code and deployable code explicit.
- Dates use ISO format (`YYYY-MM-DD`).

## Review

Documentation changes are reviewed for factual accuracy and consistency with the
whitepaper. Security-sensitive changes may require review through the private channel
described in [SECURITY.md](SECURITY.md).
