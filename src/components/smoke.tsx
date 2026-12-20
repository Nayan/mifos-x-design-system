/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Render check: every Kasturi component and every template renders on the server under the Kasturi theme, and the canon's rules show in the markup.
 * Run: npm run smoke (esbuild bundles it for Node, since Node cannot read JSX). */
import { useState } from 'react';
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Theme } from '@astryxdesign/core/theme';
import { kasturiTheme } from '../../dist/kasturi.js';
import * as K from './index.ts';
import { TEMPLATES } from '../../templates/index.tsx';
import { DEFAULTS, OPTIONS } from '../../templates/shared.tsx';
import { loanToday } from '../../templates/self-service.tsx';
import { applyRepayment, arrearsToday } from '../../templates/field.tsx';

const html = (node: ReactElement) =>
  renderToStaticMarkup(<Theme theme={kasturiTheme}><K.TenantProvider locale="en-KE" currency="KES" timeZone="Africa/Nairobi">{node}</K.TenantProvider></Theme>);
const text = (node: ReactElement) => html(node).replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'").replace(/ | /g, ' ');
const at = '2026-10-07T09:42:00+03:00';

declare const process: { exitCode?: number };
const fails: string[] = [];
const rule = (ok: boolean, what: string) => { if (!ok) fails.push(what); };

