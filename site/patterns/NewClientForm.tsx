/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Pattern: an entry form. Labels of at most three words, help under the label, errors that say what to do next,
 * and a submit button that names the outcome. Nothing is validated until the first submit; after that, as you type. */
import { useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { DateInput } from '@astryxdesign/core/DateInput';
import { FormLayout } from '@astryxdesign/core/FormLayout';
import { RadioList, RadioListItem } from '@astryxdesign/core/RadioList';
import { Selector } from '@astryxdesign/core/Selector';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { TextInput } from '@astryxdesign/core/TextInput';
import { useToast } from '@astryxdesign/core/Toast';
import type { ISODateString } from '@astryxdesign/core/utils';
import { Button, MoneyInput, Section } from '@mifos/kasturi';

const BRANCHES = [{ value: 'KSM-014', label: 'Kisumu Central' }, { value: 'MSA-003', label: 'Mombasa Old Town' }, { value: 'NBO-001', label: 'Nairobi Kimathi Street' }];
const MINIMUM_DEPOSIT = 500;
const EMPTY = { name: '', born: undefined as ISODateString | undefined, idNumber: '', mobile: '', branch: 'KSM-014', kind: 'individual', deposit: null as number | null, consent: false };

export function NewClientForm() {
  const showToast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [tried, setTried] = useState(false);
  const set = <K extends keyof typeof EMPTY>(key: K) => (value: (typeof EMPTY)[K]) => setForm((f) => ({ ...f, [key]: value }));

  const errors: Partial<Record<keyof typeof EMPTY, string>> = {
    name: form.name.trim() ? undefined : 'Enter the name as it is on the identity document.',
    born: form.born ? undefined : 'Enter the date of birth.',
    idNumber: /^\d{7,8}$/.test(form.idNumber) ? undefined : 'An identity number has 7 or 8 digits.',
    mobile: /^0\d{9}$/.test(form.mobile.replace(/\s/g, '')) ? undefined : 'Enter all 10 digits, starting with 0.',
    deposit: form.deposit !== null && form.deposit >= MINIMUM_DEPOSIT ? undefined : 'An opening deposit is needed to open the account.',
    consent: form.consent ? undefined : 'The client must agree before the account is opened.',
  };
  const failed = Object.values(errors).filter(Boolean).length;
  const status = (key: keyof typeof EMPTY) => (tried && errors[key] ? { type: 'error' as const, message: errors[key] } : undefined);

  const submit = () => {
    setTried(true);
    if (failed) return;
    showToast({ body: `Client created. ${form.name} is CL-0042-002115.` });
    setForm(EMPTY); setTried(false);
  };

  return (
    <Section title="New client" description="Kisumu Central · opens a savings account with the first deposit">
      <VStack gap={5} maxWidth={560}>
        {tried && failed ? <Banner status="error" title={`Client not created. ${failed} ${failed === 1 ? 'field needs' : 'fields need'} attention.`} /> : null}
        <FormLayout>
          <TextInput label="Full name" value={form.name} onChange={set('name')} description="As it is on the identity document." isRequired status={status('name')} />
          <DateInput label="Date of birth" value={form.born} onChange={set('born')} max="2008-10-07" format="date" isRequired status={status('born')} />
          <TextInput label="Identity number" value={form.idNumber} onChange={set('idNumber')} inputMode="numeric" isRequired status={status('idNumber')} />
          <TextInput label="Mobile number" type="tel" value={form.mobile} onChange={set('mobile')} description="Used for receipts and mobile money." isRequired status={status('mobile')} />
          <Selector label="Branch" options={BRANCHES} value={form.branch} onChange={set('branch')} />
          <RadioList label="Client type" value={form.kind} onChange={set('kind')} orientation="horizontal">
            <RadioListItem value="individual" label="Individual" />
            <RadioListItem value="group" label="Group" />
            <RadioListItem value="business" label="Business" />
          </RadioList>
          <MoneyInput label="Opening deposit" value={form.deposit} onChange={set('deposit')} min={MINIMUM_DEPOSIT} hasReadback isRequired error={tried ? errors.deposit : undefined} />
          <CheckboxInput label="The client agrees to the account terms" value={form.consent} onChange={set('consent')} status={tried && errors.consent ? { type: 'error', message: errors.consent } : undefined} />
        </FormLayout>
        <HStack gap={2}>
          <Button variant="primary" label="Create client" onClick={submit} />
          <Button variant="ghost" label="Clear form" onClick={() => { setForm(EMPTY); setTried(false); }} />
        </HStack>
      </VStack>
    </Section>
  );
}
