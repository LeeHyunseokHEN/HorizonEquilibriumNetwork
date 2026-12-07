# Contributing to HEN research documentation

Thanks for helping improve the HEN research design documents. This repository
covers the documentation website and the design documents only.

## What is welcome

- Corrections to reasoning, references, tables or terminology in the design document.
- Documentation and simulation contributions: worked examples, sensitivity
  studies, or reproducible simulation results for a proposed mechanism.
- Accessibility, mobile layout and readability fixes.
- Broken links, typos and consistency fixes.
- Wording improvements to the design-review notes.

## What is not accepted

- Job applications, maintainer or ownership requests, source-code handover
  requests, or partnership and cooperation referrals.
- Price, yield, buyback, listing or investment claims.
- Content that presents the design as an implementation, a running network or
  a deployable product.
- Promotional content for unrelated projects.

## Workflow

1. Open an issue describing the problem and the affected document/section.
2. Fork the repository and create a branch:
   `git checkout -b docs/short-description`
3. Make focused changes. One topic per pull request.
4. For factual or design changes, cite the section or table being discussed and
   the reasoning or reference behind the change.
5. Open a pull request using the checklist below.

## Pull request checklist

- [ ] Change is limited to the stated topic.
- [ ] Links and anchors still resolve.
- [ ] No new price, yield or investment claims.
- [ ] No change that presents the design as a deployed system.
- [ ] Mobile layout checked (narrow viewport).

## Style

- Documents follow the research framing of the design paper.
- Keep the distinction between **illustrative** code and deployable code explicit.
- Dates use ISO format (`YYYY-MM-DD`).

## Review

Documentation changes are reviewed for accuracy, internal consistency and
research framing. Design-sensitive comments may be routed through the public
issue tracker.
