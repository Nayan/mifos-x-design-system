/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/**
 * Kasturi: an Astryx theme plus a financial layer.
 *
 * Build after every edit:  npm run build   (astryx theme build src/theme.ts -o dist/theme.css)
 *
 * Rule of inheritance: if Astryx already has it, Kasturi uses it. Only the values Kasturi
 * decides are written here. Everything else (spacing, sizes, radius scale, categorical hues,
 * chart colours, focus ring, the newer status and motion tokens) comes from Astryx and moves
 * with each Astryx release. Kasturi's own tokens are prefixed --kasturi- and live in localTokens.
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {kasturiIcons} from './icons';

const SCRIPTS = 'var(--kasturi-font-scripts)';

export const kasturiTheme = defineTheme({
  name: 'kasturi',

  // Lucide, the set Astryx's own themes register. Only the icons; not the neutral theme's styling.
  icons: kasturiIcons,

  // Base 14 x 1.2. Body text is never under 12px. Plex Sans digits are tabular by construction.
  typography: {
    scale: {base: 14, ratio: 1.2},
    body: {
      family: 'IBM Plex Sans',
      fallbacks: `${SCRIPTS}, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`,
    },
    heading: {weight: 'semibold'},
    code: {
      family: 'IBM Plex Mono',
      fallbacks: `${SCRIPTS}, "SF Mono", Monaco, Consolas, "Liberation Mono", monospace`,
    },
  },

  // Sharpness is one dial, never a per-element override.
  radius: {base: 4, multiplier: 1},

  // No bounce. Transform and opacity only. A money value never animates.
  motion: {fast: 125, medium: 300, slow: 700, ratio: 0.75},

  tokens: {
    // Accent. One seed per tenant; nothing else moves for a white-label.
    '--color-accent': ['#2D3A8C', '#8F9BEA'],
    '--color-accent-muted': ['#2D3A8C1F', '#8F9BEA2E'],
    '--color-on-accent': ['#FCFCFE', '#0B0E17'],

    // Surfaces. Body sits under surface by at least 1.15:1, so layers read without shadows.
    '--color-neutral': ['#0F14241A', '#E8EAF224'],
    '--color-background-body': ['#E7EAF2', '#0B0E17'],
    '--color-background-surface': ['#FCFCFE', '#1A1F2E'],
    '--color-background-card': ['#FCFCFE', '#1A1F2E'],
    '--color-background-popover': ['#FCFCFE', '#232A3C'],
    '--color-background-muted': ['#F1F2F7', '#141826'],
    '--color-background-inverted': ['#0F1424', '#E8EAF2'],
    '--color-background-error-inverted': ['#9E1F18', '#E5675D'],
    '--color-overlay': ['#0F142480', '#05070CCC'],
    '--color-overlay-hover': ['#0F14240D', '#E8EAF212'],
    '--color-overlay-pressed': ['#0F14241A', '#E8EAF221'],

    // Text and icons.
    '--color-text-primary': ['#0F1424', '#E8EAF2'],
    '--color-text-secondary': ['#475069', '#A9B0C4'],
    '--color-text-disabled': ['#8A91A6', '#646B82'],
    '--color-text-accent': ['#2D3A8C', '#A3ADF0'],
    '--color-on-dark': '#FCFCFE',
    '--color-on-light': '#0F1424',
    '--color-icon-accent': ['#2D3A8C', '#8F9BEA'],
    '--color-icon-primary': ['#0F1424', '#E8EAF2'],
    '--color-icon-secondary': ['#566079', '#A9B0C4'],
    '--color-icon-disabled': ['#8A91A6', '#646B82'],

    // Status: the outcome of a process. Kept apart from money direction and ageing.
    '--color-success': ['#1A6E3A', '#5CC48A'],
    '--color-success-muted': ['#DCEEE2', '#5CC48A29'],
    '--color-on-success': ['#FCFCFE', '#0B0E17'],
    '--color-warning': ['#A87400', '#E8B84A'],
    '--color-warning-muted': ['#F8EDD2', '#E8B84A29'],
    '--color-on-warning': '#0F1424',
    '--color-error': ['#B3261E', '#FF8A80'],
    '--color-error-muted': ['#F7E0DE', '#FF8A8029'],
    '--color-on-error': ['#FCFCFE', '#0B0E17'],
    // Status text. Astryx derives these from the status colours above. Three land just under 4.5:1 on
    // Kasturi's body or popover, so they are moved along the same hue until they hold it on every surface.
    '--color-text-warning': ['#8B610F', '#E8B84A'],
    '--color-text-info': ['#0063DE', '#4D90F7'],
    '--color-on-info-muted': ['#0D56BB', '#76ABFD'],

    // Borders and quiet fills.
    '--color-border': ['#CDD2DF', '#363D54'],
    '--color-border-emphasized': ['#7C849B', '#737B95'],
    // Astryx's default edge for fields and checkboxes drops under 3:1 on Kasturi's body and dark popover.
    '--color-border-control': 'var(--color-border-emphasized)',
    '--color-skeleton': ['#DDE1EB', '#2C3346'],
    '--color-track': ['#CDD2DF', '#363D54'],
    '--color-shadow': ['#0F14241A', '#00000066'],

    // Elevation. Astryx's structure; the rings are tinted with the accent and the status hues.
    '--shadow-low': '0px 1px 1px light-dark(rgba(15, 20, 36, .10), rgba(0, 0, 0, .30)), 0px 2px 8px light-dark(rgba(15, 20, 36, .08), rgba(0, 0, 0, .30))',
    '--shadow-med': '0px 1px 2px light-dark(rgba(15, 20, 36, .10), rgba(0, 0, 0, .35)), 0px 2px 12px light-dark(rgba(15, 20, 36, .10), rgba(0, 0, 0, .40))',
    '--shadow-high': '0px 2px 2px light-dark(rgba(15, 20, 36, .10), rgba(0, 0, 0, .40)), 0px 8px 24px light-dark(rgba(15, 20, 36, .12), rgba(0, 0, 0, .50))',
    '--shadow-inset-hover': 'inset 0px 0px 0px 2px light-dark(rgba(15, 20, 36, .15), rgba(232, 234, 242, .20))',
    '--shadow-inset-selected': 'inset 0px 0px 0px 2px light-dark(rgba(45, 58, 140, .5), rgba(143, 155, 234, .55))',
    '--shadow-inset-success': 'inset 0px 0px 0px 2px light-dark(rgba(26, 110, 58, .3), rgba(92, 196, 138, .35))',
    '--shadow-inset-warning': 'inset 0px 0px 0px 2px light-dark(rgba(168, 116, 0, .3), rgba(232, 184, 74, .35))',
    '--shadow-inset-error': 'inset 0px 0px 0px 2px light-dark(rgba(179, 38, 30, .3), rgba(255, 138, 128, .35))',

    // Heading 6 would be 10px; body text is floored at 12px. Display roles are never light.
    '--text-heading-6-size': 'var(--font-size-sm)',
    '--text-heading-6-leading': '1.6667',
    '--text-display-1-weight': 'var(--font-weight-medium)',
    '--text-display-2-weight': 'var(--font-weight-medium)',
    '--text-display-3-weight': 'var(--font-weight-medium)',
  },

  localTokens: {
    // Script stack: Plex script siblings, then the platform CJK face.
    '--kasturi-font-scripts': '"IBM Plex Sans Arabic", "IBM Plex Sans Hebrew", "IBM Plex Sans Devanagari", "IBM Plex Sans Thai", "PingFang SC", "Hiragino Sans", "Noto Sans CJK SC", "Noto Sans CJK JP", "Microsoft YaHei", "Yu Gothic UI", "Malgun Gothic", "Noto Sans"',

    // Money direction: inflow and outflow. Never red and green; a debit is not an error.
    '--kasturi-color-credit': ['#0E6B66', '#4FC2B8'],
    '--kasturi-color-credit-muted': ['#DAEEEC', '#4FC2B829'],
    '--kasturi-color-on-credit': ['#FCFCFE', '#0B0E17'],
    '--kasturi-color-debit': ['#974318', '#E8935E'],
    '--kasturi-color-debit-muted': ['#F5E3D8', '#E8935E29'],
    '--kasturi-color-on-debit': ['#FCFCFE', '#0B0E17'],

    // Ageing ramp: current, 1-30, 31-60, 61-90, 91+ days. Shape carries the grayscale channel.
    '--kasturi-color-age-1': ['#56627C', '#9AA5BE'],
    '--kasturi-color-age-1-muted': ['#E6E9F0', '#9AA5BE24'],
    '--kasturi-color-age-2': ['#8A6D00', '#D6B640'],
    '--kasturi-color-age-2-muted': ['#F5EFD6', '#D6B64029'],
    '--kasturi-color-age-3': ['#B05A0C', '#F09A4C'],
    '--kasturi-color-age-3-muted': ['#F8E6D4', '#F09A4C29'],
    '--kasturi-color-age-4': ['#A8361A', '#F27C5E'],
    '--kasturi-color-age-4-muted': ['#F6DFD8', '#F27C5E29'],
    '--kasturi-color-age-5': ['#86182A', '#F2697C'],
    '--kasturi-color-age-5-muted': ['#F2DADE', '#F2697C29'],

    // Chart series: a chart's categories, in this order. Distinct under the common colour-vision deficiencies on both
    // surfaces; a chart still names every mark, so colour is never alone. Series 5 is neutral: it is the "Other" slice.
    '--kasturi-color-series-1': ['#0064E0', '#2694FE'],
    '--kasturi-color-series-2': ['#E9690B', '#E67E10'],
    '--kasturi-color-series-3': ['#009688', '#26A69A'],
    '--kasturi-color-series-4': ['#5B08D8', '#7952FF'],
    '--kasturi-color-series-5': ['#7C849B', '#8C939B'],

    // Agent surface and provenance underline.
    '--kasturi-color-agent-muted': ['#ECEEF6', '#20253A'],
    '--kasturi-color-cite-underline': ['#7C849B', '#737B95'],

    // Figure type roles.
    '--kasturi-text-figure-size': '0.8125rem',
    '--kasturi-text-figure-weight': 'var(--font-weight-medium)',
    '--kasturi-text-figure-leading': '1.5385',
    '--kasturi-text-kpi-size': '1.75rem',
    '--kasturi-text-kpi-weight': 'var(--font-weight-medium)',
    '--kasturi-text-kpi-leading': '1.1429',
    '--kasturi-text-id-family': 'var(--font-family-code)',
    '--kasturi-text-id-size': '0.8125rem',
    '--kasturi-text-id-weight': 'var(--font-weight-normal)',
    '--kasturi-text-id-leading': '1.5385',
    '--kasturi-text-overline-size': '0.6875rem',
    '--kasturi-text-overline-weight': 'var(--font-weight-semibold)',
    '--kasturi-text-overline-leading': '1.4545',
    '--kasturi-text-overline-tracking': '0.06em',

    // Density, Comfortable (default). The Dense set is in kasturi.css.
    '--kasturi-row-height': '44px',
    '--kasturi-control-size': 'var(--size-element-md)',
    '--kasturi-cell-padding-inline': 'var(--spacing-3)',
    '--kasturi-cell-padding-block': 'var(--spacing-3)',
    '--kasturi-chip-height': 'calc(var(--size-element-md) - 8px)',
    '--kasturi-band-padding': 'var(--spacing-4)',

    // Elevation order.
    '--kasturi-z-base': '0',
    '--kasturi-z-dropdown': '100',
    '--kasturi-z-sticky': '200',
    '--kasturi-z-overlay': '300',
    '--kasturi-z-toast': '400',
    '--kasturi-z-tooltip': '500',
  },

  components: {
    // Kasturi's critical action is outlined, so the one primary button stays the only solid one in a view.
    // Astryx's destructive variant is a solid red fill.
    button: {
      'variant:destructive': {
        backgroundColor: 'var(--color-background-surface)',
        color: 'var(--color-text-error)',
        border: '1px solid var(--color-error)',
      },
    },
  },
  // Reduced motion collapses every duration to zero.
  adaptations: {
    rules: [
      {
        when: {motion: 'reduce'},
        value: {
          tokens: {
            '--duration-fast-min': '0ms',
            '--duration-fast': '0ms',
            '--duration-fast-max': '0ms',
            '--duration-medium-min': '0ms',
            '--duration-medium': '0ms',
            '--duration-medium-max': '0ms',
            '--duration-slow-min': '0ms',
            '--duration-slow': '0ms',
            '--duration-slow-max': '0ms',
          },
        },
      },
    ],
  },
});
