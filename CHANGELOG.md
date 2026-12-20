# Changelog

What changed, newest first. Apps pin Kasturi to a release, so each entry says what an app has to do.

## Unreleased

### Added
- **Charts.** Seven parts for dashboards and loan pages, on a new **Charts** page of the site. Nothing changes for an app that does not use them.
  - `Donut` (parts of a whole, at most five slices), `BarList` (rows to compare, names as links), `Columns` (counts per period). Drawn by Recharts.
  - `Ring` (one share, such as repaid), `SegmentedBar` (paid, overdue and left of one amount), `StateSquare` (one instalment's state). Kasturi markup.
  - `InstalmentChart`: one loan's repayment picture. Up to 18 instalments it is a rail of stacked columns; above that a year grid of squares.
  - Every chart is a figure named by its title, described by a sentence made from the data, with a hidden table of every figure. Tooltips open on hover and keyboard focus. Each has a loading shape and a one-line empty state. Right-to-left tenants get mirrored charts.
  - Five series colours, `--kasturi-color-series-1` to `-5` (5 is the neutral "Other"), light and dark.
  - Chart words in all seven languages (`TenantProvider`).
- **New dependency:** `recharts` 3.11.3. An app installing the release file gets it with Kasturi.

### Fixed

- **Switching portal tells the app.** Alt+1 to Alt+9, the rail and the portal menu now call `onNavigate` with the portal's first nav item, the portal already open included, so the page changes with the sidebar. On a phone the menu closes, as it does after a nav item.

## 0.2.0 · 11 Dec 2026 · first release

### Breaking
- **The package is now `@mifos/kasturi`.** Change every import from `kasturi-design-system` to `@mifos/kasturi`. The entry points are the same.
- **Install the release file, not the git repository.** See Quick start in the readme. The file is prebuilt, so install scripts are no longer needed.
- **New home.** The repository is `openMF/mifos-x-design-system` and the site is https://openmf.github.io/mifos-x-design-system/. Old links to the repository redirect; old links to the site do not.

### Added and changed

- **Phone.** Kasturi screens now run at phone width, in a phone browser or an installed web app. Nothing changes for a desk screen.
  - `PhoneShell`: a top bar, the page, one primary action in reach of the thumb, and a tab bar. Built on Astryx AppShell and TopNav.
  - Touch density (`data-density="touch"`, set by `PhoneShell`): controls are 44px, rows 56px, body text 16px.
  - `LedgerTable` stacks each row when it is narrower than 640px (`layout="list"` or `"table"` forces one). The title and the amount share the first line; status chips and details run under them, the full width of the row. A column takes `list: 'title' | 'amount' | 'hidden'` when the defaults do not fit, and `table: 'hidden'` to appear in the stacked row only.
  - `Footing` and `FootingRow` are exported: any sum shown with its parts (a payoff quote, the cost of a loan, what a transfer debits).
  - Seven self-service templates on a phone: home, account, transfer, loan, loan application, repayment, foreclosure. The four flows have a `step` option (enter, review, done). There are now 18 templates.
  - Four field officer templates on a phone: today (cash in hand, meetings, visits), a group meeting's collection sheet, a client visit, a repayment taken at the door. The two flows have the `step` option. There are now 22 templates.
  - Staff screens on a phone. `AppShell` measures itself: narrower than 640px, the rail and sidebar move into a drawer behind a menu button, the title sits above its actions, the right panel covers the page, the density is touch and the status bar keeps the business date. `defaultIsPhone` is a server hint. The eleven staff templates need no phone version; three got wrapping action rows, and the loan schedule, teller transactions and statement say which column leads a stacked row.
  - On a phone `AuditTrailRow` puts the time above the event and each change on two lines, the figure strip of `DepositTerm` and `PostingRun` is two columns, and `DepositTerm` gives today's date its own line.
  - New icon `kasturi:house`.
- **Licence: MPL-2.0.** Kasturi moves from Apache-2.0 to the Mozilla Public License 2.0, the licence of Mifos X and the other Mifos Initiative code. Every source file carries the licence header; the copyright line is "Copyright since 2026 Mifos Initiative". An app that uses Kasturi changes no code. An app that edits a Kasturi file and ships it publishes that file's source under MPL-2.0; the app's own files are not affected.
- **Showcase site.** `site/` builds a GitHub Pages site (`npm run build:site`): 36 pages from foundations to the eleven screens, each example live with its code, following the theme, density and tenant in the top bar.
- **Logo.** Kasturi has a mark: the Kannada letter ಕ (ka), the first letter of ಕಸ್ತೂರಿ. Files are in `brand/`; the site, its favicon, the readme and the Brand guideline cards use it.
- **Readme** leads with what Kasturi is for and why; the reference follows.
- **Review fixes** to the formatters and components (40 code findings, 36 fixed). What an app can notice:
  - `formatMoney` writes a foreign currency with its own symbol (`CA$1,234.50`, `USD 1,234.50` in Mexico), not a bare `$`. The tenant's own currency is unchanged. A value that is not a finite number returns `null`; `formatNumber` and `formatRate` return `—`.
  - `formatDate` and `formatDateTime` accept `YYYY-MM-DD` or a timestamp with `Z` or an offset. Anything else prints `—` instead of a guessed date. A date-only value never prints a time.
  - `parseAmount` refuses an amount whose marks cannot be right for the locale (returns `NaN`) instead of guessing, and reads Bengali, Thai, Myanmar and Khmer digits too. A number passes through.
  - `Money`'s manual scales (`thousand`, `million`, `billion`, `lakh`, `crore`) are gone; `scale="auto"` already picks the tenant's words.
  - Rounding follows the currency's own decimals (three for KWD) in `AccountBalance` and `TillSummary`. Rates round consistently.
  - A busy `Button` no longer submits or navigates. Alt+digit no longer fires while typing in a field.
  - Unknown is never shown as zero: `AgeingIndicator`, `PostingRun`, `LedgerTable`, `DepositTerm`.
  - Screen readers hear "minus" in the tenant's language (`KasturiWords.minus`).
  - CSS: selected ledger rows are `tr[data-selected]` (was `aria-selected`); right-to-left rules use `:dir(rtl)`; `.kasturi-skip` is removed (Astryx draws the skip link).
  - Markup: `AsOfChip` and the `AgentStatus` card are no longer live regions. `CitedFigure` takes `exact`. `KasturiTenant.directionOf` is removed; use the `directionOf` export.
  - The components entry carries `'use client'`, so it imports cleanly from a React Server Component.
- **Templates.** Every amount on the 11 screens goes through `Money`, including the ones inside sentences, so a tenant outside Kenya no longer sees shillings. The render check enforces it.
- **Package.** `react` and `react-dom` are peer dependencies. The usage notes (`components/*/*.prompt.md`) ship in the package.

## 0.1.0 · 04 Dec 2026 · on Astryx

Kasturi became a package on `@astryxdesign/core` 0.7.18. The theme, the 18 components and the 11 templates are TypeScript in this repository; the earlier hand-written token files and preview bundle were retired. Install steps are in the readme.

## Earlier waves (07–08 Oct 2026)

- **Wave 4b/4c.** One shell for every screen (`AppShell`), `Button` and `Section` as the shared building blocks, deposit and teller components (`AccountBalance`, `DepositTerm`, `TillSummary`, `PostingRun`), and eleven templates on the shell: four new (Savings account, Term deposit, Teller till, Interest posting) and seven re-cast.
- **Wave 4a.** Tenant locale (`TenantProvider`, `KasturiTenant`, `KasturiFormat`), locale-neutral defaults, right-to-left, script coverage, plain-language terminology, a multi-country specimen.
- **Wave 3.** Agent states as `AgentStatus`, and the first seven templates. The five-portal shell from this wave was replaced by the seven-portal `AppShell` in Wave 4. Approval steps are composed in templates from existing parts, not added as a component.
- **Wave 2.** KPI tile, Ageing indicator, Money input, Audit trail row.
- **Wave 1.** Tokens, figure grammar, Money, Cited figure, As-of chip, Status chip, Ledger table. Accent ruled as deep indigo `#2D3A8C` / `#8F9BEA`.
