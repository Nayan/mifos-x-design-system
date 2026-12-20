/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* ───────────────────────── Tenant locale ─────────────────────────
 * One place where currency, locale, time zone, digits and direction come from. No React, no DOM needed.
 * Resolution order (first defined wins):
 *   explicit props → context value (React hosts pass the nearest <TenantProvider>) → KasturiTenant.apply() / <html> attributes → fallback.
 * <html lang="fr-SN" dir="ltr" data-kasturi-currency="XOF" data-kasturi-time-zone="Africa/Dakar" data-kasturi-digits="latn">
 * Mifos X: map from the tenant's office currency, the user's `locale`, and the tenant time zone.
 * Server rendering: wrap the page in a <TenantProvider>. The server cannot read <html>, so without one it prints the fallback and the browser then prints the page's tenant. */

export interface TenantInput {
  locale?: string | null;
  currency?: string | null;
  timeZone?: string | null;
  /** latn · native · or an explicit Unicode numbering system (arab, deva, beng…). */
  digits?: string | null;
  zoneLabel?: string | null;
  hourCycle?: string | null;
  dir?: string | null;
}
export interface Tenant {
  locale: string;
  currency: string;
  timeZone: string;
  digits: string;
  hourCycle: string;
  zoneLabel?: string;
  dir: string;
  numberingSystem: string;
}

const FALLBACK = { locale: 'en-US', currency: 'USD', timeZone: 'UTC', digits: 'latn', hourCycle: 'h23' };
const RTL = /^(ar|he|iw|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/i;
const NATIVE: Record<string, string> = { ar: 'arab', fa: 'arabext', ur: 'arabext', ps: 'arabext', hi: 'deva', mr: 'deva', ne: 'deva', bn: 'beng', th: 'thai', my: 'mymr', km: 'khmr', lo: 'laoo' };

type TextInfo = { direction?: string };
export function directionOf(locale?: string | null): string {
  try {
    const l = new Intl.Locale(locale as string) as Intl.Locale & { getTextInfo?: () => TextInfo; textInfo?: TextInfo };
    const ti = l.getTextInfo ? l.getTextInfo() : l.textInfo;
    if (ti && ti.direction) return ti.direction;
  } catch (e) {}
  return RTL.test(locale || '') ? 'rtl' : 'ltr';
}
/** latn · native · or an explicit Unicode numbering system (arab, deva, beng…). */
export function numberingFor(locale: string, digits?: string | null): string {
  if (!digits || digits === 'latn') return 'latn';
  if (digits === 'native') return NATIVE[String(locale).split('-')[0].toLowerCase()] || 'latn';
  return digits;
}

function fromDocument(): TenantInput {
  if (typeof document === 'undefined') return {};
  const h = document.documentElement; const d = h.dataset || {};
  return { locale: h.getAttribute('lang') || undefined, currency: d.kasturiCurrency, timeZone: d.kasturiTimeZone, digits: d.kasturiDigits, zoneLabel: d.kasturiZoneLabel, hourCycle: d.kasturiHourCycle };
}
/** Drops undefined, null and empty values so a later source never blanks an earlier one. Used by TenantProvider too. */
export const clean = (o?: object | null): Record<string, string> => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v !== undefined && v !== null && v !== ''));
/** One source of tenant fields, cleaned. A time zone set without its label blanks the label inherited from the source below: Dubai time is never labelled EAT. Used by TenantProvider too. */
export const layer = (o?: object | null): Record<string, string | undefined> => { const c = clean(o); return c.timeZone && !c.zoneLabel ? { ...c, zoneLabel: undefined } : c; };
// A value Intl would reject (fr_FR, Africa/Nowhere, hour cycle "12", currency "US") is replaced field by field, so no formatter throws or guesses on a bad tenant.
const checked = new Map<string, boolean>();
const accepts = (key: string, test: () => unknown): boolean => { let ok = checked.get(key); if (ok === undefined) { try { ok = !!test(); } catch (e) { ok = false; } checked.set(key, ok); } return ok; };

