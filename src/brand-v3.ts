import type { Brand } from './brand';

/** Map the Rebellious Aging design system to the Massic Sections CSS tokens. */
export function massicBrandVariables({ colors, fonts, radius, type }: Brand) {
  return {
    '--ms-surface': colors.page,
    '--ms-subtle': colors.sectionGrey,
    '--ms-dark': colors.sectionDark,
    '--ms-card': colors.card,
    '--ms-heading': colors.heading,
    '--ms-text': colors.muted,
    '--ms-text-muted': colors.muted,
    '--ms-action': colors.primary,
    '--ms-action-text': colors.white,
    '--ms-action-hover': colors.navy,
    '--ms-focus': colors.accent,
    '--ms-link': colors.primary,
    '--ms-link-hover': colors.accent,
    '--ms-cta-surface': colors.ctaBg,
    '--ms-heading-font': `var(${fonts.heading.cssVariable})`,
    '--ms-body-font': `var(${fonts.body.cssVariable})`,
    '--ms-cta-font': `var(${fonts.body.cssVariable})`,
    '--ms-heading-weight': fonts.heading.weights[0],
    '--ms-heading-leading': type.h2.lineHeight,
    '--ms-heading-tracking': type.h2.tracking,
    '--ms-h1': `clamp(${type.h1.mobile}, 5vw, ${type.h1.size})`,
    '--ms-h2': `clamp(${type.h2.mobile}, 4vw, ${type.h2.size})`,
    '--ms-h3': `clamp(${type.h3.mobile}, 3vw, ${type.h3.size})`,
    '--ms-h4': `clamp(${type.h4.mobile}, 2.5vw, ${type.h4.size})`,
    '--ms-body-size': type.body.size,
    '--ms-small-size': type.small.size,
    '--ms-radius': radius.base,
    '--ms-button-radius': radius.full,
    '--ms-shadow': 'var(--aw-shadow-card)',
  };
}
