Use Button for every action. The label says what happens and to how much.

```jsx
import { Button } from '@mifos/kasturi';
<Button variant="primary" icon={<Icon icon="kasturi:banknote" />} label="Deposit Ksh 18,450.00" />
<Button variant="primary" isLoading busyLabel="Posting…" label="Post Ksh 4,860.00" />
<Button isDisabled disabledReason="Till is closed. Open the till to take cash." label="Withdraw" />
<Button variant="destructive" icon={<Icon icon="kasturi:undo-2" />} label="Reverse entry" />
```

- Astryx Button with two Kasturi rules on top. Variants: primary (one per view), secondary, ghost, destructive (outlined). Sizes sm / md / lg.
- Disabled is a neutral recipe, never a faded accent, and always carries `disabledReason`, which is shown in words beside the button. `isDisabled` without a reason fails the type-check.
- Busy keeps its words and names the act ("Posting…"). Never "Submit", "OK" or "Confirm" on its own.
