/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Pattern: a checker's decision. Kasturi ships no approval component; this is composed from existing parts.
 * The checker sees who asked, what changes and why, approves with the amount in the button, or returns it with a reason. */
import { useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { TextArea } from '@astryxdesign/core/TextArea';
import { AuditTrailRow, Button, Section, StatusChip, useTenant } from '@mifos/kasturi';
import { formatMoney } from '@mifos/kasturi/format';

type Decision = 'pending' | 'approved' | 'returned';

export function ApprovalStep() {
  const tenant = useTenant();
  const [decision, setDecision] = useState<Decision>('pending');
  const [returning, setReturning] = useState(false);
  const [reason, setReason] = useState('');
  const amount = formatMoney(350000, { tenant })?.text;

  return (
    <Section title="Approve disbursal" count={<StatusChip size="sm" tone={decision === 'approved' ? 'success' : decision === 'returned' ? 'neutral' : 'warning'} label={decision === 'approved' ? 'Approved' : decision === 'returned' ? 'Returned to maker' : 'Awaiting your approval'} />}>
      <VStack gap={4} maxWidth={640}>
        <AuditTrailRow isFirst isLast at="2026-10-07T12:18:00Z" actor={{ name: 'Joseph Wekesa', kind: 'person', role: 'Loan officer', on: 'Kisumu Central' }}
          action="requested a disbursal" target="LN-0042-131002"
          changes={[{ field: 'Disbursed', from: 0, to: 350000, kind: 'money' }, { field: 'Status', from: 'Approved', to: 'Active' }]}
          reason="Tranche 1 of 1. Offer letter signed on 06 Oct 2026." eventId="EVT-2610070431" />
        {decision !== 'pending' ? (
          <Banner status={decision === 'approved' ? 'success' : 'info'}
            title={decision === 'approved' ? `${amount} disbursed to Achieng Odhiambo.` : 'Returned to Joseph Wekesa.'}
            description={decision === 'returned' ? reason : undefined}
            endContent={<Button variant="ghost" size="sm" label="Show again" onClick={() => { setDecision('pending'); setReturning(false); setReason(''); }} />} />
        ) : returning ? (
          <VStack gap={3}>
            <TextArea label="Reason for returning" value={reason} onChange={setReason} description="The maker sees this. It is kept in the audit trail." isRequired rows={2} />
            <HStack gap={2}>
              <Button variant="primary" label="Return to maker" isDisabled={!reason.trim()} disabledReason="Write a reason first." onClick={() => setDecision('returned')} />
              <Button variant="ghost" label="Cancel" onClick={() => setReturning(false)} />
            </HStack>
          </VStack>
        ) : (
          <HStack gap={2}>
            <Button variant="primary" label={`Approve ${amount}`} onClick={() => setDecision('approved')} />
            <Button label="Return to maker" onClick={() => setReturning(true)} />
          </HStack>
        )}
      </VStack>
    </Section>
  );
}
