/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Banking modules: Kasturi's larger parts. Each one is a piece of a core banking screen with its rules built in. */
import { AccountBalance, AgeingIndicator, AgentStatus, DepositTerm, KpiTile, PostingRun, TillSummary } from '@mifos/kasturi';
import { AS_OF, BUSINESS_DATE } from '../data.ts';
import { Block, Demo, Frame, Page, State } from '../kit.tsx';
import { PortfolioStrip } from '../patterns/PortfolioStrip.tsx';
import portfolioStripSource from '../patterns/PortfolioStrip.tsx?raw';

const provenance = { source: 'Loan ledger', record: 'GL-1201', formula: 'Σ principal outstanding, all active accounts', computedAt: AS_OF };
const NOTES = [{ value: 1000 }, { value: 500 }, { value: 200 }, { value: 100 }, { value: 50 }, { value: 20, kind: 'coin' as const }, { value: 10, kind: 'coin' as const }];
const COUNTED = [302, 61, 40, 33, 21, 14, 9];

export function Portfolio() {
  return (
    <Page title="KPIs and ageing" summary="A headline figure states its change against a named basis, where it came from and how old it is. Arrears read by shape as well as colour.">
      <Block title="KpiTile" from="kasturi" card="components/kpi-tile/kpi-tile.card.html"
        note="A headline figure with its delta, the basis of the delta, provenance and as-of. polarity says which direction is good, so a falling risk figure is not painted as bad news.">
        <Demo layout="fill">
          <div className="site-tiles">
            <KpiTile label="Gross loan book" amount={372741856.4} delta={12450000} deltaBasis="vs 30 Sept 2026" asOf={AS_OF} provenance={provenance} />
            <KpiTile label="Portfolio at risk 30+" amount={6.4} unit="%" delta={0.3} deltaBasis="vs 30 Sept 2026" polarity="down-good" asOf={AS_OF} />
            <KpiTile label="Collections this month" amount={31842050} delta={-1240000} deltaBasis="vs Sept, same day" asOf="2026-10-06T20:00:00Z" asOfState="stale" onRefresh={() => {}} />
          </div>
        </Demo>
        <Demo title="Loading and unavailable" note="a skeleton of the figure's own size; a reason, never a zero" layout="fill">
          <div className="site-tiles">
            <KpiTile label="Disbursals today" amount={undefined} isLoading />
            <KpiTile label="Write-offs" amount={null} unavailableReason="Ledger close pending for 30 Sept 2026." />
            <KpiTile label="Average days past due" amount={11} unit="days" delta={-2} deltaBasis="vs Sept" polarity="down-good" />
          </div>
        </Demo>
      </Block>
      <Block title="AgeingIndicator" from="kasturi" card="components/ageing-indicator/ageing-indicator.card.html"
        note="Days past due as a distribution across the book, or inline for one loan. Dot, half, full, ring, square: the bucket reads without colour.">
        <Demo layout="fill">
          <div className="site-fill">
            <AgeingIndicator title="Portfolio ageing · Kisumu Central" hasLegend
              buckets={[{ amount: 318462000, count: 24106 }, { amount: 30420500, count: 1408 }, { amount: 12188400, count: 611 }, { amount: 6840900, count: 322 }, { amount: 4830056.4, count: 180 }]} />
          </div>
        </Demo>
        <Demo title="Inline" note="in a table cell or beside a loan">
          <AgeingIndicator variant="inline" dpd={0} />
          <AgeingIndicator variant="inline" dpd={12} />
          <AgeingIndicator variant="inline" dpd={47} />
          <AgeingIndicator variant="inline" dpd={78} />
          <AgeingIndicator variant="inline" dpd={134} />
          <AgeingIndicator variant="inline" dpd={null} />
        </Demo>
      </Block>
      <Block title="KPI strip" note="Tiles in one square section, divided by hairlines: the top of a portfolio or branch page.">
        <Demo layout="fill" isFlush code={portfolioStripSource}><PortfolioStrip /></Demo>
      </Block>
    </Page>
  );
}

