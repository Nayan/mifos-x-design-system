/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* What every showcase page is built from: Page, Block (one component), Demo (one live example with its code),
 * CardFrame (a guideline card in a frame) and State (a value for a controlled example).
 * The code under a demo is printed from the live elements, so it cannot drift from what is shown. */
import { createContext, Fragment, isValidElement, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { CodeBlock } from '@astryxdesign/core/CodeBlock';
import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { TenantProvider } from '../src/components/index.ts';
import { formatDate, formatDateTime, formatMoney } from '../src/format/index.ts';
import { TENANTS } from '../templates/shared.tsx';

/** The choices in the top bar. Every demo on every page follows them. */
export interface Settings { theme: 'light' | 'dark'; density: 'comfortable' | 'dense'; locale: string }
export const SettingsContext = createContext<Settings>({ theme: 'light', density: 'comfortable', locale: 'en-KE' });

/** Formatters for the tenant picked in the top bar, for words a demo writes itself: a button that states its amount. */
export function useFormat() {
  const { locale } = useContext(SettingsContext);
  const [currency, timeZone] = TENANTS[locale] ?? TENANTS['en-KE'];
  const tenant = { locale, currency, timeZone };
  return {
    money: (amount: number) => formatMoney(amount, tenant)?.text ?? '',
    date: (iso: string) => formatDate(iso, tenant),
    dateTime: (iso: string) => formatDateTime(iso, tenant),
  };
}

/** Moves to another page of this site. main.tsx provides it. */
export const NavContext = createContext<(to: string) => void>(() => {});
/** A link to another page of this site: `to` is the page id, with an optional #anchor. A plain click swaps the page; any other click is the browser's. */
export function PageLink({ to, children }: { to: string; children: ReactNode }) {
  const go = useContext(NavContext);
  const [id, anchor] = to.split('#');
  return <a href={`?p=${id}${anchor ? `#${anchor}` : ''}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); go(to); }}>{children}</a>;
}

/* ---- Code from elements -------------------------------------------------------------------------------------- */

const nameOf = (type: unknown): string => {
  if (typeof type === 'string') return type;
  if (type === Fragment) return '';
  const t = type as { displayName?: string; name?: string; render?: { displayName?: string; name?: string }; type?: unknown };
  return t.displayName || t.name || t.render?.displayName || t.render?.name || (t.type ? nameOf(t.type) : '') || 'Component';
};
const setValue = () => {};
const quote = (s: string) => (s.includes("'") ? JSON.stringify(s) : `'${s}'`);

/** A value as it would be written inside { }. */
function literal(v: unknown): string {
  if (v === setValue) return 'setValue';
  if (typeof v === 'function') return '() => {}';
  if (typeof v === 'string') return quote(v);
  if (v === null || typeof v !== 'object') return String(v);
  if (isValidElement(v)) return element(v, '');
  if (Array.isArray(v)) return `[${v.map(literal).join(', ')}]`;
  return `{ ${Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : quote(k)}: ${literal(x)}`).join(', ')} }`;
}
function prop(key: string, v: unknown): string {
  if (v === true) return key;
  if (typeof v === 'string' && !v.includes('"') && !v.includes('\n')) return `${key}="${v}"`;
  return `${key}={${literal(v)}}`;
}
function element(node: unknown, indent: string): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return indent + String(node);
  if (Array.isArray(node)) return node.map((n) => element(n, indent)).filter(Boolean).join('\n');
  if (!isValidElement<Record<string, unknown>>(node)) return '';
  if (node.type === State) return element((node.props.children as StateProps<unknown>['children'])(node.props.initial, setValue), indent);
  const { children, ...rest } = node.props;
  const name = nameOf(node.type);
  if (!name) return element(children, indent);
  const props = Object.entries(rest).filter(([, v]) => v !== undefined).map(([k, v]) => prop(k, v));
  let open = `${indent}<${[name, ...props].join(' ')}`;
  if (open.length > 96) open = `${indent}<${name}\n${props.map((p) => `${indent}  ${p}`).join('\n')}\n${indent}`.trimEnd();
  const inner = element(children, indent + '  ');
  if (!inner) return `${open}${open.includes('\n') ? `\n${indent}` : ' '}/>`;
  const close = open.includes('\n') ? `\n${indent}>` : '>';
  if (!inner.includes('\n') && !inner.trim().startsWith('<') && (open + inner.trim()).length < 90) return `${open}${close}${inner.trim()}</${name}>`;
  return `${open}${close}\n${inner}\n${indent}</${name}>`;
}
/** JSX source for a demo's children. */
export const toCode = (node: ReactNode): string => element(node, '');

/* ---- State for controlled examples --------------------------------------------------------------------------- */

interface StateProps<T> { initial: T; children: (value: T, setValue: (value: T) => void) => ReactNode }
/** Holds one value for a controlled example: <State initial="">{(value, setValue) => <TextInput value={value} onChange={setValue} />}</State> */
export function State<T>({ initial, children }: StateProps<T>) {
  const [value, set] = useState(initial);
  return <>{children(value, set)}</>;
}

/* ---- Page parts ---------------------------------------------------------------------------------------------- */

export function Page({ title, summary, children }: { title: string; summary: ReactNode; children: ReactNode }) {
  return (
    <article className="site-page">
      <header className="site-page-head">
        <Heading level={1}>{title}</Heading>
        <p className="site-lead">{summary}</p>
      </header>
      {children}
    </article>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export interface BlockProps {
  /** The component or topic. It is the section heading and its anchor. */
  title: string;
  /** Where it comes from. kasturi: this package. astryx: used as it ships, with the Kasturi theme. */
  from?: 'kasturi' | 'astryx';
  /** The import path when it is not the title: 'Table' for useTableSortable, say. */
  path?: string;
  /** The names to import, when there is more than the title. */
  names?: string;
  /** The specimen card in this repository, from the site root. */
  card?: string;
  children: ReactNode;
  note?: ReactNode;
}
/** One component: heading, where to import it from, a note, then its demos. */
export function Block({ title, from, path, names, card, note, children }: BlockProps) {
  const source = from === 'kasturi' ? `'@mifos/kasturi${path ? `/${path}` : ''}'` : `'@astryxdesign/core/${path ?? title}'`;
  return (
    <section className="site-block">
      <Heading level={2} id={slug(title)}>{title}</Heading>
      {from ? (
        <p className="site-import">
          <span className="site-origin" data-from={from}>{from === 'kasturi' ? 'Kasturi' : 'Astryx, themed'}</span>
          <code>{`import { ${names ?? title} } from ${source};`}</code>
          {card ? <Link href={card} target="_blank" rel="noopener">Specimen card</Link> : null}
        </p>
      ) : null}
      {note ? <p className="site-note">{note}</p> : null}
      {children}
    </section>
  );
}

export interface DemoProps {
  title?: string;
  note?: ReactNode;
  /** row: side by side, wrapping. stack: one under another. fill: the demo takes the full width. */
  layout?: 'row' | 'stack' | 'fill';
  /** Source to show when the printed elements would not tell the story: a demo with its own state or hooks. */
  code?: string;
  /** Leave the demo on the page background, with no surface behind it. */
  isFlush?: boolean;
  children: ReactNode;
}
/** One live example on a stage that follows the top bar's tenant and density, with its code underneath. */
export function Demo({ title, note, layout = 'row', code, isFlush = false, children }: DemoProps) {
  const { density, locale } = useContext(SettingsContext);
  const [currency, timeZone] = TENANTS[locale] ?? TENANTS['en-KE'];
  return (
    <figure className="site-demo">
      {title ? <figcaption><Text weight="semibold">{title}</Text>{note ? <Text color="secondary" type="supporting"> · {note}</Text> : null}</figcaption> : null}
      <div className="site-stage" data-layout={layout} data-flush={isFlush ? '' : undefined} data-density={density}>
        <TenantProvider locale={locale} currency={currency} timeZone={timeZone} className="site-stage-inner">{children}</TenantProvider>
      </div>
      <details className="site-code">
        <summary>Code</summary>
        <CodeBlock code={code ?? toCode(children)} language="tsx" width="100%" hasLanguageLabel={false} isWrapped />
      </details>
    </figure>
  );
}

/** Running prose inside a page. */
export function Prose({ children }: { children: ReactNode }) { return <div className="site-prose">{children}</div>; }

/** A copyable block of source or shell. */
export function Source({ code, language = 'tsx', title }: { code: string; language?: string; title?: string }) {
  return <div className="site-source"><CodeBlock code={code.trim()} language={language} title={title} width="100%" hasLanguageLabel={!title} isWrapped /></div>;
}

/* ---- Cards and screens in frames ----------------------------------------------------------------------------- */

export interface CardInfo { path: string; group: string; name: string; subtitle: string; width: number; height: number }

/** A page of this repository in a frame, laid out at its own size and scaled down to the column when the column is narrower. */
export function Frame({ src, title, width, height, isLazy = true }: { src: string; title: string; width: number; height: number; isLazy?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current; if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / width)));
    ro.observe(el); return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className="site-frame" style={{ height: height * scale, maxWidth: width }}>
      <iframe src={src} title={title} loading={isLazy ? 'lazy' : undefined} width={width} height={height} style={{ transform: `scale(${scale})` }} />
    </div>
  );
}

/** A guideline or component card: its name, what it shows, and the card itself. */
export function CardFrame({ card }: { card: CardInfo }) {
  return (
    <section className="site-block">
      <Heading level={2} id={slug(card.name)}>{card.name}</Heading>
      <p className="site-note">{card.subtitle} <Link href={card.path} target="_blank" rel="noopener">Open the card</Link></p>
      <Frame src={card.path} title={card.name} width={card.width} height={card.height} />
    </section>
  );
}
