/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Pattern: confirm before money moves. The button states the amount; the dialog restates amount, payee and date;
 * the confirm button repeats the outcome verb and the amount, and stays busy with its words while it posts. */
import { useState } from 'react';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { Button, Money, StatusChip, useTenant } from '@mifos/kasturi';
import { formatDate, formatMoney } from '@mifos/kasturi/format';

const DISBURSAL = { amount: 350000, fee: 5900, payee: 'Achieng Odhiambo', account: 'LN-0042-131002', wallet: '0712 345 678', valueDate: '2026-10-07' };

export function ConfirmPosting() {
  const tenant = useTenant();
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const amount = formatMoney(DISBURSAL.amount, { tenant })?.text;

  const disburse = async () => {
    await new Promise((done) => setTimeout(done, 1200));   // the call to core banking
    setIsOpen(false); setSent(true);
  };

  return (
    <HStack gap={3} vAlign="center" wrap="wrap">
      <Button variant="primary" label={`Disburse ${amount}`} isDisabled={sent} disabledReason="Sent for approval. A checker must approve it before the money moves." onClick={() => setIsOpen(true)} />
      {sent ? <><StatusChip tone="info" label="Awaiting approval" /><Button variant="ghost" label="Start again" onClick={() => setSent(false)} /></> : null}

      <Dialog isOpen={isOpen} onOpenChange={setIsOpen} purpose="required" width={440}>
        <DialogHeader title={`Disburse ${amount}?`} subtitle="Check the payee and the date. A checker approves it before it posts." onOpenChange={setIsOpen} />
        <VStack gap={4} padding={4}>
          <MetadataList>
            <MetadataListItem label="Amount"><Money amount={DISBURSAL.amount} /></MetadataListItem>
            <MetadataListItem label="Fee deducted"><Money amount={-DISBURSAL.fee} /></MetadataListItem>
            <MetadataListItem label="Client receives"><Money amount={DISBURSAL.amount - DISBURSAL.fee} /></MetadataListItem>
            <MetadataListItem label="Payee">{DISBURSAL.payee}</MetadataListItem>
            <MetadataListItem label="Loan account"><span data-kasturi-id="">{DISBURSAL.account}</span></MetadataListItem>
            <MetadataListItem label="Paid to">Mobile money · <span data-kasturi-id="">{DISBURSAL.wallet}</span></MetadataListItem>
            <MetadataListItem label="Value date">{formatDate(DISBURSAL.valueDate, { tenant })}</MetadataListItem>
          </MetadataList>
          <Text type="supporting" color="secondary">A disbursal cannot be edited after it posts. It can be reversed.</Text>
          <HStack gap={2} hAlign="end">
            <Button variant="ghost" label="Go back" onClick={() => setIsOpen(false)} />
            <Button variant="primary" label={`Disburse ${amount}`} busyLabel="Sending for approval…" clickAction={disburse} />
          </HStack>
        </VStack>
      </Dialog>
    </HStack>
  );
}