export function Deposits() {
  return (
    <Page title="Deposits" summary="An available balance is an equation the operator can check line by line. A term deposit shows where it stands in its term and what closing early would pay.">
      <Block title="AccountBalance" from="kasturi" card="components/account-balance/account-balance.card.html"
        note="Ledger, less uncleared, holds and the minimum, plus any overdraft, equals available. Holds are itemised. If core banking reports a different available figure, the component says so instead of hiding it.">
        <Demo title="Savings with holds" layout="fill">
          <div className="site-fill">
            <AccountBalance ledger={84250.4} uncleared={2500} holds={[{ label: 'Loan guarantee', amount: 5000, ref: 'LN-0042-131002' }, { label: 'Court order', amount: 1200, ref: 'HLD-26-0091' }]}
              minimumBalance={500} accruedInterest={312.18} interestRate={6} interestBasis="p.a., daily balance, posted monthly" lastPosted="2026-09-30" asOf={AS_OF} />
          </div>
        </Demo>
        <Demo title="Overdrawn current account" layout="fill"><div className="site-fill"><AccountBalance ledger={-18400} overdraftLimit={100000} /></div></Demo>
        <Demo title="Core disagrees" note="the stated available figure does not match the sum" layout="fill">
          <div className="site-fill"><AccountBalance ledger={12000} holds={[{ label: 'ATM pre-authorisation', amount: 300 }]} available={11900} /></div>
        </Demo>
      </Block>
      <Block title="DepositTerm" from="kasturi" card="components/deposit-term/deposit-term.card.html"
        note="A fixed or recurring deposit: the term as a track, the rate with its basis, the maturity amount, and the early-closure payout with the reason it is lower.">
        <Demo title="Fixed deposit" layout="fill">
          <div className="site-fill">
            <DepositTerm kind="fixed" termLabel="12 months" principal={250000} rate={9.5} rateBasis="p.a., compounded quarterly" startDate="2026-03-14" maturityDate="2027-03-14" today={BUSINESS_DATE}
              interestToDate={13588.84} maturityAmount={274609.57} onMaturity="Renew principal for 12 months at the then-current rate; pay interest to SA-0042-118736"
              earlyClosure={{ amount: 258417.3, basis: 'Rate reduced by 1.0 pp for closing before term' }} />
          </div>
        </Demo>
        <Demo title="Recurring deposit, one instalment missed" layout="fill">
          <div className="site-fill">
            <DepositTerm kind="recurring" termLabel="24 months" instalment={5000} paid={{ done: 9, total: 24, missed: 1, missedAt: [6] }} depositedToDate={45000} rate={8} rateBasis="p.a., compounded quarterly"
              startDate="2026-01-05" maturityDate="2028-01-05" today={BUSINESS_DATE} interestToDate={1688.4} maturityAmount={130414.5} nextDue="2026-10-05" state="overdue" onMaturity="Transfer to SA-0042-118736" />
          </div>
        </Demo>
      </Block>
    </Page>
  );
}

