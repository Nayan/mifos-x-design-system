/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Pattern: headline figures. One square section, tiles divided by hairlines (not floating cards), every tile with its
 * basis and as-of; the ageing bar underneath shows where the book stands. */
import { AgeingIndicator, KpiTile, Section } from '@mifos/kasturi';
import { AS_OF } from '../data.ts';

const provenance = { source: 'Loan ledger', record: 'GL-1201', formula: 'Σ principal outstanding, all active accounts', computedAt: AS_OF };

export function PortfolioStrip() {
  return (
    <Section title="Lending portfolio" asOf={AS_OF} businessDate="2026-10-07" padding={0}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 1, background: 'var(--color-border)' }}>
        <KpiTile variant="flush" label="Gross loan book" amount={372741856.4} delta={12450000} deltaBasis="vs 30 Sept 2026" provenance={provenance} />
        <KpiTile variant="flush" label="Portfolio at risk 30+" amount={6.4} unit="%" delta={0.3} deltaBasis="vs 30 Sept 2026" polarity="down-good" />
        <KpiTile variant="flush" label="Collections this month" amount={31842050} delta={-1240000} deltaBasis="vs Sept, same day" />
        <KpiTile variant="flush" label="Disbursals today" amount={4215000} />
      </div>
      <div style={{ padding: 'var(--spacing-4)', borderBlockStart: '1px solid var(--color-border)' }}>
        <AgeingIndicator title="Outstanding by days past due" hasLegend
          buckets={[{ amount: 318462000, count: 24106 }, { amount: 30420500, count: 1408 }, { amount: 12188400, count: 611 }, { amount: 6840900, count: 322 }, { amount: 4830056.4, count: 180 }]} />
      </div>
    </Section>
  );
}
