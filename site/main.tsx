/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* The showcase site: an Astryx AppShell around the pages in nav.tsx. Pages are picked by ?p=<id>, not by #hash,
 * so headings keep real anchors. The top bar's theme, density and tenant reach every example through SettingsContext. */
import { StrictMode, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell } from '@astryxdesign/core/AppShell';
import { Outline, useOutlineFromDOM } from '@astryxdesign/core/Outline';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Selector } from '@astryxdesign/core/Selector';
import { SideNav, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav';
import { Theme } from '@astryxdesign/core/theme';
import { ToastViewport } from '@astryxdesign/core/Toast';
import { TopNav, TopNavHeading } from '@astryxdesign/core/TopNav';
import { kasturiTheme } from '../dist/kasturi.js';
import { TENANTS } from '../templates/shared.tsx';
import { NavContext, SettingsContext } from './kit.tsx';
import type { Settings } from './kit.tsx';
import { NAV, PAGES } from './nav.tsx';

const REPO = 'https://github.com/openMF/mifos-x-design-system';
const TENANT_OPTIONS = Object.entries(TENANTS).map(([locale, [currency]]) => ({ value: locale, label: `${locale} · ${currency}` }));

const query = () => new URLSearchParams(location.search);
const pageFromAddress = () => PAGES.find((p) => p.id === query().get('p')) ?? PAGES[0];
/** ?theme=dark&density=dense&locale=ar-AE open the site that way; anything else falls back. */
function settingsFromAddress(): Settings {
  const q = query();
  return {
    theme: q.get('theme') === 'dark' ? 'dark' : 'light',
    density: q.get('density') === 'dense' ? 'dense' : 'comfortable',
    locale: TENANTS[q.get('locale') ?? ''] ? q.get('locale')! : 'en-KE',
  };
}
const isPlainClick = (e: React.MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button);

function App() {
  const [current, setCurrent] = useState(pageFromAddress);
  const [settings, setSettings] = useState(settingsFromAddress);
  const set = <K extends keyof Settings>(key: K) => (value: string) => setSettings((s) => ({ ...s, [key]: value }));
  const article = useRef<HTMLDivElement>(null);
  const anchor = useRef('');

  const go = useCallback((to: string) => {
    const [id, hash = ''] = to.split('#');
    history.pushState(null, '', `?p=${id}${hash ? `#${hash}` : ''}`);
    anchor.current = hash;
    setCurrent(PAGES.find((p) => p.id === id) ?? PAGES[0]);
  }, []);
  useEffect(() => {
    const back = () => setCurrent(pageFromAddress());
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, []);
  // A new page starts at its top, or at the heading the link named.
  useEffect(() => {
    document.title = current.id === PAGES[0].id ? 'Kasturi design system' : `${current.label} · Kasturi design system`;
    (anchor.current ? document.getElementById(anchor.current) : article.current)?.scrollIntoView();
    anchor.current = '';
  }, [current]);
  useEffect(() => { document.documentElement.dataset.theme = settings.theme; }, [settings.theme]);

  // Section headings only: not the titles of dialogs and sections inside an example.
  const outline = useOutlineFromDOM(article).filter((item) => item.level === 2 && !document.getElementById(item.id)?.closest('.site-stage, dialog'));
  const Current = current.Component;

  return (
    <Theme theme={kasturiTheme} mode={settings.theme}>
      <SettingsContext.Provider value={settings}>
        <NavContext.Provider value={go}>
          <ToastViewport>
            <AppShell
              height="fill"
              contentPadding={0}
              topNav={
                <TopNav
                  label="Site"
                  heading={<TopNavHeading logo={<span className="site-mark" aria-hidden="true" />} heading="Kasturi" subheading={`Design system · ${__BUILD__.version}`} headingHref="?p=overview" />}
                  endContent={
                    <div className="site-controls">
                      <SegmentedControl label="Theme" size="sm" value={settings.theme} onChange={set('theme')}>
                        <SegmentedControlItem value="light" label="Light" />
                        <SegmentedControlItem value="dark" label="Dark" />
                      </SegmentedControl>
                      <SegmentedControl label="Density" size="sm" value={settings.density} onChange={set('density')}>
                        <SegmentedControlItem value="comfortable" label="Comfortable" />
                        <SegmentedControlItem value="dense" label="Dense" />
                      </SegmentedControl>
                      <Selector label="Tenant" isLabelHidden size="sm" width={150} options={TENANT_OPTIONS} value={settings.locale} onChange={set('locale')} />
                      <a href={REPO}>GitHub</a>
                    </div>
                  }
                />
              }
              sideNav={
                <SideNav>
                  {NAV.map((group) => (
                    <SideNavSection key={group.title} title={group.title}>
                      {group.pages.map((p) => (
                        <SideNavItem key={p.id} label={p.label} href={`?p=${p.id}`} isSelected={p.id === current.id}
                          onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); go(p.id); } }} />
                      ))}
                    </SideNavSection>
                  ))}
                </SideNav>
              }>
              <div className="site-main">
                <div ref={article} className="site-article"><Current key={current.id} /></div>
                {outline.length > 1 ? <aside className="site-outline"><Outline key={current.id} label="On this page" items={outline} density="compact" /></aside> : null}
              </div>
              <footer className="site-footer">
                Kasturi {__BUILD__.version} on Astryx {__BUILD__.astryx} · MPL-2.0 · <a href={REPO}>Source on GitHub</a> · Specimen data is fictional: Tamarind Community Bank does not exist.
              </footer>
            </AppShell>
          </ToastViewport>
        </NavContext.Provider>
      </SettingsContext.Provider>
    </Theme>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