export function Operations() {
  return (
    <Page title="Teller, posting and agents" summary="The work of a branch day: counting a till, posting a run across thousands of accounts, and an agent working beside the operator.">
      <Block title="TillSummary" from="kasturi" card="components/till-summary/till-summary.card.html"
        note="Opening float, cash in and out, expected cash, and a count by denomination. The variance is stated in words: short by, over by, or balanced. Change a count to see it.">
        <Demo layout="fill">
          <div className="site-fill">
            <State initial={COUNTED as (number | null)[]}>
              {(value, setValue) => (
                <TillSummary opening={150000} cashIn={412850} cashOut={188200} cashInCount={46} cashOutCount={19} limit={500000}
                  denominations={NOTES.map((d, i) => ({ ...d, count: value[i] }))} onCountChange={(index, count) => setValue(value.map((c, i) => (i === index ? count : c)))} />
              )}
            </State>
          </div>
        </Demo>
      </Block>
      <Block title="PostingRun" from="kasturi" card="components/posting-run/posting-run.card.html"
        note="An interest or charge run: how many accounts, how much, which stage, and the exceptions that must be resolved before it posts.">
        <Demo layout="fill">
          <div className="site-fill">
            <PostingRun title="Interest posting · September" product="All savings products" period={{ from: '2026-09-01', to: '2026-09-30' }} state="review"
              accounts={{ total: 18902, done: 18899, exceptions: 3 }} amount={3402118.4} withheld={510317.76}
              stages={[{ label: 'Accrue', detail: 'Daily, 30 days', state: 'done' }, { label: 'Calculate', detail: '18,899 accounts', state: 'done' }, { label: 'Review', detail: '3 exceptions', state: 'current' }, { label: 'Post', state: 'todo' }]}
              exceptions={[
                { account: 'SA-0042-088410', client: 'Fatuma Hassan', reason: 'Account blocked for debits and credits by court order', amount: 41.2 },
                { account: 'SA-0042-061733', client: 'Peter Ochieng', reason: 'Client deceased; awaiting estate instruction', amount: 188.06 },
                { account: 'SA-0042-130977', client: 'Kilimo Farmers Cooperative', reason: 'Withholding-tax exemption certificate expired 30 Sept', amount: 2210.5 },
              ]} />
          </div>
        </Demo>
      </Block>
      <Block title="AgentStatus" from="kasturi" card="components/agent-status/agent-status.card.html"
        note="What an AI agent is doing, in the third person and by its job: idle, working, needs input, done or paused. Confidence is a word with its basis, and every claim names its sources.">
        <Demo layout="fill">
          <div className="site-fill site-stack">
            <AgentStatus agent="Reconciliation agent" state="working" task="matching direct debit returns to instalments" progress={{ done: 9, total: 14, unit: 'allocations' }} actions={[{ label: 'Pause', onClick: () => {} }]} />
            <AgentStatus agent="Collections agent" state="needs-input" task="cannot tell whether return code R03 on LN-0042-104017 is client- or bank-side" actions={[{ label: 'Answer', onClick: () => {} }]} />
            <AgentStatus agent="Collections agent" state="done" task="reviewed 612 accounts in 61–90 days past due" changes={['Proposed a late-payment interest waiver on LN-0042-104017, awaiting approval', 'Flagged 3 accounts for a field visit']}
              confidence={{ level: 'medium', basis: '3 prior on-time instalments; return code R03 is bank-side' }} sources={['DD-RET-2610050112', 'EVT-9E77C2']} actions={[{ label: 'Review', onClick: () => {} }]} />
            <AgentStatus agent="Reconciliation agent" state="paused" task="matching direct debit returns to instalments" progress={{ done: 9, total: 14 }} pausedBy="Grace Wambui at 11:48 EAT" actions={[{ label: 'Resume', onClick: () => {} }]} />
          </div>
        </Demo>
      </Block>
    </Page>
  );
}

export function Shell() {
  return (
    <Page title="App shell" summary="Every Kasturi screen sits in one shell: a rail of portals, the portal's sidebar, the page with its own header, an optional panel for the agent and context, and a status bar. No top bar.">
      <Block title="AppShell" from="kasturi" card="components/app-shell/app-shell.card.html"
        note="Pass the portal, the page title, the record's identifier and status, actions and tabs; the shell lays them out and scopes the tenant for everything inside. The frame below is the Portal workspace template, live. Its sidebar leads to the other ten screens.">
        <Frame src="templates/portal-workspace/index.html?frame=none" title="Portal workspace" width={1440} height={900} />
      </Block>
    </Page>
  );
}
