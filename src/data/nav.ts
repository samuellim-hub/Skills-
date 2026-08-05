/**
 * Top navigation — mirrors the live zesttee.com menu bar.
 *
 * Structure: a black announcement bar, a black utility bar, the white main nav,
 * then a yellow promo bar. Edit here and every surface follows.
 */

export type NavChild = {
  label: string
  to: string
  note?: string
}

export type NavLink = {
  label: string
  to: string
  /** Renders the wide category mega-menu with imagery instead of a list panel. */
  mega?: boolean
  children?: NavChild[]
}

export const primaryLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  {
    label: 'Get Started',
    to: '/sg/assessment',
    children: [
      { label: 'Free assessment', to: '/sg/assessment', note: 'Five minutes, fully online' },
      { label: 'How it works', to: '/sg/sexual-health#how-it-works', note: 'Assess, consult, receive' },
      { label: 'Talk to a doctor', to: '/sg/sexual-health#how-it-works', note: 'Licensed Singapore telehealth' },
      { label: 'First-time offer', to: '/sg/assessment', note: '$8 coupon, no minimum spend' },
    ],
  },
  { label: 'What We Treat', to: '/sg/sexual-health/ed', mega: true },
  {
    label: 'Our Programs',
    to: '/sg/sexual-health/ultra-erect-pack-i',
    children: [
      { label: 'Ultra Erect Pack I', to: '/sg/sexual-health/ultra-erect-pack-i', note: 'Rapid onset, double dose' },
      { label: 'Ultra Erect Pack II', to: '/sg/sexual-health/ultra-erect-pack-ii', note: 'Enhanced blood flow' },
      { label: '60-day size programme', to: '/sg/sexual-health/size', note: 'AM and PM, 11 capsules daily' },
      { label: 'Subscribe & save', to: '/sg/sexual-health/zesttee-ultra-performance-pack', note: '15% off every month' },
    ],
  },
  {
    label: 'Supplements',
    to: '/sg/sexual-health/zesttee-ultra-performance-pack',
    children: [
      { label: 'Ultra Performance Pack', to: '/sg/sexual-health/zesttee-ultra-performance-pack', note: 'SGD 188/mth · 32 proven ingredients' },
      { label: 'Performance Pack', to: '/sg/sexual-health/zesttee-performance-pack', note: 'SGD 90/mth · Erection and stamina' },
      { label: 'Testosterone Pack', to: '/sg/sexual-health/zesttee-testosterone-pack', note: 'SGD 139/mth · Energy, drive and mood' },
      { label: 'Control Pack', to: '/sg/sexual-health/zesttee-control-pack', note: 'Calm the mind, extend the moment' },
      { label: 'Prostate Pack', to: '/sg/sexual-health/zesttee-prostate-pack', note: 'SGD 108/mth · Essential care over 40' },
      { label: 'Single blends', to: '/sg/supplements/controlx', note: 'ControlX, Super Charge, Testosterone and more' },
    ],
  },
  { label: 'Build Your Own Pack', to: '/sg/build-your-own-pack' },
]

/** Black utility bar above the main nav. */
export const utilityLinks: NavChild[] = [
  { label: 'Get Started', to: '/sg/assessment' },
  { label: 'Our Community', to: '/sg/sexual-health#reviews' },
]

export const announcement = {
  text: 'Get free energy packs & newsletter — sign up now',
  to: '/sg/assessment',
}

export const promo = {
  text: 'First-time customers: WhatsApp 8889-9378 with “ZESTTEE” for a $8 coupon — no minimum spend',
  to: 'https://wa.me/6588899378',
}

export const navCta = {
  label: 'Free assessment',
  to: '/sg/assessment',
}

export const contact = {
  whatsappNumber: '8889-ZEST (9378)',
  whatsappHref: 'https://wa.me/6588899378',
  email: 'info@zesttee.com',
}

/** Social proof used in the hero and framed imagery. */
export const socialProof = {
  customers: '10,000+',
  customersLabel: 'customers served',
  trustLine: 'Trusted by 10,000+ customers over 22 years',
}