/** Resolve a full tenant from props and an optional context value. Always returns every field. */
export function resolveTenant(props: TenantInput = {}, ctx: TenantInput | null = null): Tenant {
  const t = { ...FALLBACK, ...layer(fromDocument()), ...layer(ctx), ...layer({ locale: props.locale, currency: props.currency, timeZone: props.timeZone, digits: props.digits, zoneLabel: props.zoneLabel, hourCycle: props.hourCycle }) } as Tenant;
  t.locale = String(t.locale).replace(/_/g, '-');
  if (!accepts('l' + t.locale, () => Intl.NumberFormat.supportedLocalesOf(t.locale).length)) t.locale = FALLBACK.locale;
  // An unreadable currency prints as ¤ (XXX, ISO 4217's "no currency"), never as dollars.
  if (!accepts('c' + t.currency, () => new Intl.NumberFormat('en', { style: 'currency', currency: t.currency }))) t.currency = 'XXX';
  if (!accepts('z' + t.timeZone, () => new Intl.DateTimeFormat('en', { timeZone: t.timeZone }))) { t.timeZone = FALLBACK.timeZone; t.zoneLabel = undefined; }
  if (!/^h(11|12|23|24)$/.test(t.hourCycle)) t.hourCycle = FALLBACK.hourCycle;
  t.dir = (props.dir || (ctx && ctx.dir)) || directionOf(t.locale);
  t.numberingSystem = numberingFor(t.locale, t.digits);
  if (!accepts('n' + t.numberingSystem, () => new Intl.NumberFormat('en', { numberingSystem: t.numberingSystem }))) t.numberingSystem = 'latn';
  return t;
}

/** Page-level setter for hosts without React context (a plain page, the Mifos X shell): writes <html> attributes. */
export const KasturiTenant = {
  apply(cfg: TenantInput = {}): void {
    if (typeof document === 'undefined') return;
    const h = document.documentElement;
    if (cfg.locale) { h.setAttribute('lang', cfg.locale); h.setAttribute('dir', cfg.dir || directionOf(cfg.locale)); }
    const map = { currency: 'kasturiCurrency', timeZone: 'kasturiTimeZone', digits: 'kasturiDigits', zoneLabel: 'kasturiZoneLabel', hourCycle: 'kasturiHourCycle' } as const;
    for (const k of Object.keys(map) as (keyof typeof map)[]) if (k in cfg) { const v = cfg[k]; if (v == null) delete h.dataset[map[k]]; else h.dataset[map[k]] = v; }
    if (cfg.timeZone && !cfg.zoneLabel) delete h.dataset.kasturiZoneLabel;
  },
  current(): Tenant { return resolveTenant(); },
};

/* ───────────────────────── Component words ─────────────────────────
 * The few words components print themselves. Product copy is the host's job (Mifos X ships its own catalogues);
 * these are the fallbacks so a figure never reads half-English in an Arabic screen. Tenants may extend via KasturiWords.register(). */