const cases: Record<string, ReactElement> = {
  Money: <K.Money amount={-4860} />,
  MoneyInput: <K.MoneyInput label="Amount" defaultValue={4860} max={4000} maxLabel="sanctioned limit" />,
  CitedFigure: <K.CitedFigure source="Loan ledger" record="LN-000482" computedAt={at} isInline><K.Money amount={18450} /></K.CitedFigure>,
  AsOfChip: <K.AsOfChip asOf={at} businessDate="2026-10-07" state="stale" />,
  KpiTile: <K.KpiTile label="Portfolio at risk" amount={undefined} unavailableReason="Core is closing the day." />,
  StatusChip: <K.StatusChip family="ageing" tone={4} />,
  AgeingIndicator: <K.AgeingIndicator buckets={[{ amount: 900, count: 9 }, { amount: 100, count: 1 }]} title="Ageing" />,
  LedgerTable: <K.LedgerTable caption="Entries" columns={[{ key: 'ref', header: 'Entry', type: 'id' }, { key: 'amount', header: 'Amount', type: 'money', drcr: true }]}
    rows={[{ id: 'a', ref: 'JE-1', amount: -4860 }, { id: 'b', ref: 'JE-2', amount: 100, state: 'reversed', stateReason: 'Reversed by JE-3' }]} totals={[{ label: 'Net', amount: -4760 }]} />,
  AuditTrailRow: <ol><K.AuditTrailRow isFirst isLast at={at} actor={{ name: 'Collections agent', kind: 'agent', on: 'A. Wanjiru' }} action="changed the limit on" target="LN-000482"
    changes={[{ field: 'Limit', from: 1000, to: 2000, kind: 'money' }]} reason="Customer request" /></ol>,
  AgentStatus: <K.AgentStatus agent="Collections agent" state="working" task="is matching receipts" progress={{ done: 3, total: 9, unit: 'accounts' }} />,
  AccountBalance: <K.AccountBalance ledger={10000} holds={[{ label: 'Court order', amount: 2500 }]} minimumBalance={500} available={9000} />,
  DepositTerm: <K.DepositTerm kind="fixed" principal={100000} rate={9.5} startDate="2026-01-07" maturityDate="2027-01-07" today="2026-10-07" maturityAmount={109500} />,
  TillSummary: <K.TillSummary opening={50000} cashIn={20000} cashOut={5000} denominations={[{ value: 1000, count: 64 }]} counted={64000} limit={70000} />,
  PostingRun: <K.PostingRun title="Interest posting" state="running" accounts={{ total: 10, done: 4, exceptions: 1 }} stages={[{ label: 'Compute', state: 'done' }, { label: 'Post', state: 'current' }]}
    exceptions={[{ account: 'SA-1', client: 'A. Wanjiru', reason: 'Account is dormant' }]} />,
  Button: <K.Button isDisabled disabledReason="Till is closed." label="Withdraw" />,
  Section: <K.Section title="Position" asOf={at} padding={0}>…</K.Section>,
  AppShell: <K.AppShell title="Loan" businessDate="2026-10-07" agent={{ agent: 'Collections agent', state: 'idle' }} panel="Context">Body</K.AppShell>,
  PhoneShell: <K.PhoneShell title="Jamii Savings" subtitle="SA-0042-118736" back={{ href: '/' }} tabs={[{ id: 'home', label: 'Home', icon: 'kasturi:house' }, { id: 'loans', label: 'Loans', icon: 'kasturi:hand-coins', count: 1 }]} tab="loans" footer="Transfer">Body</K.PhoneShell>,
  Footing: <K.Footing label="What leaves your account"><K.FootingRow label="Transfer" value={<K.Money amount={15000} />} /><K.FootingRow op="+" label="Fee" value={<K.Money amount={30} />} /><K.FootingRow op="=" label="Total" value={<K.Money amount={15030} />} isTotal /></K.Footing>,
  TenantProvider: <K.TenantProvider locale="ar-EG" currency="EGP"><K.Money amount={1250} /></K.TenantProvider>,
  Donut: <K.Donut title="Loan book by product" parts={[{ label: 'Biashara loan', value: 600 }, { label: 'Asset finance', value: 400 }]} center={{ label: 'outstanding' }} />,
  BarList: <K.BarList title="By branch" rows={[{ label: 'Siaya', value: 100 }, { label: 'Kisumu Central', sub: '248 loans', value: 300 }]} onOpenRow={() => {}} />,
  Columns: <K.Columns title="Loans disbursed" columns={[{ label: 'Sept', value: 33 }, { label: 'Oct', value: 6, isPartial: true, isCurrent: true }]} />,
  Ring: <K.Ring title="Repaid" share={0.62}>62%</K.Ring>,
  SegmentedBar: <K.SegmentedBar title="Principal" parts={[{ kind: 'paid', value: 120000 }, { kind: 'overdue', value: 8000 }, { kind: 'later', value: 222000 }]} />,
  InstalmentChart: <K.InstalmentChart title="Instalments" instalments={[{ number: 1, dueDate: '2026-09-07', principal: 1000, interest: 100, state: 'overdue', paid: 495, daysLate: 30 }, { number: 2, dueDate: '2026-10-07', principal: 1000, interest: 90, state: 'next' }]} />,
  StateSquare: <K.StateSquare state="overdue" share={0.45} />,
};

