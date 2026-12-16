/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Overlays and feedback: what opens over the page, and how the page says what happened. All Astryx, under the Kasturi theme. */
import { AlertDialog } from '@astryxdesign/core/AlertDialog';
import { Banner } from '@astryxdesign/core/Banner';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { Drawer, DrawerHeader } from '@astryxdesign/core/Drawer';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { HoverCard } from '@astryxdesign/core/HoverCard';
import { Icon } from '@astryxdesign/core/Icon';
import { IconButton } from '@astryxdesign/core/IconButton';
import { InfoTip } from '@astryxdesign/core/InfoTip';
import { Layout, LayoutContent } from '@astryxdesign/core/Layout';
import { Link } from '@astryxdesign/core/Link';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { Popover } from '@astryxdesign/core/Popover';
import { HStack, VStack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { useToast } from '@astryxdesign/core/Toast';
import { Tooltip } from '@astryxdesign/core/Tooltip';
import { Button, Money } from '@mifos/kasturi';
import { Block, Demo, Page, State, useFormat } from '../kit.tsx';

export function Dialogs() {
  const { money, date } = useFormat();
  return (
    <Page title="Dialogs and drawers" summary="A dialog stops the page for one decision. Before money moves it restates the amount, the payee and the date, and its confirm button repeats the outcome.">
      <Block title="Dialog" from="astryx" names="Dialog, DialogHeader" note="A modal for one task. purpose says how it may be dismissed: info closes on a click outside, form and required do not.">
        <Demo>
          <State initial={false}>
            {(value, setValue) => (
              <>
                <Button label="Place a hold" onClick={() => setValue(true)} />
                <Dialog isOpen={value} onOpenChange={setValue} purpose="form" width={440}>
                  <DialogHeader title="Place a hold" subtitle="SA-0042-118736 · Wanjiru Kamau" onOpenChange={setValue} />
                  <VStack gap={4} padding={4}>
                    <MetadataList>
                      <MetadataListItem label="Available now"><Money amount={61230.5} /></MetadataListItem>
                      <MetadataListItem label="Hold"><Money amount={-15000} /></MetadataListItem>
                      <MetadataListItem label="Available after"><Money amount={46230.5} /></MetadataListItem>
                    </MetadataList>
                    <TextArea label="Reason" value="Court order KSM/2026/0418" description="Kept in the audit trail." rows={2} />
                    <HStack gap={2} hAlign="end">
                      <Button variant="ghost" label="Cancel" onClick={() => setValue(false)} />
                      <Button variant="primary" label={`Hold ${money(15000)}`} onClick={() => setValue(false)} />
                    </HStack>
                  </VStack>
                </Dialog>
              </>
            )}
          </State>
        </Demo>
      </Block>
      <Block title="AlertDialog" from="astryx" note="A yes or no before something that is hard to undo. The action label is the outcome, never OK.">
        <Demo>
          <State initial={false}>
            {(value, setValue) => (
              <>
                <Button variant="destructive" label="Reverse entry" onClick={() => setValue(true)} />
                <AlertDialog isOpen={value} onOpenChange={setValue} title={`Reverse ${money(18450)}?`}
                  description={`Cash deposit TXN-2610070418 of ${date('2026-10-07')} to Wanjiru Kamau. A reversing entry is posted today; the original stays in the ledger, struck through.`}
                  actionLabel="Reverse entry" cancelLabel="Keep entry" onAction={() => setValue(false)} />
              </>
            )}
          </State>
        </Demo>
      </Block>
      <Block title="Drawer" from="astryx" names="Drawer, DrawerHeader" note="A record beside its list. The list keeps its place while the drawer is open.">
        <Demo>
          <State initial={false}>
            {(value, setValue) => (
              <>
                <Button label="Open client" onClick={() => setValue(true)} />
                <Drawer isOpen={value} onOpenChange={setValue} label="Client" width={400}>
                  <Layout
                    header={<DrawerHeader title="Wanjiru Kamau" subtitle="CL-0042-002114 · Kisumu Central" onOpenChange={setValue} />}
                    content={
                      <LayoutContent>
                        <VStack gap={4} padding={4}>
                          <MetadataList>
                            <MetadataListItem label="Savings"><Money amount={61230.5} /></MetadataListItem>
                            <MetadataListItem label="Loans outstanding"><Money amount={92150} /></MetadataListItem>
                            <MetadataListItem label="Mobile">0712 345 678</MetadataListItem>
                            <MetadataListItem label="Client since">{date('2021-03-15')}</MetadataListItem>
                          </MetadataList>
                        </VStack>
                      </LayoutContent>
                    }
                  />
                </Drawer>
              </>
            )}
          </State>
        </Demo>
      </Block>
    </Page>
  );
}

export function Popovers() {
  return (
    <Page title="Popovers and tips" summary="Small things that float beside what they explain. They never carry the only copy of a figure or an action.">
      <Block title="Popover" from="astryx" note="Content that opens on a click and stays until dismissed: a filter, a short form, a breakdown.">
        <Demo>
          <Popover label="Available balance" width={280}
            content={
              <MetadataList>
                <MetadataListItem label="Ledger balance"><Money amount={84230.5} /></MetadataListItem>
                <MetadataListItem label="Holds"><Money amount={-15000} /></MetadataListItem>
                <MetadataListItem label="Minimum balance"><Money amount={-8000} /></MetadataListItem>
                <MetadataListItem label="Available"><Money amount={61230.5} /></MetadataListItem>
              </MetadataList>
            }>
            <Button label="How is this worked out?" variant="ghost" />
          </Popover>
        </Demo>
      </Block>
      <Block title="HoverCard" from="astryx" note="A preview on hover or focus: a client behind a name, a record behind a reference. Kasturi's CitedFigure is built on it.">
        <Demo>
          <Text>
            Opened by{' '}
            <HoverCard label="Joseph Wekesa" content={<VStack gap={1}><Text weight="semibold">Joseph Wekesa</Text><Text type="supporting" color="secondary">Loan officer · Kisumu Central</Text><Text type="supporting" color="secondary">412 active loans</Text></VStack>}>
              <Link href="#hovercard">J. Wekesa</Link>
            </HoverCard>
          </Text>
        </Demo>
      </Block>
      <Block title="Tooltip" from="astryx" note="A few words on hover or focus: the name of an icon button, the full text of something cut short.">
        <Demo>
          <Tooltip content="Refreshed 18:42 EAT"><IconButton label="Refresh" icon={<Icon icon="kasturi:refresh-cw" />} /></Tooltip>
          <Tooltip content="Reducing balance, charged monthly" placement="below"><Text>14.5% p.a.</Text></Tooltip>
        </Demo>
      </Block>
      <Block title="InfoTip" from="astryx" note="Help beside a label: what a figure means, how it is worked out.">
        <Demo>
          <HStack gap={1} vAlign="center"><Text type="label">Portfolio at risk 30+</Text><InfoTip content="Outstanding on loans 30 or more days past due, as a share of the gross loan book." /></HStack>
        </Demo>
      </Block>
    </Page>
  );
}

const TOAST_CODE = `const showToast = useToast();

<Button label="Post a receipt" onClick={() => showToast({ body: 'Receipt RC-2610070418 posted.' })} />
<Button label="Fail a payment" onClick={() => showToast({ type: 'error', body: 'Payment not posted. Wallet name does not match. Edit the name and retry.' })} />`;

function Toasts() {
  const showToast = useToast();
  return (
    <>
      <Button label="Post a receipt" onClick={() => showToast({ body: 'Receipt RC-2610070418 posted.' })} />
      <Button label="Fail a payment" onClick={() => showToast({ type: 'error', body: 'Payment not posted. Wallet name does not match. Edit the name and retry.' })} />
    </>
  );
}

export function Messages() {
  return (
    <Page title="Messages" summary="An error says what happened and what to do next. An empty state teaches. Nothing says “No data found”, and nothing reassures.">
      <Block title="Banner" from="astryx" note="A standing message about the page or a section of it. It stays until the condition clears.">
        <Demo layout="stack">
          <Banner status="warning" title="Figures are from 09:15 EAT." description="Core banking has not answered since then. Posting is paused." endContent={<Button size="sm" label="Retry now" />} />
          <Banner status="error" title="Payment not posted." description="Beneficiary name does not match the wallet. Edit the name and retry." />
          <Banner status="success" title="Till closed. Counted cash matches the ledger." isDismissable />
          <Banner status="info" title="Branch day closes at 16:30 EAT." />
        </Demo>
      </Block>
      <Block title="Toast" from="astryx" path="Toast" names="useToast" note="A short confirmation after an action. An error toast stays until dismissed; anything that needs a decision is a dialog.">
        <Demo code={TOAST_CODE}><Toasts /></Demo>
      </Block>
      <Block title="EmptyState" from="astryx" note="What an empty list says: why it is empty and how to see something.">
        <Demo layout="fill">
          <EmptyState title="No postings on 07 Oct 2026 for Kisumu Central" description="Postings appear here once the branch day opens. Change the value date to see earlier days." actions={<Button label="Show 06 Oct 2026" />} />
        </Demo>
      </Block>
    </Page>
  );
}
