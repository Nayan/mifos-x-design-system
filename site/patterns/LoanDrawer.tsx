/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Pattern: a record beside its list. A row opens a drawer with the record's figures and its trail; the list stays where it was. */
import { useState } from 'react';
import { Drawer, DrawerHeader } from '@astryxdesign/core/Drawer';
import { Layout, LayoutContent } from '@astryxdesign/core/Layout';
import { List, ListItem } from '@astryxdesign/core/List';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { VStack } from '@astryxdesign/core/Stack';
import { AgeingIndicator, AuditTrailRow, Money, Section, useTenant } from '@mifos/kasturi';
import { formatDate, formatRate } from '@mifos/kasturi/format';
import { LOANS } from '../data.ts';
import type { Loan } from '../data.ts';

export function LoanDrawer() {
  const tenant = useTenant();
  const [open, setOpen] = useState<Loan | null>(null);
  const loan = open ?? LOANS[0];   // keeps the drawer's content in place while it closes

  return (
    <Section title="Collections queue" count={4} padding={0}>
      <List hasDividers>
        {LOANS.filter((l) => l.dpd > 0).slice(0, 4).map((l) => (
          <ListItem key={l.id} label={l.client} description={<span data-kasturi-id="">{l.id}</span>} onClick={() => setOpen(l)}
            endContent={<><AgeingIndicator variant="inline" dpd={l.dpd} /> <Money amount={l.outstanding} /></>} />
        ))}
      </List>

      <Drawer isOpen={open !== null} onOpenChange={(isOpen) => { if (!isOpen) setOpen(null); }} label={`Loan ${loan.id}`} width={420}>
        <Layout
          header={<DrawerHeader title={loan.client} subtitle={<span data-kasturi-id="">{loan.id}</span>} onOpenChange={() => setOpen(null)} />}
          content={
            <LayoutContent>
              <VStack gap={5} padding={4}>
                <MetadataList>
                  <MetadataListItem label="Outstanding"><Money amount={loan.outstanding} /></MetadataListItem>
                  <MetadataListItem label="Arrears"><AgeingIndicator variant="inline" dpd={loan.dpd} /></MetadataListItem>
                  <MetadataListItem label="Product">{loan.product}</MetadataListItem>
                  <MetadataListItem label="Rate">{formatRate(loan.rate, 'p.a., reducing', { tenant })}</MetadataListItem>
                  <MetadataListItem label="Next due">{formatDate(loan.nextDue, { tenant })}</MetadataListItem>
                  <MetadataListItem label="Loan officer">{loan.officer}</MetadataListItem>
                </MetadataList>
                <div>
                  <AuditTrailRow isFirst at="2026-10-06T08:40:00Z" actor={{ name: 'Collections agent', kind: 'agent' }} action="sent a reminder by SMS" target={loan.id} eventId="EVT-2610060112" />
                  <AuditTrailRow isLast at="2026-10-02T13:05:00Z" actor={{ name: loan.officer, kind: 'person', role: 'Loan officer' }} action="logged a promise to pay" target={loan.id} reason="Client will pay after the maize harvest is sold." eventId="EVT-2610020377" />
                </div>
              </VStack>
            </LayoutContent>
          }
        />
      </Drawer>
    </Section>
  );
}
