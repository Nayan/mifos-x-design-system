<img src="brand/kasturi-icon.svg" width="72" height="72" alt="Kasturi logo: the Kannada letter ka">

# Kasturi

[![check](https://github.com/openMF/mifos-x-design-system/actions/workflows/check.yml/badge.svg)](https://github.com/openMF/mifos-x-design-system/actions/workflows/check.yml)
[![License: MPL-2.0](https://img.shields.io/badge/license-MPL--2.0-2D3A8C)](LICENSE)

**A design system for software that moves money.** Core banking, lending, deposits, teller, collections and accounting screens, built from one set of parts. Kasturi is the design system for **Mifos X**: an [Astryx](https://github.com/meta/astryx) theme plus a financial layer for Mifos X apps built in React. It is not the app itself: the Mifos X web app is written in Angular and keeps Angular Material. Open source under MPL-2.0.

**[See it live](https://openmf.github.io/mifos-x-design-system/)**: every component, pattern and screen, running, with its code. · [The 22 screens](https://openmf.github.io/mifos-x-design-system/?p=screens) · [Quick start](#quick-start) · [Reference](#reference)

[![The Kasturi showcase site: the overview page with the same figures written for five tenants](.github/readme/overview.png)](https://openmf.github.io/mifos-x-design-system/)

> A general design system gives you a table and a text field. Kasturi gives you a ledger and an amount.

## Why Kasturi

Financial screens go wrong in ways other screens do not. A figure shows the wrong sign. A total does not foot. Yesterday's balance is read as today's. Red means a debit on one screen and overdue on the next. An amount is typed with one zero too many, and posts. Operators use these screens eight hours a day and every figure on them is real money, so a misread figure is a loss event, not a UX bug.

A team that builds on a general design system has to settle each of these itself, screen by screen, and every team settles them a little differently. Kasturi settles them once, inside the components. A developer places a `Money` or a `LedgerTable` and the rules come with it.

### What you stop deciding

| The question every team answers | What Kasturi ships |
|---|---|
| **How is an amount written?** | `Money` is a component, not a string. Symbol, grouping and decimals come from the tenant. The minus is a true minus sign (U+2212). Accounting views get Dr and Cr. Large figures are scaled, with the exact amount on hover. Not available, zero and still loading each look different, so a missing balance is never read as nil. |
| **What changes in the next country?** | One `TenantProvider` sets locale, currency, time zone, digits and direction. Every figure, date and layout beneath it follows: lakh and crore in India, no decimals for the CFA franc, right to left in Arabic. Ten tenants and 158 format rules are checked on every pull request. |
| **Can this number be trusted?** | `CitedFigure` states the source, the record and the formula behind a figure. `AsOfChip` states when it was computed and for which business date. A stale figure says it is stale and offers a refresh. |
| **What does red mean here?** | Status, money direction and ageing are three separate colour families. A debit is never red; red is kept for what is wrong. Each family carries a shape or a word, and still reads when printed in grayscale. |
| **Does the table foot?** | `LedgerTable` puts totals in a band above the rows, never in a footer that scrolls out of sight. Reversed rows are struck through and read out as reversed. A row that cannot be selected says why. It works from the keyboard and has a print mode. |
| **What stops a wrong amount?** | `MoneyInput` reads the amount back in words, so a slipped zero is seen before posting. Over a limit, the error states the limit and by how much. Buttons name the outcome and the amount. The confirm step restates amount, payee and date. A disabled action says why. |
| **Who did this, and was it a person?** | `AuditTrailRow` records actor, role, branch, each value before and after, the reason and the event. An agent is marked as an agent. `AgentStatus` shows what an agent is doing as a word and a shape, and when it needs a person. |
| **What does a banking screen look like?** | The modules are built: an available balance that foots, a term deposit, a teller till with its count, a posting run, portfolio ageing, KPI tiles. Twenty-two complete screens put them together: eleven for staff, from a loan account to a statement, seven for a client on a phone and four for a field officer. |

### Who it is for

- **Teams building a React app on Mifos X.** The terms, the seven portals and the screens already match the product.
- **Lenders and fintechs** building origination, servicing or collections consoles.
- **Banks, SACCOs, microfinance institutions and credit unions** building teller, deposits and back-office screens.
- **Products deployed in more than one country.** A new currency, script or direction is a tenant setting, not a redesign.
- **Teams that build with coding agents.** Every component ships a short usage note written for an agent to read, and `SKILL.md` is the entry point.

Kasturi began on the staff side: the consoles that tellers, loan officers, accountants and operations teams use all day. The same parts now reach the phone: `PhoneShell`, a touch density, seven self-service screens and four for a field officer's round, for a phone browser or an installed web app. The staff screens adapt too: on a phone `AppShell` puts its navigation behind a menu button and every `LedgerTable` stacks its rows. It is not a native app kit (the Mifos mobile apps are Kotlin), and it is not a marketing-site theme.

### Built on Astryx, not beside it

Kasturi is a theme and a layer, not a fork. Astryx is Meta's open-source React design system (MIT): more than 170 accessible components, used here as they ship. Kasturi gives them its tokens and adds only what finance needs.

- Token names are Astryx's own, so anything built for Astryx takes the Kasturi look without a change. Kasturi's additions are prefixed `--kasturi-`.
- Each new Astryx release is checked every week. A renamed token or prop fails the build before it reaches an app.
- An institution's brand is the accent tokens alone. Status, direction and ageing colours never move, so meaning stays the same in every deployment.

*कस्तूरी (musk): unmistakable in the smallest quantity, impossible to counterfeit.* One accent, used sparingly. Trust earned by construction, never by decoration.

## What is inside

| | |
|---|---|
| **20 banking components** | `Money` · `MoneyInput` · `CitedFigure` · `AsOfChip` · `StatusChip` · `KpiTile` · `AgeingIndicator` · `LedgerTable` · `AuditTrailRow` · `AgentStatus` · `AccountBalance` · `DepositTerm` · `TillSummary` · `PostingRun` · `Footing` · `AppShell` · `PhoneShell` · `Section` · `Button` · `TenantProvider` |
| **7 chart parts** | `Donut` · `BarList` · `Columns` · `Ring` · `SegmentedBar` · `InstalmentChart` · `StateSquare` |
| **Astryx, themed** | Every Astryx component (Dialog, Drawer, Table, Selector, DateInput, Toast …) under the Kasturi theme, imported straight from `@astryxdesign/core`. |
| **22 screens** | For staff, at a desk: Portal workspace · Client 360 · Savings account · Term deposit · Interest posting · Loan account · Disbursal entry · Collections worklist · Portfolio dashboard · Teller till · Statement of account. For a client, on a phone: Home · Account · Transfer · Loan · Loan application · Repayment · Foreclosure. For a field officer, on a phone: Today · Collection sheet · Client visit · Repayment |
| **6 patterns** | Table view · Entry form · Confirm before posting · Approval step · Record drawer · KPI strip. Each is one file to copy, on the [site](https://openmf.github.io/mifos-x-design-system/?p=table-view). |
| **Foundations** | 29 guideline cards: colour, type, space, motion, figure grammar, direction, terminology. |
| **Formatters** | `@mifos/kasturi/format`: money, dates, rates, amounts in words, amount parsing. No React, so they run on a server. |
| **For agents** | `SKILL.md` and one usage note per component (`components/*/*.prompt.md`). |

| Loan account | Portfolio dashboard | Teller till |
|---|---|---|
| [![Loan account screen](.github/readme/loan-account.png)](https://openmf.github.io/mifos-x-design-system/templates/loan-account/index.html) | [![Portfolio dashboard screen](.github/readme/portfolio-dashboard.png)](https://openmf.github.io/mifos-x-design-system/templates/portfolio-dashboard/index.html) | [![Teller till screen](.github/readme/teller-till.png)](https://openmf.github.io/mifos-x-design-system/templates/teller-till/index.html) |

The same loan account for a tenant in the Emirates, dark and dense. No screen code changed; the tenant did.

[![Loan account in Arabic, right to left, dark theme, dense rows](.github/readme/loan-account-ar.png)](https://openmf.github.io/mifos-x-design-system/templates/loan-account/index.html?theme=dark&density=dense&locale=ar-AE)

## Quick start

Kasturi installs from a GitHub release. The file is already built: nothing compiles on your machine, and install scripts can stay off. It needs Node 22.18 or newer and React 19.

```bash
npm install https://github.com/openMF/mifos-x-design-system/releases/download/v0.2.0/mifos-kasturi-0.2.0.tgz react react-dom
```

Your `package.json` pins that exact file and `package-lock.json` records its checksum. To move to a newer release, change the URL.

**React only.** Kasturi's components are React 19, because Astryx's are. The formatters (`@mifos/kasturi/format`) import no React and run wherever `Intl` does.

Then, once, at the top of the app:

```tsx
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@mifos/kasturi/theme.css';
import '@mifos/kasturi/fonts.css';
import '@mifos/kasturi/kasturi.css';
import '@mifos/kasturi/components.css';

import { Theme } from '@astryxdesign/core/theme';
import { kasturiTheme } from '@mifos/kasturi/theme';
import { TenantProvider, AppShell, Money } from '@mifos/kasturi';
import { formatMoney } from '@mifos/kasturi/format';   // no React; safe on a server

<Theme theme={kasturiTheme} mode="light">
  <TenantProvider locale="en-KE" currency="KES" timeZone="Africa/Nairobi">…</TenantProvider>
</Theme>
```

- Keep the six stylesheets in that order. Put `data-astryx-theme="kasturi"` on `<html>` so the page background takes the theme too.
- Astryx parts (Dialog, Selector, Table …) come straight from `@astryxdesign/core`, which arrives with Kasturi at the version Kasturi was checked against. Do not install another version beside it: `npm ls @astryxdesign/core` must show one.
- Your bundler has to follow CSS `@import`s into `node_modules` and copy font files. Vite, webpack and esbuild all do.
- Dark mode: `mode="dark"` on `<Theme>`, or `data-theme="dark"` on any ancestor. Dense: `data-density="dense"` on the screen root. Touch, for a phone: `PhoneShell` sets `data-density="touch"` itself, and so does `AppShell` when it is narrower than 640px.

**Entry points:** `@mifos/kasturi` (components) · `/format` (formatters and tenant settings) · `/theme` (the Astryx theme object) · `/theme.css` · `/fonts.css` · `/kasturi.css` · `/components.css`.

To start from a finished screen, copy one of the twenty-two in `templates/`: each is one `.tsx` file, on `AppShell` for staff or on `PhoneShell` for a phone.

## Run this repository

```bash
npm install
```

```bash
npm run build:site
```

```bash
python3 -m http.server 8765 --directory _site
```

Then open `http://localhost:8765`. That is the same site GitHub Pages serves. For the cards and templates alone, `npm run build:preview` and serve the repository root: `templates/index.html`, any `components/*/*.card.html`, any `guidelines/*.html`. The cards compile their examples in the browser with Babel loaded from unpkg (pinned, with an integrity hash), so they need a network connection.

`npm run check` is the gate. It checks that the built theme is current, type-checks everything, builds the library, formats money and dates for ten tenants against 158 rules, renders every component, template and site page, and fails on the first thing that is off. It runs on every pull request.

---

# Reference

The canon. Agents and contributors read this before building a screen.

## The shell — every screen sits in it

**One scaffold.** Every screen is `<AppShell>`; nothing builds its own frame. In this repository each sample and template also sits in `<BrowserFrame>`, preview chrome that is not part of the package (`bare` drops it). The frame lays the app out at a real browser viewport (1440×900 by default) and scales it to fit, so previews keep production proportions at any size.

- **Rail (56px).** Institution mark, one icon per portal (Home, Clients, Deposits, Lending, Teller, Accounting, Admin — `KasturiPortals`), then search, notifications, account. Active portal: accent-muted tile + 2px accent edge. Alt+1–7.
- **Portal sidebar (260px).** Portal switcher at the top, nav groups with counts; footer with the branch switcher, the signed-in user (avatar, name, role), sign-out and collapse. Collapses itself under 1024px; `[` toggles; the `sidebar` prop sets either state (`[` and the collapse button still toggle it).
- **No top bar.** Breadcrumb, title, record ID, status chip, meta line, actions and page tabs live *inside* main, on the page background, and scroll with the page. Tabs only when each tab holds content the first view does not; a page with one view has no tabs.
- **Right panel (320px), only when there is something to say.** Agent first, then context (the `panel` prop). An idle agent is never a panel; it shows only as the status-bar chip. Docked at ≥1240px, an overlay below. Omit `agent` and panel children and it does not exist. `]` toggles; the status bar carries the agent state.
- **Status bar (28px).** Institution · branch, business date and day state, shortcuts, environment (non-production tinted), core version, last sync, agent toggle.
- **Square outer layout.** Shell regions and page sections (`Section`) have radius 0 and hairline borders. Only controls, chips and the browser window are rounded. KPI strips are one `Section` with tiles divided by 1px gaps, not floating cards.
- **Templates link to each other** through `links` (nav id → href), so the eleven staff templates click through as one prototype. The eleven phone templates do the same through their tab bars and buttons (seven for a client, four for a field officer), and a flow (transfer, apply, repay, close early, collection sheet, field repayment) has a `step` option: enter, review, done. A bar above each page sets theme, density and tenant locale (en-KE, fr-SN, ar-AE, es-MX, en-IN), plus that template's own states. The choices sit in the address, so they follow you from page to page. `?frame=none` drops the browser chrome and `?panel=closed` shuts the right panel.

## Global by construction

**Tenant locale.** One config gives every figure its currency, locale, time zone, digits and direction. Resolution order: component prop → nearest `TenantProvider` → `KasturiTenant.apply()` / `<html lang dir data-kasturi-currency data-kasturi-time-zone data-kasturi-digits>` → `en-US · USD · UTC`. A server render cannot read `<html>`, so it needs a `TenantProvider`. Mifos X mapping: locale ← the user's `locale`; currency ← the account's or office's currency code; time zone ← the tenant `timezoneId`. Pass `currency` on a component only when that figure differs from the tenant (a USD account in a KES tenant). Never hard-code a currency or locale.

**Formatting is Intl, not hand-built.** Symbol position (`Ksh 1,234.50` · `1 234 F CFA` · `R$ 1.234,50` · `1,234.50 د.إ.‏`), grouping, decimal mark, compact scale words and month names all come from `Intl` for the resolved tenant. Kasturi overrides one thing: the minus is U+2212. `KasturiFormat.money/number/date/dateTime/rate/parseAmount` expose the same rules to non-React code.

**Digits.** A tenant setting: `latn` (default), `native` (the locale's own — Arabic-Indic for `ar`, Devanagari for `hi`/`mr`/`ne`, Thai for `th`), or an explicit numbering system. Typed amounts are read in Latin, Arabic-Indic, Persian, Devanagari, Bengali, Thai, Myanmar and Khmer digits, whatever the setting. The locale's own mark is the decimal; where the locale groups with a space, either mark is. A grouping mark in an impossible place is refused, never guessed.

**Calendar.** Gregorian only (ruling 08 Oct 2026). Dates always show the month as a word; order follows the locale (`07 Oct 2026`, `Oct 07, 2026`, `07 oct. 2026`). A numeric month is banned: `07/10/26` is 7 October in Nairobi and 10 July in Chicago. Times are 24-hour with a zone unless the tenant sets `hourCycle="h12"`.

**Direction.** `dir` follows the locale (ar, he, fa, ur, ps…). Components use logical properties only (inline-start/end for margin, padding, inset, border, text-align); money columns align to *end*. Glyphs that point along the reading line mirror: the five directional `kasturi:` icons (undo, log-out, arrow-left, arrow-right, arrow-left-right) flip by themselves; an Astryx chevron or `externalLink` placed directly in Kasturi markup needs `data-kasturi-flip`. Clocks, checks, up/down arrows, ageing shapes and chart time axes never mirror. Figures, identifiers and timestamps are bidi-isolated; identifiers stay LTR.

**Scripts.** IBM Plex Sans covers Latin, Cyrillic, Greek and Vietnamese; Plex Sans Arabic (also Urdu, Persian), Hebrew, Devanagari and Thai load only when their glyphs appear (`unicode-range`); CJK falls through to the platform face. Under `[lang|="ar"]`, Indic and Thai, body leading rises to 1.71 and overline tracking drops to 0 (tracking breaks Arabic joining). Uppercase overlines apply to cased scripts only.

**Words.** Product copy is translated by the host (Mifos X ships per-language catalogues). The words that sit inside a figure (Dr/Cr, "as of", "Refresh", "Current", "minus") come from `KasturiWords`, which carries en, fr, es, pt, ar, sw, id and takes more with `register()`. The longer labels some components print ("Available balance", "Posted only", "Matures in") are English only today: see Known gaps. Write source strings that survive translation: no idioms, no sentence built from fragments, a placeholder for every figure. On-screen terms are plain language mapped to Mifos X terms (*Terminology* card): Client not Borrower, Instalment not EMI, Non-performing not NPA, Direct debit not NACH, Branch for the Mifos X office.

---

## Inheritance from Astryx

If Astryx already has it, Kasturi uses it. If Astryx leaves it open, Kasturi decides it. Kasturi never contradicts Astryx. Every addition is prefixed `--kasturi-`.

**Inherited (names and structure unchanged)**
- `--color-*` semantic tokens (accent, on-accent, background-{body,surface,card,popover,muted,inverted}, text-*, icon-*, border, border-emphasized, overlay{,-hover,-pressed}, success/warning/error with -muted and on-*, skeleton, track, shadow). *One vocabulary for people and agents; Kasturi changes values only.*
- Categorical hues × {background, border, icon, text}: values unchanged. *Grouping colours with no financial meaning.*
- `--color-data-*` chart tokens: values unchanged. *Already accessible; Kasturi adds one rule: the first series is never the accent.*
- `--spacing-0…12` on the 4px grid: values unchanged. *Spacing tiers grow with grouping.*
- `--size-element-sm/md/lg` = 28/32/36. *Controls and rows share one baseline.*
- `--radius-inner/element/container/page/full` = 4/8/12/28/9999. *Concentric radius; the radius recipe {base 4, ×1} leaves the scale as it is.*
- `--shadow-low/med/high` + inset ring family. *Structure unchanged; the rings are tinted with the accent.*
- `--duration-*` bands + `--ease-standard`. *Kasturi sets the recipe {fast 125, medium 300, slow 700, ratio 0.75}; the ease has no overshoot.*
- `--font-*`, `--font-size-*`, `--font-weight-*`, `--text-*` roles (heading 1–6, body, large, label, code, supporting, display 1–3). *Scale base 14 × 1.2; Kasturi swaps the families to IBM Plex.*
- `--focus-outline-*`: 2px accent at 3px offset. *Unchanged.*
- State representations: hover alpha overlay (fields: emphasized border + inset ring), pressed `scale(0.98)` + pressed overlay, focus-visible ring, selected in the five Astryx styles, disabled with `disabledMessage`, loading skeleton with stable dimensions, processing spinner, status in three prominence tiers. *Verbatim.*
- Layout rules: dense data is rows (Table, List/Item), edge-to-edge with dividers. Card is for widgets and settings groups. Badge is for counts; StatusDot/Token carry status. Layouts are frame-first.
- Principles: guidance over enforcement; strong documented conventions; one system for humans and AI; earned by measurement.

**Kasturi decides (values) / adds (`--kasturi-` tokens)**
- Colour values for every semantic token: cool neutrals tinted toward indigo, high contrast, designed dark column (`src/theme.ts`).
- `--kasturi-color-credit|debit` (+ `-muted`, `on-*`): money direction. Astryx has no direction concept.
- `--kasturi-color-age-1…5` (+ `-muted`): ageing ramp. Astryx has no ageing concept.
- `--kasturi-color-agent-muted`: the single agent surface. Astryx names agent states but leaves their visuals open.
- `--kasturi-color-cite-underline`: dotted provenance underline.
- `--kasturi-text-figure|kpi|id|overline-*`: figure type roles.
- `--kasturi-row-height`, `--kasturi-control-size`, `--kasturi-cell-padding-*`, `--kasturi-chip-height`, `--kasturi-band-padding`: three density sets (Comfortable, Dense under `[data-density="dense"]`, Touch under `[data-density="touch"]`). Comfortable and Dense map to Astryx density `balanced` / `compact`. Touch also re-values Astryx's control sizes (44px) and type scale (16px body) inside its scope.
- `--kasturi-z-*`: the Astryx elevation order as numbers.
- `--text-heading-6-size` pinned to 12px, because body text is never under 12px. Display roles set to 500 (no light weights).

### Theme recipe (a summary; `src/theme.ts` is the source)

```ts
defineTheme({
  name: 'kasturi',
  // colour: every token is set explicitly in src/theme.ts. Accent #2D3A8C (light) / #8F9BEA (dark), cool neutrals, high contrast.
  typography: { scale: { base: 14, ratio: 1.2 }, body: { family: 'IBM Plex Sans' }, heading: { weight: 'semibold' }, code: { family: 'IBM Plex Mono' } },
  radius: { base: 4, multiplier: 1 },
  motion: { fast: 125, medium: 300, slow: 700, ratio: 0.75 },
});
```
White-label: the accent is one seed per tenant; nothing else moves.

---

## The three colour families, kept apart

1. **Status** (Astryx success / warning / error; info uses Astryx blue): the outcome of a process. *KYC pending, payment failed, direct debit active.*
2. **Money direction** (`--kasturi-color-credit` teal, `--kasturi-color-debit` copper): inflow and outflow. **A debit is not an error**, so it is never red. Sign is carried first by the glyph (+ / U+2212) and the label (Cr / Dr); colour is the third channel.
3. **Ageing** (`--kasturi-color-age-1…5`): current → 1–30 → 31–60 → 61–90 → 91+ days (or the tenant's buckets). The shape progression **dot → half → full → ring → square** is the grayscale channel.

Every chip = tint + 6–8px mark (dot, glyph or shape) + dark text label. Never a solid fill, never a bare tint, never colour alone. The accent is never used for money meaning and is never the first chart series.

**Measured contrast floors (both modes):** primary text ≥ 7:1 (17.9 light / 13.7 dark on surface) · secondary ≥ 4.5:1 (7.8 / 7.6) · emphasized border ≥ 3:1 (3.6 / 3.9) · hairline ≥ 1.4:1 (1.48 / 1.53) · surface vs body ≥ 1.15:1 (1.17 / 1.17) · focus ring ≥ 3:1 (9.8 / 6.3). The live audit is the *Contrast audit* card.

---

## The grammar of figures

1. **Currency and locale.** Symbol position, grouping and decimal mark come from the tenant locale: en-KE `Ksh 1,234,567.50` · fr-SN `1 234 568 F CFA` · pt-BR `R$ 1.234.567,50` · en-IN `₹12,34,567.50`. Headline scale words come from the locale's compact form (`Ksh 372.74M`, `₹37.27Cr`, `372,74 M F CFA`) and the exact figure is one hover away. Lakh and crore only for `*-IN`; never elsewhere.
2. **Precision.** Minor units always shown in ledgers, statements and anything that posts. KPIs round only when the exact figure is on hover.
3. **Sign.** U+2212 minus (`−₹4,567.25`), never hyphen-minus, never parentheses alone. Dr/Cr suffix where the domain uses it. Never colour alone.
4. **Alignment.** Right- and decimal-aligned, tabular digits (Plex Sans digits are tabular by construction). Totals sit in a band **above** the table, never a footer row. Totals must foot; if rounding breaks the sum, show the rounding line.
5. **Time and identity.** Every figure region carries an as-of (`as of 07 Oct 2026 18:42 EAT`); business date and computed-at are paired where they differ; stale is a designed state. Dates show the month as a word in locale order; timestamps always carry a zone. Identifiers in Plex Mono, never wrapped, copyable in one click.
6. **Nothing is ambiguous.** Zero `Ksh 0.00`, null `—`, not-yet-computed = skeleton. Null is never zero. Rates state their basis (`12.5% p.a., reducing`). Percentages show one or two decimals (`formatRate`); tables, KPI tiles and ageing fix one. Basis points where the domain uses them.
7. **A money value never animates.** No counting up, no streaming digits. A figure appears whole or as a skeleton.
8. **Screen readers** hear the locale's currency-name form ("minus 4,567.25 Kenyan shillings", "372.74 million Kenyan shillings"), not symbols.

All of this is implemented once in `src/format/` (`formatMoney`, `formatDate`, `formatDateTime`, `formatRate`, `formatNumber`, `parseAmount`, exposed as `KasturiFormat`), with the tenant resolution beside it in `src/format/tenant.ts`. It needs no React. Every Kasturi component formats through it.

---

## Content fundamentals

- **Outcome verbs.** "Post Ksh 4,860.00", "Disburse Ksh 350,000.00", "Reverse entry". Never "Submit", "OK", "Confirm" on its own.
- **Sentence case** everywhere. All-caps only in 11px overlines (`LOAN BOOK OUTSTANDING`).
- **Length.** Field label ≤ 3 words. Button ≤ 3 words (the amount counts as one). On-canvas help ≤ 12 words. No paragraphs on canvas.
- **Errors** say what happened and what to do next: "Payment not posted. Beneficiary name does not match. Edit the name and retry."
- **Busy labels name the act:** "Posting…", "Refreshing…", "Reconciling 14 allocations".
- **Empty states teach:** "No postings on 07 Oct 2026 for Kisumu Central. Change the value date to see earlier days." "No data found" is banned.
- **No** emoji, exclamation marks, reassurance copy ("Don't worry"), or first-person agent voice ("I've reconciled…"). The agent is described in the third person by its job: "Reconciliation agent matched 12 of 14 allocations."
- **Address:** the interface speaks to the operator as "you" only when it must; most copy is a plain statement of fact.
- **Confirmations restate** amount, counterparty and date before anything posts.

## Visual foundations

- **Colour.** Cool neutrals tinted toward indigo; nothing is pure black or white. One accent (deep indigo), only for the primary action, active nav/tab/selection, links and focus. Status, direction and ageing are separate families (above). High contrast, measured.
- **Type.** IBM Plex Sans for all UI and figures; IBM Plex Mono only for identifiers and code, never for words and never under 12px. Weights: 400 body · 500 labels, data and money · 600 headings · 700 strong. No display face, no italics, no light weights. Money is set one weight heavier than the text around it.
- **Spacing.** Astryx 4px grid; tiers grow with grouping (label → input 4, field → field 12, group → group 24, section → section 40). Three densities: Comfortable (rows 44, controls 32), Dense (rows 36, controls 28) and Touch for phones (rows 56, controls 44, body text 16px). One density per screen.
- **Backgrounds.** Flat. Body sits one step darker than surfaces (≥ 1.15:1), so layers read without shadows. No images, gradients, textures, patterns or illustrations on working surfaces.
- **Cards.** Surface fill, 1px hairline, `--radius-container` (12px), no shadow at rest. Card is for widgets and settings groups only; tables and lists run edge-to-edge with dividers.
- **Borders.** Hairline `--color-border` for dividers (≥ 1.4:1); emphasized `--color-border-emphasized` for inputs, checkboxes and anything interactive (≥ 3:1).
- **Elevation.** Shadows only for things that float: popovers and dropdowns (`--shadow-med`), dialogs (`--shadow-high`). Order: base < dropdown < sticky < overlay < toast < tooltip.
- **Corner radii.** Inner 4 (chips, checkboxes, tooltips) · element 8 (buttons, inputs, popovers) · container 12 (cards, panels) · page 28. Concentric: inner = outer − gap.
- **Hover.** An alpha overlay (`--color-overlay-hover`) composited over whatever is beneath; fields add an emphasized border + inset ring. **Pressed:** `scale(0.98)` + `--color-overlay-pressed`. **Focus:** 2px accent outline at 3px offset. **Selected rows:** Astryx "filled" style in `--color-accent-muted`. **Disabled:** reduced contrast plus a reason in words.
- **Motion.** fast 125 / medium 300 / slow 700 ms, `--ease-standard`, no bounce, transform and opacity only, reduced motion collapses to 0. Spinners are the only continuous motion. Figures never animate.
- **Agent surface.** `--kasturi-color-agent-muted` only ever sits on a surface, never directly on the body.
- **Transparency and blur.** Alpha only for overlays, hover/pressed tints and dark-mode muted fills. No blur, no glassmorphism.
- **Imagery.** None in the product. If a tenant brings imagery it stays out of figure regions.
- **Never:** gradients, glow, glassmorphism, decorative motion, AI purple, emoji, coloured left-border cards, chat bubbles as the home of a money action.

## Iconography

- **Set:** Lucide (ISC), the library Astryx's themes register through their icon registry. 24px grid, 2px stroke, round caps and joins, outline only. Rendered at 12–16px in the UI.
- **Files:** `src/icons.ts`, the Kasturi theme's icon map: 60 Lucide glyphs under Astryx's 30 built-in names and 30 `kasturi:` additions. Astryx's `Icon` renders them.
- **Use:** icons sit beside a text label. They never carry status alone: status pairs a token with an icon or a word. Row states use one glyph each: flag (flagged), undo-2 (reversed), clock (overdue).
- **No** emoji, no icon fonts, no PNG icons, no illustrations. Unicode is used for typographic signs only: U+2212 minus, U+2014 em dash for null, the middle dot `·` as a separator, and currency symbols.
- To add a glyph, import it from `lucide-react` in `src/icons.ts` under a `kasturi:` name. Do not draw icons.

---

## Components

Source: `src/components/<Name>.tsx`, exported from `src/components/index.ts`. Each one's card and usage note: `components/<name>/`.
Boolean props follow Astryx's convention: `isLoading`, `isDisabled`, `hasLegend`. One older name is an exception: `drcr` on `Money` and on a `LedgerTable` column.

**Figures**
- `Money` — the figure primitive: amount, currency, scale, sign, precision, Dr/Cr. Variants inline / column / kpi / delta. Astryx Tooltip, Skeleton. → `components/money/`
- `MoneyInput` — amount entry with currency prefix, words read-back, limit errors that state the overage. Astryx InputGroup + TextInput. → `components/money-input/`
- `CitedFigure` — any figure with provenance (source, record, formula, computed-at) on hover or focus; inline in print. Astryx HoverCard + MetadataList. → `components/cited-figure/`
- `AsOfChip` — business date vs computed-at; fresh / stale / refreshing. Astryx Icon + Link. → `components/as-of-chip/`
- `KpiTile` — headline figure, delta with basis and polarity, provenance, as-of. Astryx Card. → `components/kpi-tile/`

**Status and tables**
- `StatusChip` — status, money-direction and ageing families. Kasturi markup: the recipe and the ageing shapes are fixed above. → `components/status-chip/`
- `AgeingIndicator` — DPD distribution bar + legend, or inline DPD; shape carries the bucket. Kasturi markup. → `components/ageing-indicator/`
- `LedgerTable` — Table with money, number and rate columns (all end-aligned, tenant-formatted), totals band above, sticky opaque header, selection column, row states, keyboard j/k/space/enter, Comfortable and Dense, print mode. On a phone it stacks each row by itself (narrower than 640px; `layout="list"` or `"table"` forces one): the text column leads, the amount ends the row, and under them run the status chips and the details. A column takes `list: 'title' | 'amount' | 'hidden'`, or `table: 'hidden'` to appear in the stacked row only. Astryx Table parts, CheckboxInput, EmptyState, Skeleton, IconButton. → `components/ledger-table/`
- `AuditTrailRow` — immutable event: when, who (person / system / agent), what, before → after, reason. Kasturi markup. → `components/audit-trail-row/`
- `AgentStatus` — agent-state guideline as a component: idle · working · needs input · done · paused, with progress, confidence (a word plus its basis) and source IDs. Third person, on the one agent surface. Astryx Spinner, Link, ProgressBar. → `components/agent-status/`

**Charts** (Donut, BarList and Columns are drawn by Recharts; the rest is Kasturi markup. Each is a figure with a sentence and a hidden table of its figures.)
- `Donut` — parts of a whole: total in the middle, legend with amount and share; from the sixth part on the smallest fold into Other. → `components/donut/`
- `BarList` — one bar per named row from a shared start line, figure at the bar's end; with `onOpenRow` each name is a link. `tone="ageing"` takes the ageing colours. → `components/bar-list/`
- `Columns` — counts or amounts per period; a figure only on the largest and the current column; a period still running is lighter. → `components/columns/`
- `Ring` — one share as an arc, with your words in the middle; no share reads "Not available". → `components/ring/`
- `SegmentedBar` — paid, overdue, left and written off of one amount, in words at its end. → `components/segmented-bar/`
- `InstalmentChart` — one loan's instalments: a rail of stacked columns (principal, interest, fees; pale until paid) up to 18, a year grid of squares above that. Hover or keyboard card per instalment. → `components/instalment-chart/`
- `StateSquare` — one instalment's state as a shape: paid, paid late, overdue (filled to the share paid), next, later, written off, rescheduled. → `components/state-square/`

**Deposits and teller**
- `AccountBalance` — ledger − uncleared − holds − minimum + overdraft = available, with holds itemised and a warning when core disagrees. → `components/account-balance/`
- `DepositTerm` — fixed / recurring deposit term track, rate basis, maturity amount, instalment strip, early-closure payout. → `components/deposit-term/`
- `TillSummary` — till position and cash count by denomination with variance in words. Astryx TextInput, ProgressBar. → `components/till-summary/`
- `PostingRun` — interest / charge posting run: counts, amounts, stages, exceptions. Astryx Stepper, ProgressBar. → `components/posting-run/`

**Shell and building blocks**
- `AppShell` — rail, portal sidebar, in-page header, optional agent/context panel, status bar; props `actions` and `panel`; `tenant` scopes locale for everything inside. On a phone (the shell narrower than 640px) the rail and sidebar move into a drawer behind a menu button, the panel covers the page and the density is touch. Astryx AppShell, SideNav, Layout, Breadcrumbs, TabList. → `components/app-shell/`
- `Section` — square content region with header (title, count, as-of, actions); `padding={0}` for edge-to-edge tables and KPI strips. Astryx Section. → `components/section/`
- `Button` — outcome-verb button: primary, secondary, ghost, destructive (outlined); busy keeps its words; disabled is a neutral recipe and the reason is printed beside it. Astryx Button. → `components/button/`
- `TenantProvider` — scopes currency, locale, time zone, digits and direction; with `KasturiTenant` (page-level setter), `KasturiFormat` (formatters) and `KasturiWords` (component words). → `components/tenant/`

**Icons:** Astryx's `Icon` with the Kasturi icon map (`src/icons.ts`). There is no Kasturi icon component. → `components/icon/`

**Preview only:** `BrowserFrame` — preview chrome around a screen; `bare` drops the chrome. `src/preview/BrowserFrame.tsx`, not part of the package. → `components/browser-frame/`

**Adopted from Astryx as-is** (theme-level styling only; not re-implemented here): SideNav, TopNav, Layout, Table, List/Item, FormLayout, Field, FieldStatus, TextInput, NumberInput, DateInput, DateRangeInput, TimeInput, Selector, Typeahead, MultiSelector, IconButton, ButtonGroup, Badge, StatusDot, Token, Banner, Toast, Dialog, AlertDialog, Popover, Tooltip, HoverCard, TabList, SegmentedControl, Stepper, Skeleton, Spinner, EmptyState, MetadataList, Timestamp, Timer, Citation, Kbd, CommandPalette, PowerSearch, Pagination, Breadcrumbs, Chat family.

> Kasturi components are real React components on `@astryxdesign/core`. An app loads six stylesheets in a fixed order; see **Quick start**. The previews load them through `preview.css`.
> Astryx `Timestamp` and `NumberInput` are not used for figures and dates: the figure grammar above is Kasturi's, in `src/format/`.

**Known gaps**
- **Identifier display.** The grammar requires mono, no wrap and one-click copy, but neither Astryx nor Kasturi has an identifier primitive. LedgerTable renders identifiers through an internal helper. It needs a ruling: a Kasturi `Identifier` component, or a pattern on Astryx Text + IconButton.
- **Component labels are English only.** `KasturiWords` translates the words inside a figure. The longer labels in AccountBalance, DepositTerm, TillSummary, PostingRun, LedgerTable, AgentStatus and AppShell are not yet in it, so a non-English deployment cannot translate them without a change here.
- **Template prose is written for Kenya.** Amounts on the 22 screens go through `Money`, so they follow the tenant. Dates and times inside specimen sentences ("08:04 EAT", "paid 07 Oct 2026") are plain text and stay as written. A real screen passes them through `formatDate` and `formatDateTime`.
- **Rail controls without handlers.** AppShell draws search, notifications, the branch switcher and sign-out, but takes no handler for them yet. They are placeholders until it does.
- **Out of scope by ruling:** approval workflow and agent-proposal components (staged actions, approval lanes, journal diffs, reversibility-classed buttons). Templates show maker-checker steps built from existing parts; no approval primitive ships.

## Specimen data

One fictional institution throughout: **Tamarind Community Bank**, a multi-country Mifos X deployment with one tenant per country. Default proof tenant Kenya (en-KE · KES · Africa/Nairobi), branch Kisumu Central (KSM-014), as of 07 Oct 2026 18:42 EAT. Ten proof tenants in `guidelines/specimen.js`: en-KE, en-US, en-IN, fr-SN (XOF), sw-KE, es-MX, ar-AE (RTL), id-ID (IDR at 0 decimals), fil-PH, pt-BR. The ledger mixes savings, current and loan postings; its totals are computed from its rows, so they always foot: credits posted Ksh 94,770.50, debits posted −Ksh 350,000.00, net −Ksh 255,229.50. `specimen.js` sets the page tenant on `<html>` so previews need no props.

## Maintaining

**Moving to a new Astryx version.**

1. Bump the three Astryx packages together, to one exact version: `npm install -E @astryxdesign/core@X @astryxdesign/theme-neutral@X` and `npm install -DE @astryxdesign/cli@X`. Dependabot opens this pull request every week; it stays red until step 4 is done on its branch.
2. For a minor step (0.7 to 0.8), run `npx astryx upgrade` first; it applies Astryx's own renames.
3. Run `npm run check`. It checks that the built theme is current, type-checks the theme, components and templates, builds the library, and runs the format, render and site checks. The same command runs on every pull request.
4. On an Astryx bump it always stops first on a stale `dist/`: the built theme files carry the Astryx version in their header. Run `npm run build`, read `git diff dist/`, commit. Version lines only means no token moved; anything else is a change to look at.
5. If the type-check then names a file, Astryx changed a prop or token that file uses. Fix it there.
6. Run `npm run build:preview` and look at the cards and templates in light and dark.
7. Release: run `npm version X.Y.Z --no-git-tag-version`, change the release URL in Quick start and on the site's Install page to the new version, move the `Unreleased` notes in `CHANGELOG.md` under a `## X.Y.Z · DD Mon YYYY` heading, merge, then push the tag `vX.Y.Z` straight away. `npm run test:pack` fails on the pull request if the URL or the heading does not match the version. The `release` workflow runs the checks, builds the package and attaches it to a GitHub release. Apps move by changing the release URL in their `package.json`.

**The site.** `.github/workflows/pages.yml` builds `_site/` and deploys it to GitHub Pages on every push to `main`. The repository's Pages source must be set to "GitHub Actions" once.

**History.** [CHANGELOG.md](CHANGELOG.md).

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) has the short version: run `npm run check`, a component is a `.tsx` plus a card plus a usage note, and the wording rules.

## License and credits

MPL-2.0, like Mifos X: see [LICENSE](LICENSE) and [NOTICE](NOTICE). Every source file carries the licence header. Third-party work keeps its own licence:

- [Astryx](https://github.com/meta/astryx) (MIT), the base system. Docs: `npx astryx docs`.
- IBM Plex Sans, Mono, and Sans Arabic, Hebrew, Devanagari and Thai (SIL OFL 1.1), installed from the six `@fontsource/ibm-plex-*` packages. No font file is committed here.
- [Lucide](https://lucide.dev) icons (ISC), the library Astryx's themes register.

The Kasturi mark is the Kannada letter ಕ (ka), the first letter of ಕಸ್ತೂರಿ, Kasturi (musk). It is drawn on a 96-unit grid: two straight, parallel strokes over a bowl, with one stroke width and round ends; the Hubballi typeface was the reference, and no font outline is used. The files are in `brand/`: `kasturi-mark.svg` on light, `kasturi-mark-on-dark.svg` on dark, `kasturi-icon.svg` for an app icon or avatar, and `favicon.svg` (a heavier stroke) at 32 px and under. Beside the mark, the name is set in IBM Plex Sans SemiBold. Specimen data is fictional: Tamarind Community Bank does not exist.

## Repository map

- `src/theme.ts` — the Kasturi theme (Astryx `defineTheme`). `src/icons.ts` — the icon map. `src/kasturi.css` — what a theme file cannot hold: density, per-script leading, right-to-left flips, print.
- `src/components/` — the 20 components, TypeScript on Astryx, and `src/components.css`. `src/format/` — formatters and tenant settings, no React. `src/fonts.css` — IBM Plex from the Fontsource packages.
- `dist/` — built output. `theme.css` and `kasturi.js` (the theme) are committed; `lib/` (components) is built by `npm run build:lib` and is inside every release file; `preview/` is built on demand.
- `components/` — one folder per component (`money/`, `ledger-table/` …) with its `.prompt.md` usage note and its preview card.
- `templates/` — twenty-two page templates, one folder each (`<Name>.tsx` + `index.html`): eleven on AppShell for staff, eleven on PhoneShell: seven for a client's phone (`self-service-*`) and four for a field officer's (`field-*`). `shared.tsx` holds the specimen institution, the links between pages and the options bar; `self-service.tsx` holds the specimen client, her accounts and her loan; `field.tsx` holds the officer's day, one meeting's collection sheet and one client in arrears. Portal workspace is the base to copy. Start at `templates/index.html`.
- `guidelines/` — foundation and grammar cards (Colors, Type, Spacing, Figure grammar, Brand), `specimen.js`, `card.css`.
- `brand/` — the Kasturi mark, icon and favicon.
- `site/` — the showcase site (`npm run build:site` writes `_site/`, which GitHub Pages serves). `preview.css` — the one stylesheet every card and template loads. `SKILL.md` — agent-skill entry.
- `.github/` — the check on every pull request, the Pages deploy on every push to `main`, Dependabot's weekly Astryx bump, and the readme's images.

Outside React, set the tenant with `KasturiTenant.apply({ locale, currency, timeZone })`.
