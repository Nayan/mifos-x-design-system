/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* Every page of the site, in the order of the side navigation: from the smallest part to the whole screen. */
import type { ComponentType } from 'react';
import * as banking from './pages/banking.tsx';
import { Charts } from './pages/charts.tsx';
import * as data from './pages/data.tsx';
import * as elements from './pages/elements.tsx';
import * as forms from './pages/forms.tsx';
import { Foundation, FOUNDATION_PAGES } from './pages/foundations.tsx';
import * as navigation from './pages/navigation.tsx';
import * as overlays from './pages/overlays.tsx';
import * as patterns from './pages/patterns.tsx';
import { Phone } from './pages/phone.tsx';
import { Screens } from './pages/screens.tsx';
import * as start from './pages/start.tsx';

export interface PageDef { id: string; label: string; Component: ComponentType }
export interface NavGroup { title: string; pages: PageDef[] }
const page = (id: string, label: string, Component: ComponentType): PageDef => ({ id, label, Component });

export const NAV: NavGroup[] = [
  { title: 'Get started', pages: [page('overview', 'Overview', start.Overview), page('install', 'Install', start.Install), page('tenants', 'Theme and tenants', start.Tenants)] },
  { title: 'Foundations', pages: FOUNDATION_PAGES.map(({ id, title, group }) => page(id, title, () => <Foundation group={group} />)) },
  { title: 'Elements', pages: [page('buttons', 'Buttons and links', elements.Buttons), page('status', 'Status', elements.Status), page('figures', 'Figures', elements.Figures), page('text', 'Text, icons and people', elements.TextAndMedia), page('loading', 'Loading and progress', elements.Loading)] },
  { title: 'Forms', pages: [page('text-inputs', 'Text and amounts', forms.TextInputs), page('choices', 'Choices', forms.Choices), page('dates', 'Dates, times and files', forms.DatesAndFiles)] },
  { title: 'Navigation', pages: [page('menus', 'Menus', navigation.Menus), page('bars', 'Bars, tabs and steps', navigation.Bars)] },
  { title: 'Overlays', pages: [page('dialogs', 'Dialogs and drawers', overlays.Dialogs), page('popovers', 'Popovers and tips', overlays.Popovers), page('messages', 'Messages', overlays.Messages)] },
  { title: 'Data', pages: [page('tables', 'Tables', data.Tables), page('lists', 'Lists and details', data.Lists), page('surfaces', 'Sections and cards', data.Surfaces), page('charts', 'Charts', Charts)] },
  { title: 'Banking modules', pages: [page('portfolio', 'KPIs and ageing', banking.Portfolio), page('deposits', 'Deposits', banking.Deposits), page('operations', 'Teller, posting and agents', banking.Operations), page('shell', 'App shell', banking.Shell), page('phone', 'Phone', Phone)] },
  { title: 'Patterns', pages: [page('table-view', 'Table view', patterns.TableView), page('entry-form', 'Entry form', patterns.EntryForm), page('confirm', 'Confirm before posting', patterns.Confirm), page('approval', 'Approval step', patterns.Approval), page('record-drawer', 'Record drawer', patterns.RecordDrawer), page('kpi-strip', 'KPI strip', patterns.KpiStrip)] },
  { title: 'Screens', pages: [page('screens', 'All 22 screens', Screens)] },
];
export const PAGES = NAV.flatMap((group) => group.pages);
