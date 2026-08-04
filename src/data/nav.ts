/**
 * Top navigation.
 *
 * Single source of truth for the header, mobile drawer and mega-menu. The live
 * zesttee.com menu could not be read from the build environment, so these labels
 * are inferred from the brand catalogue. To match the real site, edit this file
 * only — nothing else needs to change.
 */

export type NavLink = {
  label: string
  to: string
  /** Opens the category mega-menu on hover (desktop). */
  mega?: boolean
}

export const primaryLinks: NavLink[] = [
  { label: 'Sexual Health', to: '/sg/sexual-health', mega: true },
  { label: 'How It Works', to: '/sg/sexual-health#how-it-works' },
  { label: 'The Science', to: '/sg/sexual-health#science' },
  { label: 'Reviews', to: '/sg/sexual-health#reviews' },
]

/** Right-hand call to action in the header. */
export const navCta = {
  label: 'Free assessment',
  to: '/sg/sexual-health#assessment',
}

export const contact = {
  whatsappNumber: '8889-ZEST (9378)',
  whatsappHref: 'https://wa.me/6588899378',
  email: 'info@zesttee.com',
}
