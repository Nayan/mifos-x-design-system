Every Kasturi screen sits in AppShell: rail of portals, portal sidebar, in-page header, content, optional agent or context panel, status bar.

```jsx
import { AppShell } from '@mifos/kasturi';
<AppShell portal="lending" nav="loans" tenant={{ locale: 'en-KE', currency: 'KES', timeZone: 'Africa/Nairobi' }}
  institution={{ name: 'Tamarind Community Bank', mark: 'TC', branch: 'Kisumu Central', branchCode: 'KSM-014' }} user={{ name: 'James Mutua', role: 'Loan officer' }}
  crumbs={['Lending', 'Loan accounts', 'Achieng Odhiambo']} title="Achieng Odhiambo" titleId="LN-0042-131002" status={{ tone: 'success', label: 'Active · current' }}
  meta={['Biashara business loan', 'Disbursed 07 Oct 2026']} tabs={['Overview', 'Schedule', 'Audit trail']} tab={tab} onTabChange={setTab}
  businessDate="2026-10-07" syncedAt={iso} environment="Production" agent={{ agent: 'Collections agent', state: 'working', task: '…' }}
  actions={<Button variant="primary" label="Record repayment" />} panel={<>…context…</>}>
  <Section title="Position" asOf={iso} padding={0}>…</Section>
</AppShell>
```

- No top bar: breadcrumb, title, identifier, status chip, meta and tabs live inside main and scroll with the page.
- Tabs only when each tab shows content the first view does not; pass `tab` and `onTabChange`, or omit `tabs`.
- The panel exists only when there is something to say: an agent that is working, needs input or has changes, or the `panel` prop. `panelState` is auto / open / closed. An idle agent shows only in the status bar.
- `tenant` scopes currency, locale and zone for every figure inside. Shortcuts: Alt+1–7 portals, `[` sidebar, `]` panel.
- On a phone the same screen needs no second build. When the shell is narrower than 640px the rail and the sidebar move into a drawer behind a menu button in a slim top bar, the title sits above its actions, the panel covers the page, the density is touch, and the status bar keeps the business date (and the environment, when it is not production). Check every staff screen at 390px wide, and let a row of action buttons wrap. `defaultIsPhone` is a hint for a server that knows the request came from a phone.
- Built on Astryx AppShell, SideNav, Layout, Breadcrumbs, TabList and Drawer. The rail and the status bar are Kasturi's.
