/**
 * Product catalogue.
 *
 * Every product name, image and price below is taken verbatim from the Zesttee
 * Men's Sexual Health Catalog (PDF + branded deck). Where the catalogue lists no
 * price for a prescription item, we say so rather than inventing one — pricing is
 * confirmed at the doctor consult, which matches how the service actually works.
 */

export type Price =
  | { kind: 'per-tablet'; amount: number }
  | { kind: 'per-month'; amount: number }
  | { kind: 'one-time'; amount: number; was?: number }
  | { kind: 'at-consult' }

export type Product = {
  slug: string
  name: string
  generic?: string
  tagline: string
  category: CategoryId
  price: Price
  image: string
  badge?: string
  bullets: string[]
}

export type CategoryId = 'ed' | 'pe' | 'testosterone' | 'prostate' | 'size' | 'hair'

export type Category = {
  id: CategoryId
  name: string
  short: string
  blurb: string
  headline: string
  sub: string
  stat?: { value: string; label: string }
  image: string
  /** Original photography on the brand CDN. Used first, with `image` as fallback. */
  remoteImage?: string
  /** Hair loss lives at its own top-level path rather than under sexual health. */
  path?: string
}

/** Where a category's landing page lives. */
export const categoryPath = (c: Pick<Category, 'id' | 'path'>) =>
  c.path ?? `/sg/sexual-health/${c.id}`

/** Where a product's detail page lives — hair products sit under /sg/hair-loss. */
export const productPath = (p: Pick<Product, 'slug' | 'category'>) =>
  p.category === 'hair' ? `/sg/hair-loss/${p.slug}` : `/sg/sexual-health/${p.slug}`

export const formatPrice = (p: Price): string => {
  switch (p.kind) {
    case 'per-tablet':
      return `From SGD ${p.amount.toFixed(2)}`
    case 'per-month':
      return `From SGD ${p.amount}`
    case 'one-time':
      return `SGD ${p.amount}`
    case 'at-consult':
      return 'Price at consult'
  }
}

export const priceUnit = (p: Price): string => {
  switch (p.kind) {
    case 'per-tablet':
      return 'per tablet'
    case 'per-month':
      return 'per month'
    case 'one-time':
      return 'one-time'
    case 'at-consult':
      return 'after free assessment'
  }
}

export const categories: Category[] = [
  {
    id: 'ed',
    name: 'Erectile Dysfunction',
    short: 'ED',
    blurb: 'Singapore-registered tablets and double-dose packs for firm, reliable erections.',
    headline: 'Hard problem.\nSimple fix.',
    sub: 'Singapore-registered medication and double-dose performance packs, prescribed by a licensed doctor and delivered to your door in a plain box.',
    stat: { value: '40%', label: 'of men experience ED by age 40' },
    image: '/products/ed-sachets-row.jpg',
    remoteImage: 'https://media.zesttee.com/cms/ed-mainpage_6038-a.jpg',
  },
  {
    id: 'pe',
    name: 'Premature Ejaculation',
    short: 'PE',
    blurb: 'Clinically proven medication, topical control and daily calm-the-system packs.',
    headline: 'Last as long\nas you want to.',
    sub: 'The only approved medication for premature ejaculation, plus all-natural desensitisers and a daily pack that calms the stress response behind it.',
    stat: { value: '1 in 3', label: 'men experience PE' },
    image: '/products/control-pack-sachet.jpg',
    remoteImage: 'https://media.zesttee.com/cms/pe-mainpage_6039-a.jpg',
  },
  {
    id: 'testosterone',
    name: 'Testosterone',
    short: 'Testosterone',
    blurb: 'Hormonal optimisation — the core driver of energy, drive and mood.',
    headline: 'The engine\nbehind everything.',
    sub: 'Testosterone drives your energy, your drive and your mood. Support it properly with a daily pack built on Tongkat Ali, Vitamin D3 and our Max Testosterone Blend.',
    image: '/products/performance-pouch.jpg',
  },
  {
    id: 'prostate',
    name: 'Prostate',
    short: 'Prostate',
    blurb: 'Essential care for men over 40 — urination, volume and long-term health.',
    headline: 'Essential care\nfor men over 40.',
    sub: 'Supports prostate health, maintains robust urination and promotes semen volume — with Saw Palmetto, Pygeum, Lycopene and Pumpkin Seed Oil.',
    image: '/products/prostate-pouch.jpg',
  },
  {
    id: 'size',
    name: 'Size & Enlargement',
    short: 'Size',
    blurb: 'A 60-day AM/PM programme for maximum girth, length and hardness.',
    headline: 'Sixty days.\nEvery direction.',
    sub: 'A structured AM and PM programme of 11 natural capsules a day, designed to expand in all directions for maximum girth and length.',
    stat: { value: '60', label: 'day structured programme' },
    image: '/products/size-pack-am.jpg',
  },
  {
    id: 'hair',
    name: 'Men’s Hair Loss',
    short: 'Hair Loss',
    blurb: 'Finasteride, minoxidil and a daily follicle pack — the three-part plan that holds the line.',
    headline: 'Hair loss looks\ndifferent on us.',
    sub: 'Ninety-five per cent of male hair loss is androgenetic alopecia, and it does not pause while you think about it. Block the hormone, feed the follicle, and start while there is still hair to save.',
    stat: { value: '40%', label: 'of men have hair loss by age 35' },
    image: '/products/yellow-box.jpg',
    remoteImage: 'https://media.zesttee.com/cms/hairtree2-9216-a_12146-a.jpg',
    path: '/sg/hair-loss',
  },
]

