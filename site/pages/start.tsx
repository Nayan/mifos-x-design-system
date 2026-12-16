/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Get started: what Kasturi is and why a team building financial software should pick it, how to install it, and how one tenant setting drives every screen. */
import { Money } from '../../src/components/index.ts';
import { directionOf, formatDate } from '../../src/format/index.ts';
import { TENANTS } from '../../templates/shared.tsx';
import { Demo, Page, PageLink, Prose, Source } from '../kit.tsx';

const REPO = 'https://github.com/openMF/mifos-x-design-system';

/** One row per tenant: the same three amounts and one date, each written the way that tenant writes it. */
function TenantProof() {
  return (
    <table className="site-proof">
      <thead><tr><th scope="col">Tenant</th><th scope="col">Disbursed</th><th scope="col">Ledger entry</th><th scope="col">Loan book</th><th scope="col">Value date</th></tr></thead>
      <tbody>
        {Object.entries(TENANTS).map(([locale, [currency, timeZone]]) => (
          <tr key={locale}>
            <th scope="row"><span data-kasturi-id="">{locale}</span> · {currency}</th>
            <td><Money amount={-350000} locale={locale} currency={currency} /></td>
            <td><Money amount={-2104.25} locale={locale} currency={currency} drcr /></td>
            <td><Money amount={2445108400} locale={locale} currency={currency} scale="auto" /></td>
            <td><span dir={directionOf(locale)}>{formatDate('2026-10-07', { locale, currency, timeZone })}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
const TENANT_PROOF_CODE = `<Money amount={-350000} />                    // −Ksh 350,000.00, with a true minus sign
<Money amount={-2104.25} drcr />              // Ksh 2,104.25 Dr
<Money amount={2445108400} scale="auto" />    // Ksh 2.45B; the exact figure shows on hover and focus
formatDate('2026-10-07', { tenant })          // 07 Oct 2026

// Nothing above names a currency or a locale. They come from the nearest TenantProvider:
<TenantProvider locale="en-IN" currency="INR" timeZone="Asia/Kolkata">…</TenantProvider>`;

interface Answer { question: string; answer: string; to: string; link: string }
const FIGURES: Answer[] = [
  { question: 'How is an amount written?',
    answer: 'Money is a component, not a string. Symbol, grouping and decimals come from the tenant. The minus is a true minus sign. Accounting views get Dr and Cr. Large figures are scaled, with the exact amount on hover. Not available, zero and still loading each look different, so a missing balance is never read as nil.',
    to: 'figures', link: 'Figures' },
  { question: 'What changes in the next country?',
    answer: 'One TenantProvider sets locale, currency, time zone, digits and direction. Every figure, date and layout beneath it follows: lakh and crore in India, no decimals for the CFA franc, right to left in Arabic. Ten tenants and 158 format rules are checked on every pull request.',
    to: 'tenants', link: 'Theme and tenants' },
  { question: 'Can this number be trusted?',
    answer: 'CitedFigure states the source, the record and the formula behind a figure. AsOfChip states when it was computed and for which business date. A stale figure says it is stale and offers a refresh.',
    to: 'figures#citedfigure', link: 'Cited figures' },
  { question: 'What does red mean here?',
    answer: 'Status, money direction and ageing are three separate colour families. A debit is never red; red is kept for what is wrong. Each family carries a shape or a word, and still reads when printed in grayscale.',
    to: 'colors', link: 'Colour' },
];
const WORK: Answer[] = [
  { question: 'Does the table foot?',
    answer: 'LedgerTable puts totals in a band above the rows, never in a footer that scrolls out of sight. Reversed rows are struck through and read out as reversed. A row that cannot be selected says why. It works from the keyboard and has a print mode.',
    to: 'tables', link: 'Tables' },
  { question: 'What stops a wrong amount?',
    answer: 'MoneyInput reads the amount back in words, so a slipped zero is seen before posting. Over a limit, the error states the limit and by how much. Buttons name the outcome and the amount. The confirm step restates amount, payee and date. A disabled action says why.',
    to: 'confirm', link: 'Confirm before posting' },
  { question: 'Who did this, and was it a person?',
    answer: 'AuditTrailRow records actor, role, branch, each value before and after, the reason and the event. An agent is marked as an agent. AgentStatus shows what an agent is doing as a word and a shape, and when it needs a person.',
    to: 'lists#audittrailrow', link: 'Audit trail' },
  { question: 'What does a banking screen look like?',
    answer: 'The modules are already built: an available balance that foots, a term deposit, a teller till with its count, a posting run, portfolio ageing, KPI tiles. Twenty-two complete screens put them together: eleven for staff, from a loan account to a statement, seven for a client on a phone and four for a field officer.',
    to: 'screens', link: 'The 22 screens' },
];
const Answers = ({ items }: { items: Answer[] }) => (
  <div className="site-why">
    {items.map((a) => (
      <article key={a.question}>
        <h3>{a.question}</h3>
        <p>{a.answer}</p>
        <PageLink to={a.to}>{a.link}</PageLink>
      </article>
    ))}
  </div>
);

export function Overview() {
  return (
    <Page title="Kasturi" summary="A design system for software that moves money: core banking, lending, deposits, teller, collections and accounting. It is the design system for Mifos X apps built in React: an Astryx theme plus a financial layer, open source under MPL-2.0.">
      <ul className="site-stats">
        <li><strong>20</strong> banking components</li>
        <li><strong>170+</strong> Astryx components, themed</li>
        <li><strong>22</strong> complete screens, desk and phone</li>
        <li><strong>10</strong> tenants, <strong>158</strong> format rules checked</li>
        <li><strong>6</strong> scripts, light and dark, three densities</li>
      </ul>
      <p className="site-actions">
        <PageLink to="figures">Browse the components</PageLink>
        <PageLink to="screens">See the screens</PageLink>
        <PageLink to="install">Install</PageLink>
        <a href={REPO}>GitHub</a>
      </p>

      <Prose>
        <h2 id="why-kasturi">Why Kasturi</h2>
        <p className="site-pull">A general design system gives you a table and a text field. Kasturi gives you a ledger and an amount.</p>
        <p>
          Financial screens go wrong in ways other screens do not. A figure shows the wrong sign. A total does not foot. Yesterday's balance is read as today's.
          Red means a debit on one screen and overdue on the next. An amount is typed with one zero too many, and posts.
        </p>
        <p>
          A team that builds on a general design system has to settle each of these itself, screen by screen, and every team settles them a little differently.
          Kasturi settles them once, inside the components. A developer places a <code>Money</code> or a <code>LedgerTable</code> and the rules come with it.
        </p>
      </Prose>

      <Demo title="The same code, five tenants" note="the top bar's tenant drives every other example on this site the same way" layout="fill" code={TENANT_PROOF_CODE}><TenantProof /></Demo>

      <Prose>
        <h2 id="what-you-stop-deciding">What you stop deciding</h2>
        <p>Eight questions every team building financial software answers sooner or later. Kasturi ships the answer to each.</p>
        <h3 className="site-kicker">Figures</h3>
      </Prose>
      <Answers items={FIGURES} />
      <Prose><h3 className="site-kicker">Work</h3></Prose>
      <Answers items={WORK} />

      <Prose>
        <h2 id="who-it-is-for">Who it is for</h2>
        <ul>
          <li><strong>Teams building a React app on Mifos X.</strong> The terms, the seven portals and the screens already match the product.</li>
          <li><strong>Lenders and fintechs</strong> building origination, servicing or collections consoles.</li>
          <li><strong>Banks, SACCOs, microfinance institutions and credit unions</strong> building teller, deposits and back-office screens.</li>
          <li><strong>Products deployed in more than one country.</strong> A new currency, script or direction is a tenant setting, not a redesign.</li>
          <li><strong>Teams that build with coding agents.</strong> Every component ships a short usage note written for an agent to read.</li>
        </ul>
        <p>
          Kasturi began on the staff side: the consoles that tellers, loan officers, accountants and operations teams use all day.
          The same parts now reach the phone, for a client's self-service in a phone browser or an installed web app. It is not a native app kit, and it is not a marketing-site theme.
        </p>

        <h2 id="built-on-astryx">Built on Astryx, not beside it</h2>
        <p>
          Kasturi is a theme and a layer, not a fork. <a href="https://github.com/meta/astryx">Astryx</a> is Meta's open-source React design system (MIT):
          more than 170 accessible components, used here as they ship. Kasturi gives them its tokens and adds what finance needs on top.
        </p>
        <ul>
          <li>Token names are Astryx's own, so anything built for Astryx takes the Kasturi look without a change.</li>
          <li>Each new Astryx release is checked every week. A renamed token or prop fails the build before it reaches an app.</li>
          <li>An institution's brand is the accent tokens alone. Status, direction and ageing colours never move, so meaning stays the same in every deployment.</li>
        </ul>

        <h2 id="how-this-site-is-laid-out">How this site is laid out</h2>
        <p>From the smallest part to the whole screen. Each example runs live, follows the theme, density and tenant in the top bar, and shows its code.</p>
        <ol>
          <li><PageLink to="colors">Foundations</PageLink>: colour, type, space, and the grammar of a figure.</li>
          <li><PageLink to="buttons">Elements</PageLink> and <PageLink to="text-inputs">Forms</PageLink>: buttons, chips, figures, inputs.</li>
          <li><PageLink to="menus">Navigation</PageLink>, <PageLink to="dialogs">Overlays</PageLink> and <PageLink to="tables">Data</PageLink>: menus, dialogs, tables, lists.</li>
          <li><PageLink to="portfolio">Banking modules</PageLink>: balances, deposits, the till, posting runs, the app shell.</li>
          <li><PageLink to="table-view">Patterns</PageLink> and <PageLink to="screens">Screens</PageLink>: parts composed into working flows, then twenty-two full pages.</li>
        </ol>
      </Prose>
    </Page>
  );
}

const INSTALL = `npm install https://github.com/openMF/mifos-x-design-system/releases/download/v0.2.0/mifos-kasturi-0.2.0.tgz react react-dom`;
const SETUP = `// Once, at the top of the app. Keep the six stylesheets in this order.
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@mifos/kasturi/theme.css';
import '@mifos/kasturi/fonts.css';
import '@mifos/kasturi/kasturi.css';
import '@mifos/kasturi/components.css';

import { Theme } from '@astryxdesign/core/theme';
import { kasturiTheme } from '@mifos/kasturi/theme';
import { TenantProvider } from '@mifos/kasturi';

export function Root({ children }) {
  return (
    <Theme theme={kasturiTheme} mode="light">
      <TenantProvider locale="en-KE" currency="KES" timeZone="Africa/Nairobi">{children}</TenantProvider>
    </Theme>
  );
}`;
const FIRST_SCREEN = `import { AppShell, KpiTile, LedgerTable, Money, Section } from '@mifos/kasturi';
import { Dialog } from '@astryxdesign/core/Dialog';          // Astryx parts come straight from Astryx
import { formatMoney } from '@mifos/kasturi/format';  // no React; safe on a server

<Section title="Transactions" count={rows.length} asOf={asOf}>
  <LedgerTable columns={columns} rows={rows} totals={totals} />
</Section>`;

export function Install() {
  return (
    <Page title="Install" summary="Kasturi installs from a GitHub release, already built. It needs Node 22.18 or newer and React 19.">
      <Prose>
        <h2 id="add-it-to-an-app">Add it to an app</h2>
      </Prose>
      <Source code={INSTALL} language="bash" />
      <Prose>
        <p>Nothing compiles on your machine, and install scripts can stay off. Astryx arrives with Kasturi at the version Kasturi was checked against; do not install another beside it. The components are React only; the formatters import no React.</p>
        <h2 id="load-the-theme">Load the theme</h2>
      </Prose>
      <Source code={SETUP} />
      <Prose>
        <p>Put <code>data-astryx-theme="kasturi"</code> on <code>&lt;html&gt;</code> so the page background takes the theme too. Your bundler has to follow CSS imports into <code>node_modules</code> and copy font files; Vite, webpack and esbuild all do.</p>
        <h2 id="build-a-screen">Build a screen</h2>
      </Prose>
      <Source code={FIRST_SCREEN} />
      <Prose>
        <p>Or start from a finished one: each of the <PageLink to="screens">twenty-two screens</PageLink> is a single file in <code>templates/</code> to copy and change.</p>
        <h2 id="entry-points">Entry points</h2>
        <table>
          <thead><tr><th scope="col">Import</th><th scope="col">What it holds</th></tr></thead>
          <tbody>
            <tr><td><code>@mifos/kasturi</code></td><td>The components: Money, LedgerTable, AppShell and the rest.</td></tr>
            <tr><td><code>@mifos/kasturi/format</code></td><td>Formatters and tenant settings. No React, so they run on a server.</td></tr>
            <tr><td><code>@mifos/kasturi/theme</code></td><td>The Astryx theme object for <code>&lt;Theme&gt;</code>.</td></tr>
            <tr><td><code>/theme.css</code> · <code>/fonts.css</code> · <code>/kasturi.css</code> · <code>/components.css</code></td><td>The four Kasturi stylesheets.</td></tr>
          </tbody>
        </table>
        <h2 id="for-coding-agents">For coding agents</h2>
        <p>The repository carries a <code>SKILL.md</code> and one usage note per component (<code>components/*/*.prompt.md</code>): what the component is for, its props, and a correct example. Point an agent at them before it writes a screen.</p>
      </Prose>
    </Page>
  );
}

const TENANT = `<TenantProvider locale="ar-AE" currency="AED" timeZone="Asia/Dubai" digits="native">
  <Money amount={-350000} />   {/* written right to left, in Arabic-Indic digits, with no other change */}
</TenantProvider>`;
const MIFOS = `// Mifos X: the three values are already in the session.
<TenantProvider locale={user.locale} currency={office.currencyCode} timeZone={tenant.timezoneId}>`;
const MODES = `<Theme theme={kasturiTheme} mode="dark">…</Theme>     // light · dark
<div data-density="dense">…</div>                     // rows 36px, small controls: for data-heavy screens
<Money amount={1200} currency="USD" />                // one figure in another currency; everything else stays`;
const SERVER = `import { formatMoney, formatDate, parseAmount } from '@mifos/kasturi/format';

formatMoney(-1234567.5, { locale: 'fr-SN', currency: 'XOF' })?.text   // −1 234 568 F CFA
formatDate('2026-10-07', { locale: 'es-MX', timeZone: 'America/Mexico_City' })
parseAmount('1.234,50', 'pt-BR')                                      // 1234.5`;

export function Tenants() {
  return (
    <Page title="Theme and tenants" summary="A deployment is described once: its locale, currency, time zone, digits and direction. Components read it from the nearest TenantProvider; nothing on a screen names a currency.">
      <Prose>
        <h2 id="one-setting">One setting</h2>
        <p>Try it now: change <strong>Tenant</strong> in the top bar. Every amount, date and rate on this site is rewritten, and Arabic turns the examples right to left.</p>
      </Prose>
      <Source code={TENANT} />
      <Prose>
        <table>
          <thead><tr><th scope="col">Setting</th><th scope="col">What follows it</th></tr></thead>
          <tbody>
            <tr><td><code>locale</code></td><td>Grouping, decimal mark, symbol position, month names, scale words, direction.</td></tr>
            <tr><td><code>currency</code></td><td>Symbol and decimals: two for the shilling, none for the CFA franc.</td></tr>
            <tr><td><code>timeZone</code></td><td>Every timestamp, shown on the tenant's clock with its zone.</td></tr>
            <tr><td><code>digits</code></td><td>Latin by default, the locale's own, or a named numbering system. Typed amounts are read in any of them.</td></tr>
          </tbody>
        </table>
        <p>A value is looked up in this order: the component's own prop, the nearest <code>TenantProvider</code>, the attributes on <code>&lt;html&gt;</code>, then <code>en-US · USD · UTC</code>.</p>
        <h2 id="mifos-x">With Mifos X</h2>
      </Prose>
      <Source code={MIFOS} />
      <Prose>
        <h2 id="theme-density-and-exceptions">Theme, density and exceptions</h2>
      </Prose>
      <Source code={MODES} />
      <Prose>
        <ul>
          <li>Dates always write the month as a word. <code>07/10/26</code> is 7 October in Nairobi and 10 July in Chicago.</li>
          <li>Layout uses logical properties only, so right to left needs no second stylesheet. Identifiers and figures stay left to right inside it.</li>
          <li>IBM Plex covers Latin, Cyrillic, Greek, Arabic, Hebrew, Devanagari and Thai; a script's font loads only when its glyphs appear.</li>
        </ul>
        <h2 id="outside-react">Outside React</h2>
        <p>The same rules are plain functions, for a server, an export or a PDF.</p>
      </Prose>
      <Source code={SERVER} />
      <Prose>
        <h2 id="what-is-not-translated">What is not translated</h2>
        <p>Product copy is the host's job. Components print a small set of words themselves (Dr, Cr, "as of", "Refresh"), which ship in seven languages through <code>KasturiWords</code> and take more with <code>register()</code>. Some component labels are English only today; that gap is tracked in the readme.</p>
      </Prose>
    </Page>
  );
}
