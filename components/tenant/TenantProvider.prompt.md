Use `TenantProvider` (or `KasturiTenant.apply()` once per page) to give every Kasturi figure its currency, locale, zone, digits and direction. Never hard-code a currency or locale in a component call; pass `currency` only when a figure differs from the tenant default (a USD account in a KES tenant).

```jsx
import { TenantProvider } from '@mifos/kasturi';
<TenantProvider locale="fr-SN" currency="XOF" timeZone="Africa/Dakar">
  <Money amount={1250000} />            {/* 1 250 000 F CFA */}
  <AsOfChip asOf={iso} />               {/* au 07 oct. 2026 15:42 UTC+0 */}
</TenantProvider>
```

- Direction comes from the locale (ar, he, fa, ur → rtl). Components use logical properties; directional icons mirror; IDs stay LTR-isolated.
- `digits="native"` switches to the locale's own digits (Arabic-Indic for ar). Parsing accepts either.
- Dates: month as a word, order from locale, Gregorian. Timestamps 24-hour with a zone.
- Non-React hosts: `KasturiTenant.apply({ locale, currency, timeZone })` writes `<html lang dir data-kasturi-*>`.
- `KasturiFormat.money/date/dateTime/rate/number` format strings outside React with the same rules.