export const products: Product[] = [
  // ── Erectile Dysfunction ────────────────────────────────────────────────
  {
    slug: 'sildenafil',
    name: 'Sildenafil',
    generic: 'Generic Viagra',
    tagline: 'The classic. Proven in 84% of men.',
    category: 'ed',
    price: { kind: 'per-tablet', amount: 8.25 },
    image: '/products/med-sildenafil.jpg',
    badge: 'Most prescribed',
    bullets: ['4–6 hours of support', 'Available in 50mg and 100mg', 'Take 30–60 minutes before'],
  },
  {
    slug: 'cialis',
    name: 'Cialis',
    generic: 'Tadalafil',
    tagline: 'Up to 36 hours. Stop planning your evening around a tablet.',
    category: 'ed',
    price: { kind: 'per-tablet', amount: 9.6 },
    image: '/products/med-cialis.jpg',
    bullets: ['Up to 36 hours of support', '5mg daily also treats prostate enlargement', 'Effective for 81% of men'],
  },
  {
    slug: 'generic-cialis',
    name: 'Generic Cialis',
    generic: 'Tadalafil',
    tagline: 'The same 36-hour molecule, at 40% less.',
    category: 'ed',
    price: { kind: 'per-tablet', amount: 5.64 },
    image: '/products/med-cialis.jpg',
    badge: 'Best value',
    bullets: ['Up to 36 hours of support', 'SGD 158 for 5mg × 28 tablets', 'Clinically equivalent to the brand'],
  },
  {
    slug: 'spedra',
    name: 'Spedra',
    generic: 'Avanafil',
    tagline: 'Ready in as little as 15 minutes.',
    category: 'ed',
    price: { kind: 'per-tablet', amount: 28.5 },
    image: '/products/med-spedra.jpg',
    badge: 'Fastest onset',
    bullets: ['Works in as little as 15 minutes', 'Newer-generation molecule, fewer side effects', 'Singapore-registered'],
  },
  {
    slug: 'levitra',
    name: 'Levitra',
    generic: 'Vardenafil',
    tagline: 'The reliable second look — and the first choice for diabetics.',
    category: 'ed',
    price: { kind: 'per-tablet', amount: 22 },
    image: '/products/med-levitra.jpg',
    bullets: ['Often works when sildenafil has not', 'Better results in men with diabetes', '4–8 hours of support'],
  },
  {
    slug: 'ultra-erect-pack-i',
    name: 'Ultra Erect Pack I',
    tagline: 'Rapid onset. Double dose. Maximum hardness.',
    category: 'ed',
    price: { kind: 'one-time', amount: 188, was: 268 },
    image: '/products/ultra-erect-1.jpg',
    bullets: [
      'Rapid onset for quick results',
      'Double dose of Super Charge and Total Engorgement Blends',
      'Super Charge · Nitric Oxide · Power & Stamina',
    ],
  },
  {
    slug: 'ultra-erect-pack-ii',
    name: 'Ultra Erect Pack II',
    tagline: 'Enhanced blood flow for stronger performance.',
    category: 'ed',
    price: { kind: 'one-time', amount: 188, was: 268 },
    image: '/products/ultra-erect-2.jpg',
    bullets: [
      'Enhanced blood flow for stronger performance',
      'Double dose of Super Charge and Nitric Oxide Blends',
      'Super Charge · Nitric Oxide · Total Engorgement',
    ],
  },
  {
    slug: 'zesttee-performance-pack',
    name: 'Performance Pack',
    tagline: 'Robust erection and elevated stamina, daily.',
    category: 'ed',
    price: { kind: 'per-month', amount: 90 },
    image: '/products/performance-pouch.jpg',
    bullets: [
      'Promotes robust, firm erection',
      'Elevates arousal and sex drive',
      'Arginine-Citrulline · Fenugreek · Male Performance Blend',
    ],
  },
  {
    slug: 'zesttee-ultra-performance-pack',
    name: 'Ultra Performance Pack',
    tagline: 'Beyond optimal performance for amazing bedroom activity.',
    category: 'ed',
    price: { kind: 'per-month', amount: 188 },
    image: '/products/ultra-performance-sachet.jpg',
    badge: 'Our flagship',
    bullets: [
      'Promotes strong erection and maximum engorgement',
      'Boosts natural testosterone and extends stamina',
      'Synergistic blend of 32 proven ingredients',
    ],
  },

  // ── Premature Ejaculation ───────────────────────────────────────────────
  {
    slug: 'priligy',
    name: 'Priligy',
    generic: 'Dapoxetine 30mg',
    tagline: 'The only approved medication for premature ejaculation.',
    category: 'pe',
    price: { kind: 'per-tablet', amount: 21 },
    image: '/products/priligy.jpg',
    badge: 'Gold standard',
    bullets: [
      'Improves ejaculation control in up to 80% of men',
      'Available in 4, 8, 12 or 16 tablet packs',
      'Singapore-registered for safety and effectiveness',
    ],
  },
  {
    slug: 'control-spray',
    name: 'Control Spray',
    tagline: 'All-natural desensitiser. Full effect in 10 minutes.',
    category: 'pe',
    price: { kind: 'one-time', amount: 19.9 },
    image: '/products/control-spray.jpg',
    bullets: [
      'All-natural male genital desensitiser',
      'Promotes ejaculation control and extends performance time',
      '10 ml / 0.34 fl oz',
    ],
  },
  {
    slug: 'control-wipes',
    name: 'Control Wipes',
    tagline: 'Lotion formulation for prolonged performance.',
    category: 'pe',
    price: { kind: 'one-time', amount: 25 },
    image: '/products/control-wipes.jpg',
    bullets: [
      'Lotion formulation for prolonged performance',
      'Works synergistically with the spray for optimal control',
      '10 individually wrapped wipes',
    ],
  },
  {
    slug: 'zesttee-control-pack',
    name: 'Control Pack',
    tagline: 'Calm the mind. Extend the moment.',
    category: 'pe',
    price: { kind: 'per-month', amount: 84 },
    image: '/products/control-pack-sachet.jpg',
    bullets: [
      'Supports ejaculation control and extends performance time',
      'Calms stress and the nervous system',
      '5-HTP · Ashwagandha · ControlX · SAMe',
    ],
  },

  // ── Testosterone ────────────────────────────────────────────────────────
  {
    slug: 'zesttee-testosterone-pack',
    name: 'Testosterone Pack',
    tagline: 'Hormonal optimisation and vitality.',
    category: 'testosterone',
    price: { kind: 'per-month', amount: 139 },
    image: '/products/performance-pouch.jpg',
    badge: 'Core driver',
    bullets: [
      'Boosts natural testosterone production',
      'Increases energy and physical endurance',
      'Tongkat Ali · Vitamin D3 · Max Testosterone Blend',
    ],
  },

  // ── Prostate ────────────────────────────────────────────────────────────
  {
    slug: 'zesttee-prostate-pack',
    name: 'Prostate Pack',
    tagline: 'Essential care for men over 40.',
    category: 'prostate',
    price: { kind: 'per-month', amount: 108 },
    image: '/products/prostate-pouch.jpg',
    bullets: [
      'Supports prostate health and maintains robust urination',
      'Promotes semen volume and strengthens ejaculation',
      'Saw Palmetto · Pygeum · Lycopene · Pumpkin Seed Oil',
    ],
  },

  // ── Size ────────────────────────────────────────────────────────────────
  {
    slug: 'zesttee-am-size-pack',
    name: 'AM Size Pack',
    tagline: 'Maximises engorgement and size during the day.',
    category: 'size',
    price: { kind: 'one-time', amount: 348, was: 398 },
    image: '/products/size-pack-am.jpg',
    bullets: [
      '60-day natural enlargement programme',
      '11 natural capsules daily',
      'Expands in all directions for maximum girth and length',
    ],
  },
  {
    slug: 'zesttee-pm-size-pack',
    name: 'PM Size Pack',
    tagline: 'Night-time rejuvenation for ongoing vitality.',
    category: 'size',
    price: { kind: 'one-time', amount: 348, was: 398 },
    image: '/products/size-pack-pm.jpg',
    bullets: [
      'Night-time rejuvenation for ongoing vitality',
      'Pairs with the AM Size Pack',
      'Part of the 60-day programme',
    ],
  },

  // ── Hair loss ───────────────────────────────────────────────────────────
  {
    slug: 'finasteride',
    name: 'Finasteride 1mg',
    generic: 'Hair regrowth tablets',
    tagline: 'One tablet a day. Stops hair loss in 83% of men.',
    category: 'hair',
    price: { kind: 'per-tablet', amount: 1.5 },
    image: '/products/yellow-box.jpg',
    badge: 'Most effective',
    bullets: [
      'Lowers DHT, the hormone behind male pattern baldness',
      'Shown to stop hair loss in 83% of men',
      'From SGD 1.50 per tablet on the 90-day supply',
    ],
  },
  {
    slug: 'minoxidil',
    name: 'Minoxidil 5% Spray',
    generic: 'Topical minoxidil, 80ml',
    tagline: 'Seven sprays, twice a day. No prescription needed.',
    category: 'hair',
    price: { kind: 'one-time', amount: 75 },
    image: '/products/control-spray.jpg',
    bullets: [
      'Enlarges follicles and extends the growth phase',
      'Improves hair loss in 70% of men',
      'Over the counter — order without a consult',
    ],
  },
  {
    slug: 'zesttee-hair-pack',
    name: 'Hair Growth Pack',
    tagline: 'The daily follicle pack. Feed what the medication protects.',
    category: 'hair',
    price: { kind: 'per-month', amount: 98 },
    image: '/products/performance-pouch.jpg',
    bullets: [
      'Supports follicle strength, thickness and scalp health',
      'Biotin · Saw Palmetto · Zinc · Marine Collagen',
      'No prescription required — pairs with finasteride and minoxidil',
    ],
  },
]

