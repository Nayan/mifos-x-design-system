Wrap any headline or derived figure so its source, formula and computed-at are one hover (or focus) away.

```jsx
import { CitedFigure } from '@mifos/kasturi';
<CitedFigure source="Loan book snapshot" record="SNAP-20261007-1842" formula="Σ principal outstanding, active loans" computedAt="2026-10-07T15:42:00Z">
  <Money amount={372741856.4} variant="kpi" />
</CitedFigure>
```

- 1px dotted underline in --kasturi-color-cite-underline; no icon, no colour.
- `exact` adds the unscaled figure to the card, for a figure shown scaled (`Ksh 372.74M`). KpiTile passes it for you.
- `align="end"` for right-aligned figures. `isInline` for print, where hover does not exist.
- The card is Astryx HoverCard holding an Astryx MetadataList; it opens on hover and on focus.