const out: Record<string, string> = {};
for (const [name, node] of Object.entries(cases)) {
  try { out[name] = text(node); rule(out[name].trim().length > 0 || /aria-label="[^"]+"/.test(html(node)), `${name} rendered nothing`); }
  catch (e) { out[name] = ''; fails.push(`${name} threw: ${(e as Error).message}`); }
}
// Every component in the index has a case (the hook, the constants and the two helpers aside).
const skipped = ['useTenant', 'KasturiPortals', 'AGE_LABELS', 'AgeMark', 'ageStep', 'FootingRow', 'INSTALMENT_STATES'];
const missing = Object.keys(K).filter((k) => !skipped.includes(k) && !(k in cases));
rule(missing.length === 0, `no case for: ${missing.join(', ')}`);

const RULES: [RegExp, string, string][] = [
  [/\u2212Ksh 4,860\.00/, out.Money, 'a negative uses the real minus, never a hyphen'],
  [/by Ksh 860\.00/, out.MoneyInput, 'an amount over the limit states the overage'],
  [/Till is closed\./, out.Button, 'a disabled control says why, in words'],
  [/data-shape="ring"/, html(cases.StatusChip), 'ageing bucket 4 is a ring: the shape carries the bucket'],
  [/lang="ar-EG" dir="rtl"/, html(cases.TenantProvider), 'the tenant sets language and direction'],
  [/7,000\.00/, out.AccountBalance, 'available is computed: 10,000 − 2,500 − 500'],
];
for (const [re, got, what] of RULES) rule(re.test(got), `${what}\n    got: ${got.slice(0, 240)}`);

// Handlers do not run in a server render. A probe calls the component as a function inside a render, so its hooks work, and hands the element
// tree it returns to fire(), once. A handler that sets state, or again(), brings one more pass; the tree of the last pass is returned.
// part() finds the element whose props pass the test, so its handler can be called as the browser would call it.
type Props = Record<string, any>;
const isNode = (v: any) => !!v && typeof v === 'object' && (Array.isArray(v) || !!v.$$typeof);
const part = (node: any, test: (props: Props) => unknown): any => (!isNode(node) ? undefined : Array.isArray(node) ? node.map((n) => part(n, test)).find(Boolean) : test(node.props) ? node : part(Object.values(node.props).filter(isNode), test));
function probe(call: (pass: number) => unknown, fire: (tree: unknown, again: () => void) => void): unknown {
  let pass = 0; let tree: unknown;
  const Probe = () => { const [, again] = useState(0); tree = call(pass++); if (pass === 1) fire(tree, () => again(1)); return null; };
  html(<Probe />); return tree;
}
/** A component that keeps its state in an inner component: the inner one, called with the props the outer one hands it. */
const inner = (el: any) => el.type(el.props);
/** The opening tag of the first element with this class. */
const tag = (markup: string, cls: string) => (markup.match(new RegExp(`<[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>`)) || [''])[0];
const count = (markup: string, re: RegExp) => (markup.match(re) || []).length;
const twoRows = [{ id: 'a', ref: 'JE-1' }, { id: 'b', ref: 'JE-2', amount: 100, state: 'reversed' as const, stateReason: 'Reversed by JE-3' }];
const twoCols: K.LedgerColumn[] = [{ key: 'ref', header: 'Entry', type: 'id' }, { key: 'amount', header: 'Amount', type: 'money' }];
const key = (k: string, rows: unknown[] = []) => { const body = { rows }; return { key: k, target: body, currentTarget: body, preventDefault() {} }; };

// One rule per line: [what, check]. Each check runs alone, so a component that throws fails its own line only.
const CHECKS: [what: string, ok: () => unknown][] = [
  ['MoneyInput: a value with more decimals than the currency has is an error, even once the field shows it rounded', () => /KES allows 2 decimal places\./.test(text(<K.MoneyInput label="Amount" defaultValue={12.345} />))],
  ['MoneyInput: what is typed and is not an amount gets an example in the tenant format', () => /Enter an amount like 1,234\.50\./.test(text(<K.MoneyInput label="Amount" value={NaN} />))],
  ['MoneyInput: the disabled reason describes the input', () => { const h = html(<K.MoneyInput label="Amount" defaultValue={50} isDisabled disabledReason="Till is closed." />); const id = (tag(h, 'kasturi-money-input-note').match(/id="([^"]+)"/) || [])[1]; return !!id && new RegExp(`<input[^>]*aria-describedby="[^"]*${id}`).test(h); }],
  ['Money: a loading amount says so in text, not in a label nothing reads', () => /Loading amount/.test(text(<K.Money amount={undefined} />))],
  ['Button: a busy button cannot submit or navigate', () => { const h = html(<><K.Button isLoading busyLabel="Posting…" label="Post" type="submit" /><K.Button isLoading label="Open" href="/x" /></>); return !/type="submit"|href=/.test(h) && count(h, /type="button"/g) === 2; }],
  ['AccountBalance: a three-decimal currency foots at three decimals', () => !/Core reports/.test(text(<K.AccountBalance currency="KWD" ledger={100.125} available={100.125} />)) && /Available balanceKWD 100\.124/.test(text(<K.AccountBalance currency="KWD" ledger={100.125} holds={[{ label: 'Lien', amount: 0.001 }]} />))],
  ['TillSummary: a three-decimal currency counts at three decimals', () => /Over by KWD 0\.015/.test(text(<K.TillSummary currency="KWD" denominations={[{ value: 0.005, kind: 'coin', count: 3 }]} />))],
  ['TillSummary: a note and a coin of one value have their own labels', () => { const h = html(<K.TillSummary denominations={[{ value: 10, kind: 'note' }, { value: 10, kind: 'coin' }]} />); return /Count of 10 notes/.test(h) && /Count of 10 coins/.test(h); }],
  ['TillSummary: a count is read in any digits, and a part of a note is refused', () => { const got: (number | null)[] = []; probe(() => K.TillSummary({ denominations: [{ value: 1000, count: 4 }], onCountChange: (_i, c) => got.push(c) }), (tree) => { const input = part(tree, (p) => /^Count of/.test(p.label)); for (const typed of ['١٢', '12.5', '1,000', '']) input.props.onChange(typed); }); return got.join() === '12,1000,'; }],
  ['AgeingIndicator: days past due not known is a dash, never "Current"', () => { const t = text(<K.AgeingIndicator variant="inline" dpd={null} />); return /Not available/.test(t) && !/Current/.test(t); }],
  ['AgeingIndicator: a bucket that was not given is a dash, never zero', () => /31–60 days———/.test(out.AgeingIndicator) && !/Ksh 0\.00/.test(out.AgeingIndicator)],
  ['PostingRun: counts not known are a dash, never zero', () => /Accounts— of —/.test(text(<K.PostingRun />))],
  ['DepositTerm: no "Matures in" without today, and one day is "1 day"', () => !/Matures in/.test(text(<K.DepositTerm rate={9.5} startDate="2026-01-07" maturityDate="2027-01-07" />)) && /Matures in 1 dayOpened/.test(text(<K.DepositTerm rate={9.5} startDate="2026-01-07" maturityDate="2027-01-07" today="2027-01-06" />))],
  ['DepositTerm: the strip says which instalments were missed', () => /aria-label="9 of 24 instalments paid, 1 missed \(instalment 6\)"/.test(html(<K.DepositTerm kind="recurring" rate={8} startDate="2026-01-05" maturityDate="2028-01-05" paid={{ done: 9, total: 24, missed: 1, missedAt: [6] }} />))],
  ['LedgerTable: a row without the amount shows a dash, not a skeleton', () => !/aria-busy/.test(html(<K.LedgerTable columns={twoCols} rows={twoRows} />))],
  ['LedgerTable: selection is not aria-selected on a plain table row', () => { const h = html(<K.LedgerTable columns={twoCols} rows={twoRows} defaultSelectedIds={['a']} />); return !/aria-selected/.test(h) && count(h, /<tr[^>]*data-selected=""/g) === 1; }],
  ['LedgerTable: the row-state reason can be reached by keyboard', () => /tabindex="0"/.test(tag(html(<K.LedgerTable columns={twoCols} rows={twoRows} />), 'kasturi-ledger-state'))],
  ['LedgerTable: space selects nothing when rows cannot be selected', () => { const got: string[][] = []; probe(() => K.LedgerTable({ columns: twoCols, rows: twoRows, isSelectable: false, selectedIds: [], onSelectionChange: (ids) => got.push(ids), initialActiveIndex: 0 }), (tree) => part(tree, (p) => p.onKeyDown).props.onKeyDown(key(' '))); return got.length === 0; }],
  ['LedgerTable: the j / k cursor scrolls its row into view', () => { const seen: number[] = []; const rows = [0, 1].map((i) => ({ scrollIntoView: () => seen.push(i) })); probe(() => K.LedgerTable({ columns: twoCols, rows: twoRows, initialActiveIndex: 0 }), (tree) => part(tree, (p) => p.onKeyDown).props.onKeyDown(key('j', rows))); return seen.join() === '1'; }],
  ['LedgerTable: "Copied" is not claimed when there is no clipboard to copy to (Node has none)', () => !part(probe(() => inner(part(K.LedgerTable({ columns: twoCols, rows: twoRows }), (p) => p.value === 'JE-1')), (tree) => part(tree, (p) => p.onClick).props.onClick({ stopPropagation() {} })), (p) => /^Copied/.test(p.label))],
  ['LedgerTable list: no table; the text column leads, the amount ends the row, a hidden column stays out', () => { const h = html(<K.LedgerTable layout="list" columns={[{ key: 'ref', header: 'Entry', type: 'id', list: 'hidden' }, { key: 'narration', header: 'Narration' }, { key: 'amount', header: 'Amount', type: 'money' }]} rows={[{ id: 'a', ref: 'JE-1', narration: 'Cash deposit', amount: 100 }]} />); return !/<table/.test(h) && !/JE-1/.test(h) && /kasturi-ledger-item-main.*Cash deposit.*kasturi-ledger-item-end.*100\.00/.test(h); }],
  ['LedgerTable list: the status chip leads the details under the title, and the amount stands alone at the end', () => { const h = html(<K.LedgerTable layout="list" columns={[{ key: 'narration', header: 'Narration' }, { key: 'amount', header: 'Amount', type: 'money' }, { key: 'status', header: 'Status', type: 'status' }]} rows={[{ id: 'a', narration: 'Cheque deposit', amount: 100, status: { tone: 'warning', label: 'In clearing' } }]} />); return /kasturi-ledger-item-details[^>]*>\s*<span class="kasturi-ledger-item-chips">.*In clearing/.test(h) && !/kasturi-ledger-item-end.*In clearing/.test(h); }],
  ['LedgerTable: a column can live in the stacked row only, so a statement shows Debit and Credit on a desk and one signed amount on a phone', () => { const columns: K.LedgerColumn[] = [{ key: 'narration', header: 'Description' }, { key: 'debit', header: 'Debit', type: 'money', list: 'hidden' }, { key: 'amount', header: 'Amount', type: 'money', signDisplay: 'always', list: 'amount', table: 'hidden' }]; const rows = [{ id: 'a', narration: 'Ledger fee', debit: 50, amount: -50 }]; const desk = text(<K.LedgerTable layout="table" columns={columns} rows={rows} />); const phone = text(<K.LedgerTable layout="list" columns={columns} rows={rows} />); return /Debit/.test(desk) && !/Amount/.test(desk) && !/[−-]/.test(desk.replace(/Use j and k.*?open\./, '')) && /[−-]\s*Ksh\s*50\.00|[−-]\s*KES|[−-].*50\.00/.test(phone) && !/Debit/.test(phone); }],
  ['LedgerTable: left to itself it is a table until it has measured a narrow column, and print is always a table', () => /<table/.test(html(<K.LedgerTable columns={[{ key: 'n', header: 'N' }]} rows={[{ id: 'a', n: 'x' }]} />)) && /<table/.test(html(<K.LedgerTable layout="list" isPrint columns={[{ key: 'n', header: 'N' }]} rows={[{ id: 'a', n: 'x' }]} />))],
  ['LedgerTable list: a row state is said in words, and a column can claim the title', () => { const t = text(<K.LedgerTable layout="list" columns={[{ key: 'narration', header: 'Narration' }, { key: 'ref', header: 'Entry', type: 'id', list: 'title' }, { key: 'amount', header: 'Amount', type: 'money' }]} rows={[{ id: 'a', ref: 'JE-1', narration: 'Ledger fee', amount: 5, state: 'reversed' }]} />); return /Reversed/.test(t) && t.indexOf('JE-1') < t.indexOf('Ledger fee'); }],
  ['PhoneShell: the density is touch, the title is the page heading, one tab is current and its count is in words', () => { const h = html(cases.PhoneShell); return /data-density="touch"/.test(h) && /<h1[^>]*>(<[^>]+>)*Jamii Savings/.test(h) && count(h, /aria-current="page"/g) === 1 && /1 waiting/.test(text(cases.PhoneShell)); }],
  ['PhoneShell: a flow has no tab bar', () => !/kasturi-phone-tabs/.test(html(<K.PhoneShell title="Transfer">Body</K.PhoneShell>))],
  ['Footing: the total row is marked, and the operators are not read out', () => { const h = html(cases.Footing); return count(h, /data-total=""/g) === 1 && count(h, /aria-hidden="true" class="kasturi-footing-op"/g) === 3; }],
  ['KpiTile: a change that rounds to zero has no sign and no warning', () => { const t = text(<K.KpiTile label="PAR" amount={4.2} unit="%" delta={-0.04} />); return /4\.2%0\.0 pp$/.test(t); }],
  ['KpiTile: a cited, scaled figure is one tab stop, and its exact figure is in the provenance', () => count(html(<K.KpiTile label="Book" amount={2445108400} provenance={{ source: 'Loan ledger' }} />), /tabindex="0"/g) === 1
    && /kasturi-cited-facts.*2,445,108,400\.00/.test(html(<K.KpiTile label="Book" amount={2445108400} provenance={{ source: 'Loan ledger', isInline: true }} />))],
  ['AgentStatus: only the name and state are a live region, and counts are grouped', () => { const h = html(<K.AgentStatus agent="Collections agent" state="working" progress={{ done: 11240, total: 18902, unit: 'accounts' }} />); return !/role="status"/.test(tag(h, 'kasturi-agent')) && /role="status"[^>]*>(<[^>]+>)*Collections agent/.test(h) && /11,240 of 18,902 accounts/.test(h) && !/state: Working/.test(h); }],
  ['AsOfChip: a chip is not a live region', () => !/role="status"|aria-live/.test(tag(html(cases.AsOfChip), 'kasturi-as-of'))],
  ['AppShell: the sidebar prop is followed when it changes, not only on the first render', () => !!part(probe((pass) => inner(K.AppShell({ title: 'Loan', sidebar: pass ? 'collapsed' : 'expanded' })), (_tree, again) => again()), (p) => /^Show sidebar/.test(p.label))],
  ['AppShell: switching portal, by the rail or the portal menu, opens its first nav item and tells the app, also for the portal already open', () => {
    const got: string[] = [];
    const pick = (test: (p: Props) => unknown) => probe(() => inner(K.AppShell({ title: 'Clients', portal: 'clients', nav: 'groups', onNavigate: (p, n) => got.push(`${p}/${n}`) })), (tree) => part(tree, test).props.onClick());
    pick((p) => p.label === 'Lending (Alt+4)'); pick((p) => p.label === 'Teller' && p.description); pick((p) => p.label === 'Clients (Alt+2)');
    return got.join(' ') === 'lending/portfolio teller/till clients/clients';
  }],
  ['AppShell on a phone: a top bar with a menu button, the rail and sidebar inside the menu, touch density, no keyboard hints; on a desk none of that', () => { const phone = html(<K.AppShell defaultIsPhone title="Loan" businessDate="2026-10-07" density="dense" institution={{ name: 'Tamarind Community Bank', branch: 'Kisumu Central' }}>Body</K.AppShell>); const desk = html(<K.AppShell title="Loan" businessDate="2026-10-07">Body</K.AppShell>); return /data-phone/.test(phone) && /data-density="touch"/.test(phone) && /kasturi-shell-bar/.test(phone) && /aria-label="Menu"/.test(phone) && /Kisumu Central/.test(phone) && !/kasturi-status-keys/.test(phone) && !/data-phone|kasturi-shell-bar|aria-label="Menu"/.test(desk) && /kasturi-status-keys/.test(desk) && /kasturi-rail/.test(desk); }],
  ['AppShell on a phone: the environment is named only when it is not production', () => !/kasturi-status-env/.test(html(<K.AppShell defaultIsPhone title="Loan">Body</K.AppShell>)) && /kasturi-status-env[^>]*data-warn[^>]*>.*Staging/.test(html(<K.AppShell defaultIsPhone title="Loan" environment="Staging">Body</K.AppShell>))],
  ['AppShell: the first render does not read the window, so server and browser agree', () => { const g = globalThis as { window?: unknown }; g.window = { innerWidth: 900 }; try { return !/Show sidebar/.test(text(<K.AppShell title="Loan">Body</K.AppShell>)); } finally { delete g.window; } }],
  ['Charts: each is a figure named by its title and described by a sentence made from the data, with a table of every mark', () => { const h = html(cases.Donut); const id = (h.match(/aria-describedby="([^"]+)"/) || [])[1]; return /<figure[^>]*aria-label="Loan book by product"/.test(h) && !!id && new RegExp(`id="${id}"[^>]*>Loan book by product: Biashara loan 60\\.0%, Asset finance 40\\.0%`).test(h) && /<th scope="row">Biashara loan<\/th><td>Ksh.600\.00<\/td>/.test(h); }],
  ['Donut: from the sixth part on, the smallest fold into one Other, and the middle is the total', () => { const t = text(<K.Donut title="Book" parts={[50, 40, 30, 20, 10, 5].map((value, i) => ({ label: `P${i}`, value }))} />); return /P3.*Other/.test(t) && !/P4|P5/.test(t.replace(/Book:.*?Other[^,]*,?/, '')) && /Ksh 155/.test(t); }],
  ['Charts: nothing to draw is one line in the tenant\'s words, never an empty chart; loading is a skeleton', () => /Nothing in this period/.test(text(<K.Columns title="Disbursed" columns={[{ label: 'Oct', value: 0 }]} />)) && /لا شيء في هذه الفترة/.test(text(<K.TenantProvider locale="ar-AE" currency="AED"><K.BarList title="By branch" rows={[]} /></K.TenantProvider>)) && /aria-busy="true"/.test(html(<K.Donut title="Book" parts={[]} isLoading />))],
  ['BarList: with onOpenRow each name is a button, largest first', () => { const h = html(cases.BarList); return count(h, /<button type="button" class="kasturi-chart-link"/g) === 2 && h.indexOf('Kisumu Central') < h.indexOf('Siaya'); }],
  ['Columns: a period still running says "so far" in its table row', () => /Oct<\/th><td>6 \(so far\)/.test(html(cases.Columns))],
  ['Ring: the share is in its name; no share is "Not available", with no arc', () => /aria-label="Repaid: 62%"/.test(html(cases.Ring)) && /aria-label="Repaid: Not available"/.test(html(<K.Ring title="Repaid" share={null} />)) && count(html(<K.Ring title="Repaid" share={null} />), /<circle/g) === 1],
  ['SegmentedBar: the end says what is paid of the whole, exactly', () => /Ksh 120,000\.00 paid of Ksh 350,000\.00/.test(out.SegmentedBar)],
  ['InstalmentChart: a rail up to 18 instalments, the year grid above; the hover card and table say how each was paid', () => { const many = Array.from({ length: 19 }, (_, i) => ({ number: i + 1, dueDate: `20${26 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}-07`, principal: 100, interest: 10, state: 'later' as const })); return /kasturi-instalment-rail/.test(html(cases.InstalmentChart)) && /kasturi-year-grid/.test(html(<K.InstalmentChart title="Instalments" instalments={many} />)) && /Instalment 1 of 2.*Ksh 495\.00 paid · 30 days overdue/.test(out.InstalmentChart); }],
  ['StateSquare: the state and the share paid are in words, unless it sits beside words that say them', () => /role="img" aria-label="Overdue, 45% paid"/.test(html(cases.StateSquare)) && /aria-hidden="true"/.test(html(<K.StateSquare state="paid" isDecorative />))],
  ['Term deposit template: the browser frame shows the address, not a {{ placeholder }}', () => /^tamarind\.mifos\.cloud\/deposits\/fixed\/FD-/.test(part(probe(() => (TEMPLATES['term-deposit'].Page as (p: object) => unknown)({ ...DEFAULTS, ...TEMPLATES['term-deposit'].defaults }), () => {}), (p) => typeof p.url === 'string')?.props.url)],
];
for (const [what, ok] of CHECKS) { try { rule(!!ok(), what); } catch (e) { fails.push(`${what}\n    threw: ${(e as Error).message}`); } }

// The 22 templates: each renders a titled screen, in every tenant locale, with nothing thrown. A flow renders at each of its steps.
const pages: Record<string, string> = {};
for (const [name, { Page, defaults, tweaks }] of Object.entries(TEMPLATES)) for (const locale of ['en-KE', 'ar-AE']) for (const step of tweaks?.includes('step') ? OPTIONS.step : [DEFAULTS.step]) {
  const key = step === DEFAULTS.step ? `${name} ${locale}` : `${name} ${step} ${locale}`;
  try { pages[key] = renderToStaticMarkup(<Theme theme={kasturiTheme}><Page {...DEFAULTS} {...defaults} frame="none" locale={locale} step={step} /></Theme>); rule(/<h1/.test(pages[key]), `template ${key} has no title`); }
  catch (e) { fails.push(`template ${key} threw: ${(e as Error).message}`); }
}
// A screen written for the shilling must not show shillings to another tenant: every amount goes through Money.
for (const [key, html] of Object.entries(pages)) if (key.endsWith(' ar-AE')) rule(!/Ksh/.test(html), `template ${key} prints a hard-coded Ksh amount`);
rule(Object.keys(TEMPLATES).length === 22, `expected 22 templates, found ${Object.keys(TEMPLATES).length}`);
// The phone screens: touch density everywhere, and the sums a client pays against foot.
for (const [key, html] of Object.entries(pages)) if (/^(self-service|field)-/.test(key)) rule(/data-density="touch"/.test(html), `template ${key} is not on PhoneShell`);
{ const q = loanToday('en-KE'); const quote = (pages['self-service-foreclosure en-KE'] ?? '').replace(/<[^>]+>/g, ''); const shown = (v: number) => quote.includes(v.toLocaleString('en-KE', { minimumFractionDigits: 2 }));
  rule(Math.round((q.outstanding + q.next.interest + q.charge) * 100) === Math.round(q.payoff * 100) && [q.outstanding, q.next.interest, q.charge, q.payoff].every(shown), 'the foreclosure quote shows its three parts and they add up to the amount to close'); }
// The field officer's screens: a repayment goes to the oldest instalment first, and a collection sheet foots both ways.
{ const shown = (page: string, values: number[]) => { const flat = (pages[page] ?? '').replace(/<[^>]+>/g, ''); return values.every((v) => flat.includes(v.toLocaleString('en-KE', { minimumFractionDigits: 2 }))); };
  const part = applyRepayment(15600); const all = applyRepayment(arrearsToday().overdue);
  rule(part.interest + part.principal === 15600 && part.overdue === 15600 && part.dpd === 7 && all.overdue === 0 && all.dpd === 0 && shown('field-repayment review en-KE', [part.interest, part.principal, 15600]), 'a field repayment clears the oldest instalment first, and its interest and principal add up to what was received');
  rule(shown('field-collection-sheet en-KE', [16100, 2300, 13800]) && shown('field-collection-sheet review en-KE', [12600, 1200, 13800]), 'the collection sheet foots: due less not collected is collected, and loan repayments plus savings deposits are the cash to count'); }
rule(/Short by.{0,60}Ksh\s100\.00/.test((pages['teller-till en-KE'] ?? '').replace(/<[^>]+>/g, '')), 'the till template counts its denominations and states the shortfall');

if (fails.length) { console.error(`smoke: ${fails.length} failed\n  ` + fails.join('\n  ')); process.exitCode = 1; }
else console.log(`smoke: ${Object.keys(cases).length} components and ${Object.keys(TEMPLATES).length} templates render; ${RULES.length + CHECKS.length + 2} rules hold`);