const en = { dr: 'Dr', cr: 'Cr', na: 'Not available', asOf: 'as of', businessDate: 'Business date', computed: 'computed', stale: 'Stale', refreshing: 'Refreshing', refresh: 'Refresh', current: 'Current', dpd: 'days past due', total: 'Total', readsAs: 'Reads as', minus: 'minus', other: 'Other', noData: 'Nothing in this period', share: 'Share', soFar: 'so far', principal: 'Principal', interest: 'Interest', fees: 'Fees', instalmentOf: 'Instalment {n} of {m}', dueOn: 'Due {d}', statePaid: 'Paid on time', statePaidLate: 'Paid late', stateOverdue: 'Overdue', stateNext: 'Next due', stateLater: 'Due later', stateWrittenOff: 'Written off', stateRescheduled: 'Rescheduled', paidOnTime: 'Paid {d}, on time', paidLateBy: 'Paid {d}, {n} days late', overdueBy: '{a} paid · {n} days overdue', notPaid: 'Not paid yet', ofPaid: '{a} of {b} paid', nLate: '{n} late', nOverdue: '{n} overdue', eachSquare: 'Each square', eachColumn: 'Each column', filledShare: 'Filled part: share paid', paleUnpaid: 'Pale: not paid yet', paid: 'Paid', paidOf: '{a} paid of {b}', instalments: 'instalments' };
export type Words = typeof en;
const WORDS: Record<string, Partial<Words>> = {
  en,
  fr: { dr: 'D', cr: 'C', na: 'Non disponible', asOf: 'au', businessDate: 'Date comptable', computed: 'calculé le', stale: 'Périmé', refreshing: 'Actualisation', refresh: 'Actualiser', current: 'À jour', dpd: 'j de retard', total: 'Total', readsAs: 'Se lit', minus: 'moins' , other: 'Autres', noData: 'Rien sur cette période', share: 'Part', soFar: 'à ce jour', principal: 'Capital', interest: 'Intérêts', fees: 'Frais', instalmentOf: 'Échéance {n} sur {m}', dueOn: 'Échéance le {d}', statePaid: 'Payée à temps', statePaidLate: 'Payée en retard', stateOverdue: 'Impayée', stateNext: 'Prochaine échéance', stateLater: 'À venir', stateWrittenOff: 'Passée en perte', stateRescheduled: 'Rééchelonnée', paidOnTime: 'Payée le {d}, à temps', paidLateBy: 'Payée le {d}, {n} j de retard', overdueBy: '{a} payé · {n} j de retard', notPaid: 'Pas encore payée', ofPaid: '{a} sur {b} payées', nLate: '{n} payées en retard', nOverdue: '{n} impayées', eachSquare: 'Chaque carré', eachColumn: 'Chaque colonne', filledShare: 'Partie pleine : part payée', paleUnpaid: 'Pâle : pas encore payé', paid: 'Payé', paidOf: '{a} payés sur {b}', instalments: 'échéances' },
  es: { dr: 'D', cr: 'H', na: 'No disponible', asOf: 'al', businessDate: 'Fecha contable', computed: 'calculado', stale: 'Desactualizado', refreshing: 'Actualizando', refresh: 'Actualizar', current: 'Al día', dpd: 'días de atraso', total: 'Total', readsAs: 'Se lee', minus: 'menos' , other: 'Otros', noData: 'Nada en este período', share: 'Proporción', soFar: 'hasta ahora', principal: 'Capital', interest: 'Intereses', fees: 'Comisiones', instalmentOf: 'Cuota {n} de {m}', dueOn: 'Vence el {d}', statePaid: 'Pagada a tiempo', statePaidLate: 'Pagada con atraso', stateOverdue: 'Vencida', stateNext: 'Próxima a vencer', stateLater: 'Por vencer', stateWrittenOff: 'Castigada', stateRescheduled: 'Reprogramada', paidOnTime: 'Pagada el {d}, a tiempo', paidLateBy: 'Pagada el {d}, {n} días de atraso', overdueBy: '{a} pagado · {n} días de atraso', notPaid: 'Aún sin pagar', ofPaid: '{a} de {b} pagadas', nLate: '{n} pagadas con atraso', nOverdue: '{n} vencidas', eachSquare: 'Cada cuadro', eachColumn: 'Cada columna', filledShare: 'Parte llena: lo pagado', paleUnpaid: 'Claro: aún sin pagar', paid: 'Pagado', paidOf: '{a} pagado de {b}', instalments: 'cuotas' },
  pt: { dr: 'D', cr: 'C', na: 'Indisponível', asOf: 'em', businessDate: 'Data contábil', computed: 'calculado', stale: 'Desatualizado', refreshing: 'Atualizando', refresh: 'Atualizar', current: 'Em dia', dpd: 'dias em atraso', total: 'Total', readsAs: 'Lê-se', minus: 'menos' , other: 'Outros', noData: 'Nada neste período', share: 'Participação', soFar: 'até agora', principal: 'Principal', interest: 'Juros', fees: 'Tarifas', instalmentOf: 'Parcela {n} de {m}', dueOn: 'Vence em {d}', statePaid: 'Paga em dia', statePaidLate: 'Paga com atraso', stateOverdue: 'Em atraso', stateNext: 'Próxima a vencer', stateLater: 'A vencer', stateWrittenOff: 'Baixada como perda', stateRescheduled: 'Reprogramada', paidOnTime: 'Paga em {d}, em dia', paidLateBy: 'Paga em {d}, {n} dias de atraso', overdueBy: '{a} pago · {n} dias de atraso', notPaid: 'Ainda não paga', ofPaid: '{a} de {b} pagas', nLate: '{n} pagas com atraso', nOverdue: '{n} em atraso', eachSquare: 'Cada quadrado', eachColumn: 'Cada coluna', filledShare: 'Parte cheia: parte paga', paleUnpaid: 'Claro: ainda não pago', paid: 'Pago', paidOf: '{a} pago de {b}', instalments: 'parcelas' },
  ar: { dr: 'مدين', cr: 'دائن', na: 'غير متاح', asOf: 'في', businessDate: 'تاريخ العمل', computed: 'احتُسب', stale: 'قديم', refreshing: 'جارٍ التحديث', refresh: 'تحديث', current: 'منتظم', dpd: 'يوم تأخير', total: 'الإجمالي', readsAs: 'تُقرأ', minus: 'ناقص' , other: 'أخرى', noData: 'لا شيء في هذه الفترة', share: 'الحصة', soFar: 'حتى الآن', principal: 'أصل المبلغ', interest: 'الفائدة', fees: 'الرسوم', instalmentOf: 'القسط {n} من {m}', dueOn: 'مستحق في {d}', statePaid: 'مدفوع في موعده', statePaidLate: 'مدفوع متأخرًا', stateOverdue: 'متأخر السداد', stateNext: 'القسط التالي', stateLater: 'مستحق لاحقًا', stateWrittenOff: 'مشطوب', stateRescheduled: 'أعيدت جدولته', paidOnTime: 'دُفع في {d}، في موعده', paidLateBy: 'دُفع في {d}، متأخرًا {n} يوم', overdueBy: 'مدفوع {a} · متأخر {n} يوم', notPaid: 'لم يُدفع بعد', ofPaid: '{a} من {b} مدفوعة', nLate: '{n} مدفوعة متأخرًا', nOverdue: '{n} متأخرة السداد', eachSquare: 'كل مربع', eachColumn: 'كل عمود', filledShare: 'الجزء الممتلئ: المدفوع', paleUnpaid: 'الفاتح: لم يُدفع بعد', paid: 'مدفوع', paidOf: 'مدفوع {a} من {b}', instalments: 'أقساط' },
  sw: { dr: 'Dr', cr: 'Cr', na: 'Haipatikani', asOf: 'hadi', businessDate: 'Tarehe ya biashara', computed: 'imekokotolewa', stale: 'Imepitwa', refreshing: 'Inasasisha', refresh: 'Sasisha', current: 'Hai', dpd: 'siku za kuchelewa', total: 'Jumla', readsAs: 'Inasomeka', minus: 'hasi' , other: 'Nyingine', noData: 'Hakuna katika kipindi hiki', share: 'Sehemu', soFar: 'hadi sasa', principal: 'Mtaji', interest: 'Riba', fees: 'Ada', instalmentOf: 'Awamu {n} kati ya {m}', dueOn: 'Inadaiwa {d}', statePaid: 'Imelipwa kwa wakati', statePaidLate: 'Imelipwa kwa kuchelewa', stateOverdue: 'Imechelewa', stateNext: 'Inayofuata', stateLater: 'Inadaiwa baadaye', stateWrittenOff: 'Imefutwa', stateRescheduled: 'Imepangwa upya', paidOnTime: 'Imelipwa {d}, kwa wakati', paidLateBy: 'Imelipwa {d}, siku {n} za kuchelewa', overdueBy: '{a} imelipwa · siku {n} za kuchelewa', notPaid: 'Bado haijalipwa', ofPaid: '{a} kati ya {b} zimelipwa', nLate: '{n} zililipwa kwa kuchelewa', nOverdue: '{n} zimechelewa', eachSquare: 'Kila mraba', eachColumn: 'Kila safu wima', filledShare: 'Sehemu iliyojaa: kilicholipwa', paleUnpaid: 'Hafifu: bado haijalipwa', paid: 'Imelipwa', paidOf: '{a} imelipwa kati ya {b}', instalments: 'awamu' },
  id: { dr: 'D', cr: 'K', na: 'Tidak tersedia', asOf: 'per', businessDate: 'Tanggal pembukuan', computed: 'dihitung', stale: 'Kedaluwarsa', refreshing: 'Memperbarui', refresh: 'Perbarui', current: 'Lancar', dpd: 'hari tunggakan', total: 'Total', readsAs: 'Dibaca', minus: 'minus' , other: 'Lainnya', noData: 'Tidak ada pada periode ini', share: 'Porsi', soFar: 'sejauh ini', principal: 'Pokok', interest: 'Bunga', fees: 'Biaya', instalmentOf: 'Angsuran {n} dari {m}', dueOn: 'Jatuh tempo {d}', statePaid: 'Dibayar tepat waktu', statePaidLate: 'Dibayar terlambat', stateOverdue: 'Menunggak', stateNext: 'Jatuh tempo berikutnya', stateLater: 'Jatuh tempo nanti', stateWrittenOff: 'Dihapusbukukan', stateRescheduled: 'Dijadwal ulang', paidOnTime: 'Dibayar {d}, tepat waktu', paidLateBy: 'Dibayar {d}, terlambat {n} hari', overdueBy: '{a} dibayar · menunggak {n} hari', notPaid: 'Belum dibayar', ofPaid: '{a} dari {b} dibayar', nLate: '{n} dibayar terlambat', nOverdue: '{n} menunggak', eachSquare: 'Setiap kotak', eachColumn: 'Setiap kolom', filledShare: 'Bagian terisi: porsi dibayar', paleUnpaid: 'Pucat: belum dibayar', paid: 'Dibayar', paidOf: '{a} dibayar dari {b}', instalments: 'angsuran' },
};
export const KasturiWords = {
  register(lang: string, words: Partial<Words>): void { const l = lang.toLowerCase(); WORDS[l] = { ...(WORDS[l] || {}), ...words }; },
  lookup(locale?: string | null): Words { const l = String(locale || 'en').toLowerCase(); return { ...en, ...WORDS.en, ...(WORDS[l.split('-')[0]] || {}), ...(WORDS[l] || {}) }; },
};
