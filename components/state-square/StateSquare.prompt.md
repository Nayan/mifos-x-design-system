Use StateSquare for one instalment's state anywhere a schedule is shown: a Schedule tab row, a list of instalments. InstalmentChart draws these itself.

```jsx
import { StateSquare } from '@mifos/kasturi';
<StateSquare state="overdue" share={0.45} />   // read as "Overdue, 45% paid"
<StateSquare state="paid-late" size={14} isDecorative />   // beside words that already say the state
```

- Paid is solid; paid late is solid with a hole; overdue fills from the bottom by `share`; next is an accent edge; later a thin edge; written off is striped; rescheduled has a dashed edge. No two states differ by colour alone.
- It is an image with the state in words, unless `isDecorative`.
