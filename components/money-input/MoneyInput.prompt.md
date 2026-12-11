Use MoneyInput for every amount a person types: disbursal, waiver, refund, limit change.

```jsx
import { MoneyInput } from '@mifos/kasturi';
<MoneyInput label="Disbursal amount" value={amt} onChange={setAmt} max={1500000} maxLabel="sanctioned limit" isRequired />
```

- Value is a number in major units (null = empty). Never parse the display string yourself.
- The words read-back is the second channel against a missing zero; keep `hasReadback` on for any posting action.
- Astryx InputGroup and TextInput carry the label, hint, required mark and error; the currency is the group's prefix.
- Over-limit errors state the limit and the overage. The confirm dialog restates the amount and target.
