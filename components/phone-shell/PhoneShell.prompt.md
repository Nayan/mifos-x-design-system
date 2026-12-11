A screen for someone holding a phone sits in PhoneShell: a client's self-service, a field officer's round. Staff screens at a desk stay on AppShell.

```jsx
import { PhoneShell, Section, AccountBalance, Button } from '@mifos/kasturi';
<PhoneShell tenant={{ locale: 'en-KE', currency: 'KES', timeZone: 'Africa/Nairobi' }} institution={{ name: 'Tamarind Community Bank', mark: 'TC' }}
  title="Jamii Savings" subtitle="SA-0042-118736" back={{ label: 'Back to home', href: '/' }}
  tabs={[{ id: 'home', label: 'Home', icon: 'kasturi:house', href: '/' }, { id: 'accounts', label: 'Accounts', icon: 'kasturi:wallet', href: '/accounts' },
    { id: 'transfer', label: 'Transfer', icon: 'kasturi:arrow-left-right', href: '/transfer' }, { id: 'loans', label: 'Loans', icon: 'kasturi:hand-coins', href: '/loans', count: 1 }]}
  tab="accounts"
  footer={<Button variant="primary" label="Transfer from this account" href="/transfer" />}>
  <Section title="Balance"><AccountBalance ledger={84250.4} holds={holds} minimumBalance={500} asOf={iso} /></Section>
</PhoneShell>
```

- Four regions: top bar (the institution's mark, or `back`, then title and one or two icon `actions`), the page (the only part that scrolls), `footer`, tab bar.
- `footer` holds the screen's one primary action, full width, above the tab bar. A second button under it is the way back ("Change the details"). The primary button names the act and the amount: "Transfer Ksh 15,000.00".
- `tabs`: three to five destinations, each with a label. A tab is never an icon alone. `count` is things waiting behind the tab. Pass `href` per tab, or `onTabChange`.
- Inside a flow (transfer, repay, apply) leave `tabs` out and put where the flow stands in `subtitle`: "Step 2 of 3 · Check". A flow is three screens: enter, check, receipt. The check screen restates the amount, the parties and the date, and shows the sum with `Footing`.
- The density is touch (`data-density="touch"`, set here): controls 44px, rows 56px, body text 16px. Do not set a density inside it.
- Lists of money are `LedgerTable layout="list"`. Navigation rows are Astryx `List` and `ListItem` with `href`. Choices are `RadioList` or `Selector`. A consent is a `CheckboxInput`, and the button it guards is disabled with its reason.
- `tenant` scopes currency, locale and zone for every figure inside. The shell respects the phone's safe areas.
- Built on Astryx AppShell, TopNav, Heading and IconButton. The footer and the tab bar are Kasturi's: Astryx has no bottom tab bar.
