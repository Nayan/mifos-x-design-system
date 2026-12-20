/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

'use client';
/* Kasturi's components: Astryx parts with Kasturi's financial rules on top. The formatters they use are in ../format.
 * 'use client': every component here uses hooks or context, as Astryx's own do. A React Server Component imports them through this boundary. */
export { TenantProvider, useTenant } from './TenantProvider.tsx';
export type { TenantProviderProps } from './TenantProvider.tsx';
export { Button } from './Button.tsx';
export type { ButtonProps, DisabledWithReason } from './Button.tsx';
export { Section } from './Section.tsx';
export type { SectionProps, SectionAction } from './Section.tsx';
export { AppShell, KasturiPortals } from './AppShell.tsx';
export type { AppShellProps, Portal } from './AppShell.tsx';
export { PhoneShell } from './PhoneShell.tsx';
export type { PhoneShellProps, PhoneTab } from './PhoneShell.tsx';
export { Money } from './Money.tsx';
export type { MoneyProps } from './Money.tsx';
export { Footing, FootingRow } from './Footing.tsx';
export type { FootingProps, FootingRowProps } from './Footing.tsx';
export { MoneyInput } from './MoneyInput.tsx';
export type { MoneyInputProps } from './MoneyInput.tsx';
export { CitedFigure } from './CitedFigure.tsx';
export type { CitedFigureProps } from './CitedFigure.tsx';
export { AsOfChip } from './AsOfChip.tsx';
export type { AsOfChipProps } from './AsOfChip.tsx';
export { KpiTile } from './KpiTile.tsx';
export type { KpiTileProps } from './KpiTile.tsx';
export { StatusChip, AgeMark, AGE_LABELS } from './StatusChip.tsx';
export type { StatusChipProps } from './StatusChip.tsx';
export { AgeingIndicator, ageStep } from './AgeingIndicator.tsx';
export type { AgeingIndicatorProps, AgeingBucket } from './AgeingIndicator.tsx';
export { LedgerTable } from './LedgerTable.tsx';
export type { LedgerTableProps, LedgerColumn, LedgerRow, LedgerTotal, LedgerMessage } from './LedgerTable.tsx';
export { AuditTrailRow } from './AuditTrailRow.tsx';
export type { AuditTrailRowProps, AuditActor, AuditChange } from './AuditTrailRow.tsx';
export { AgentStatus } from './AgentStatus.tsx';
export type { AgentStatusProps, AgentAction } from './AgentStatus.tsx';
export { AccountBalance } from './AccountBalance.tsx';
export type { AccountBalanceProps, AccountHold } from './AccountBalance.tsx';
export { DepositTerm } from './DepositTerm.tsx';
export type { DepositTermProps } from './DepositTerm.tsx';
export { TillSummary } from './TillSummary.tsx';
export type { TillSummaryProps, TillDenomination } from './TillSummary.tsx';
export { PostingRun } from './PostingRun.tsx';
export type { PostingRunProps, PostingStage, PostingException } from './PostingRun.tsx';
export { Donut } from './Donut.tsx';
export type { DonutProps, DonutPart } from './Donut.tsx';
export { BarList } from './BarList.tsx';
export type { BarListProps, BarListRow } from './BarList.tsx';
export { Columns } from './Columns.tsx';
export type { ColumnsProps, Column } from './Columns.tsx';
export { Ring } from './Ring.tsx';
export type { RingProps } from './Ring.tsx';
export { SegmentedBar } from './SegmentedBar.tsx';
export type { SegmentedBarProps, SegmentedBarPart, SegmentKind } from './SegmentedBar.tsx';
export { InstalmentChart } from './InstalmentChart.tsx';
export type { InstalmentChartProps, Instalment } from './InstalmentChart.tsx';
export { StateSquare, INSTALMENT_STATES } from './StateSquare.tsx';
export type { StateSquareProps, InstalmentState } from './StateSquare.tsx';
export type { ChartProps, ChartFormat } from './Chart.tsx';
