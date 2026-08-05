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
    label: 'Medication',
    to: '/sg/sexual-health/sildenafil',
    children: [
      { label: 'Sildenafil', to: '/sg/sexual-health/sildenafil', note: 'Generic Viagra · from SGD 8.25/tablet' },
      { label: 'Cialis', to: '/sg/sexual-health/cialis', note: 'Up to 36 hours · SGD 9.60/tablet' },
      { label: 'Generic Cialis', to: '/sg/sexual-health/generic-cialis', note: 'Same molecule · SGD 5.64/tablet' },
      { label: 'Spedra', to: '/sg/sexual-health/spedra', note: 'Fastest onset · from SGD 28.50/tablet' },
      { label: 'Levitra', to: '/sg/sexual-health/levitra', note: 'Best for diabetics · from SGD 22/tablet' },
      { label: 'Priligy', to: '/sg/sexual-health/priligy', note: 'For PE · from SGD 21/tablet' },
    ],
  },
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
      { label: 'Control Pack', to: '/sg/sexual-health/zesttee-control-pack', note: 'SGD 84/mth · Calm the mind, extend the moment' },
      { label: 'Prostate Pack', to: '/sg/sexual-health/zesttee-prostate-pack', note: 'SGD 108/mth · Essential care over 40' },
      { label: 'Single blends', to: '/sg/supplements/controlx', note: 'ControlX, Super Charge, Testosterone and more' },
    ],
  },
  {
    label: 'Men’s Hair Loss',
    to: '/sg/hair-loss',
    children: [
      { label: 'Hair loss overview', to: '/sg/hair-loss', note: 'What is actually happening up there' },
      { label: 'Finasteride 1mg', to: '/sg/hair-loss/finasteride', note: 'Stops hair loss in 83% of men' },
      { label: 'Minoxidil 5% spray', to: '/sg/hair-loss/minoxidil', note: 'SGD 75 · no prescription needed' },
      { label: 'Hair Growth Pack', to: '/sg/hair-loss/zesttee-hair-pack', note: 'SGD 98/mth · daily follicle support' },
    ],
  },
  { label: 'Build Your Own Pack', to: '/sg/build-your-own-pack' },
]

/** Black utility bar above the main nav. */
export const utilityLinks: NavChild[] = [
  { label: 'Get Started', to: '/sg/assessment' },
  { label: 'Our Community', to: '/sg/community' },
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

/**
 * The footer link architecture, mirroring the live site's columns. Every entry
 * resolves to a real route, so the footer and the sitemap never drift apart.
 */
export const footerColumns: { title: string; links: NavChild[] }[] = [
  {
    title: 'Get Started',
    links: [
      { label: 'Free assessment', to: '/sg/assessment' },
      { label: 'Men’s Sexual Health', to: '/sg/sexual-health' },
      { label: 'Men’s Hair Loss', to: '/sg/hair-loss' },
      { label: 'Build Your Own Pack', to: '/sg/build-your-own-pack' },
    ],
  },
  {
    title: 'What We Treat',
    links: [
      { label: 'Erectile Dysfunction', to: '/sg/sexual-health/ed' },
      { label: 'Premature Ejaculation', to: '/sg/sexual-health/pe' },
      { label: 'Men’s Hair Loss', to: '/sg/hair-loss' },
      { label: 'Testosterone', to: '/sg/sexual-health/testosterone' },
      { label: 'Prostate', to: '/sg/sexual-health/prostate' },
      { label: 'Size & Enlargement', to: '/sg/sexual-health/size' },
    ],
  },
  {
    title: 'Medication',
    links: [
      { label: 'Sildenafil', to: '/sg/sexual-health/sildenafil' },
      { label: 'Cialis', to: '/sg/sexual-health/cialis' },
      { label: 'Generic Cialis', to: '/sg/sexual-health/generic-cialis' },
      { label: 'Spedra', to: '/sg/sexual-health/spedra' },
      { label: 'Levitra', to: '/sg/sexual-health/levitra' },
      { label: 'Priligy', to: '/sg/sexual-health/priligy' },
      { label: 'Finasteride', to: '/sg/hair-loss/finasteride' },
      { label: 'Minoxidil', to: '/sg/hair-loss/minoxidil' },
    ],
  },
  {
    title: 'Learn More',
    links: [
      { label: 'Our Community', to: '/sg/community' },
      { label: 'Our Approach', to: '/sg/sexual-health#how-it-works' },
      { label: 'Our Science', to: '/sg/supplements/controlx' },
      { label: 'Sitemap', to: '/sg/sitemap' },
    ],
  },
]