export const byCategory = (id: CategoryId) => products.filter((p) => p.category === id)
export const bySlug = (slug: string) => products.find((p) => p.slug === slug)
export const getCategory = (id: string) => categories.find((c) => c.id === id)

export const reviews = [
  {
    quote: 'Fast, efficient, and discreet delivery. Highly recommended!',
    author: 'Cak Nin',
    source: 'Trustpilot',
  },
  {
    quote: 'Trusted provider with great customer service.',
    author: 'Michael F.',
    source: 'Trustpilot',
  },
  {
    quote: 'ZestTee made it easy and discreet to seek help.',
    author: 'Raymond L.',
    source: 'Trustpilot',
  },
]

export const steps = [
  {
    n: '01',
    title: 'Assess',
    body: 'A 5-minute online assessment. No waiting room, no awkward conversation at the counter.',
  },
  {
    n: '02',
    title: 'Consult',
    body: 'A telehealth video call with a licensed Singapore doctor who reviews your answers.',
  },
  {
    n: '03',
    title: 'Receive',
    body: 'Discreet delivery in 1–2 business days. Plain packaging. Nothing on the label.',
  },
]

export const pillars = [
  {
    n: '01',
    title: 'Medication',
    body: 'Singapore-registered prescriptions for immediate support with ED and PE concerns.',
  },
  {
    n: '02',
    title: 'Supplements',
    body: 'Daily packs that heal the body and build vitality naturally, one packet at a time.',
  },
  {
    n: '03',
    title: 'Build Your Own Pack',
    body: 'Choose the blends that match your goals and we pre-dose them into 30 daily packets.',
  },
]

/** Category pages that live under /sg/sexual-health — the What We Treat menu. */
export const sexualHealthCategories = categories.filter((c) => c.id !== 'hair')
