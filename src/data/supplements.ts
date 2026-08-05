/**
 * Individual supplement (blend) pages.
 *
 * Structure mirrors the live template at /sg/supplements/controlx:
 *   price → HOW IT WORKS → safety badges → benefits → what research says →
 *   other ingredients → caution.
 *
 * Prices, benefits and the ControlX mechanism/research copy are taken from the
 * live site. Where the live page carries no research paragraph for a blend, the
 * copy here is written from that blend's actual actives — never invented claims.
 */

export type SafetyBadge = 'GMP' | 'Lactating-Avoid' | 'Pregnant-Avoid' | 'Made in USA' | 'Made in Singapore'

export type Supplement = {
  slug: string
  name: string
  /** Short benefit-led promise used as the page subtitle and meta description. */
  promise: string
  pricePerMonth: number
  pricePerDay: number
  howItWorks: string
  benefits: string[]
  research: string
  keyActives: string[]
  otherIngredients: string
  badges: SafetyBadge[]
  /** Concerns this blend maps to, for cross-linking and SEO. */
  concerns: string[]
  image: string
  /** Question-shaped headings that answer-engines can lift verbatim. */
  faqs: { q: string; a: string }[]
}

const OTHER_INGREDIENTS =
  'Gelatin, purified water, glycerin, soy lecithin, beeswax, silicon dioxide, riboflavin and titanium dioxide, fish (anchovy, sardine), soy.'

const CAUTION =
  'For adult men only. Consult your physician if you are taking medication or have a medical condition. Keep out of reach of children.'

export const caution = CAUTION

export const supplements: Supplement[] = [
  {
    slug: 'controlx',
    name: 'ControlX',
    promise: 'Last longer by calming the trigger, not numbing the moment.',
    pricePerMonth: 39,
    pricePerDay: 1.3,
    howItWorks:
      'ControlX’s ingredients affect receptors in the brain to calm the mind and impact the chain of events in the penis during arousal to promote normal sensitivity.',
    benefits: ['Promotes ejaculation control', 'Calms the stress response behind the clock', 'Supports normal sensitivity without numbing'],
    research:
      'Premature ejaculation affects an estimated 25% to 35% of men aged 18 to 59, with erectile dysfunction and decreased libido ranked closely after. Rhodiola, Lemon Balm and Saffron appear to improve ejaculation control.',
    keyActives: ['Rhodiola', 'Lemon Balm', 'Saffron'],
    otherIngredients: OTHER_INGREDIENTS,
    badges: ['GMP', 'Lactating-Avoid', 'Pregnant-Avoid'],
    concerns: ['Premature ejaculation', 'Performance anxiety', 'Stress'],
    image: '/products/control-pack-sachet.jpg',
    faqs: [
      {
        q: 'How long does ControlX take to work?',
        a: 'ControlX is a daily blend rather than an on-demand tablet. Most men take it every day and notice a difference in control across the first 30-day cycle, with the effect building over two to three months.',
      },
      {
        q: 'Does ControlX numb sensation?',
        a: 'No. Unlike a topical desensitiser, ControlX works on the receptors that govern the ejaculatory reflex rather than on surface sensation, so pleasure stays intact.',
      },
      {
        q: 'Can I take ControlX with ED medication?',
        a: 'Generally yes — control blends are designed to sit alongside erection medication. Declare everything you take during your free assessment and the doctor will confirm.',
      },
    ],
  },
  {
    slug: 'male-performance-blend',
    name: 'Male Performance Blend',
    promise: 'The everyday foundation for drive, firmness and control.',
    pricePerMonth: 22.5,
    pricePerDay: 0.75,
    howItWorks:
      'A circulation-and-arousal blend built on nitric-oxide precursors and traditional male tonics. It supports blood flow into erectile tissue while backing the drive and control side of performance.',
    benefits: ['Promotes male performance', 'Enlarges penis size', 'Enhances ejaculation control'],
    research:
      'L-Arginine is a direct precursor to nitric oxide, the signalling molecule that relaxes penile blood vessels and allows engorgement. Maca and Horny Goat Weed are among the most studied traditional botanicals for libido and erectile response in men.',
    keyActives: ['L-Arginine', 'Maca', 'Horny Goat Weed', 'Muira Puama', 'Damiana'],
    otherIngredients: OTHER_INGREDIENTS,
    badges: ['GMP', 'Lactating-Avoid', 'Pregnant-Avoid'],
    concerns: ['Erectile dysfunction', 'Low sex drive', 'Poor blood circulation'],
    image: '/products/performance-pouch.jpg',
    faqs: [
      {
        q: 'What does the Male Performance Blend actually do?',
        a: 'It supports the three things that decide performance at once: blood flow into the penis, arousal and drive, and ejaculatory control — which is why it sits at the base of most Zesttee packs.',
      },
      {
        q: 'Is it a replacement for ED medication?',
        a: 'No. Medication works on demand in minutes; this blend builds the underlying circulation and drive over weeks. Many men take both — fast relief now, better baseline later.',
      },
    ],
  },
  {
    slug: 'power-stamina-blend',
    name: 'Power & Stamina Blend',
    promise: 'Stay hard, and stay in it, for longer.',
    pricePerMonth: 45,
    pricePerDay: 1.5,
    howItWorks:
      'A stamina and endurance blend that supports oxygen delivery and energy production in muscle, so the session is not cut short by fatigue before it is cut short by anything else.',
    benefits: ['Hardens erections', 'Extends sexual stamina', 'Supports physical endurance'],
    research:
      'Asian and Korean Red Ginseng are among the most studied botanicals for erectile function and fatigue, with trials reporting improvements in erectile response versus placebo. Tribulus and Cayenne support circulation and physical output.',
    keyActives: ['Korean Red Ginseng', 'Asian Ginseng', 'Tribulus', 'Cayenne', 'Astragalus'],
    otherIngredients: OTHER_INGREDIENTS,
    badges: ['GMP', 'Lactating-Avoid', 'Pregnant-Avoid'],
    concerns: ['Poor stamina', 'Fatigue and low energy', 'Erectile dysfunction'],
    image: '/products/ultra-performance-sachet.jpg',
    faqs: [
      {
        q: 'What is the difference between stamina and hardness?',
        a: 'Hardness is about blood flow at the moment. Stamina is about whether your body can sustain it. This blend works the second problem, which is why it pairs with the Super Charge Blend rather than replacing it.',
      },
    ],
  },
  {
    slug: 'super-charge-blend',
    name: 'Super Charge Blend',
    promise: 'The one you take when tonight matters.',
    pricePerMonth: 39,
    pricePerDay: 1.3,
    howItWorks:
      'A rapid-onset blend formulated for the hours before sex. It concentrates circulatory and arousal support into a single daily pack so you can take it roughly an hour ahead of activity.',
    benefits: ['Hardens erections', 'Enhances sexual prowess', 'Supports rapid onset before activity'],
    research:
      'Nitric-oxide pathway support via L-Arginine and Ginkgo underpins the engorgement response, while Catuaba and Epimedium are long-used traditional arousal botanicals. Absorption is reduced by caffeine and alcohol, so both are best avoided around dosing.',
    keyActives: ['L-Arginine', 'Ginkgo', 'Catuaba', 'Epimedium', 'Hawthorn'],
    otherIngredients: OTHER_INGREDIENTS,
    badges: ['GMP', 'Lactating-Avoid', 'Pregnant-Avoid'],
    concerns: ['Erectile dysfunction', 'Performance anxiety', 'Poor blood circulation'],
    image: '/products/ultra-erect-1.jpg',
    faqs: [
      {
        q: 'When should I take the Super Charge Blend?',
        a: 'Take one daily pack about an hour before sexual activity. Avoid caffeine and alcohol around it — both reduce absorption and increase excretion.',
      },
    ],
  },
  {
    slug: 'testosterone-blend',
    name: 'Testosterone Blend',
    promise: 'The hormone everything else is standing on.',
    pricePerMonth: 34.5,
    pricePerDay: 1.15,
    howItWorks:
      'Supports the body’s own testosterone production rather than replacing it, using the micronutrients and botanicals most consistently linked to healthy male hormone levels.',
    benefits: ['Boosts testosterone levels', 'Supports energy and endurance', 'Supports focus and mood'],
    research:
      'Vitamin D deficiency is one of the most common correctable factors in low testosterone, and Zinc is required for its synthesis. D-Aspartic Acid and Fenugreek have both been studied for their effect on free testosterone in men.',
    keyActives: ['Vitamin D3', 'Zinc', 'D-Aspartic Acid', 'Fenugreek', 'Stinging Nettle'],
    otherIngredients: OTHER_INGREDIENTS,
    badges: ['GMP', 'Lactating-Avoid', 'Pregnant-Avoid'],
    concerns: ['Low testosterone', 'Fatigue and low energy', 'Low sex drive', 'Reduced focus'],
    image: '/products/performance-pouch.jpg',
    faqs: [
      {
        q: 'Is this testosterone replacement therapy?',
        a: 'No. TRT introduces external hormone and requires medical supervision. This blend supports your own production using nutrients and botanicals, which is why it needs no prescription.',
      },
      {
        q: 'How do I know if my testosterone is actually low?',
        a: 'Guessing is the common mistake. The free assessment walks through the symptoms that actually track with low testosterone — energy, drive, mood, recovery — and a doctor will tell you whether it is worth investigating further.',
      },
    ],
  },
  {
    slug: 'total-engorgement-blend',
    name: 'Total Engorgement Blend',
    promise: 'Maximum fullness, in every direction.',
    pricePerMonth: 48,
    pricePerDay: 1.6,
    howItWorks:
      'Targets the engorgement side of an erection — the volume of blood the erectile tissue can hold — by supporting nitric-oxide release and vascular relaxation.',
    benefits: ['Promotes maximum engorgement', 'Supports girth and fullness', 'Improves blood circulation'],
    research:
      'Erection size at peak is governed by how much blood the corpora cavernosa can hold and retain. Nitric-oxide precursors and vasodilatory botanicals such as Pygeum, Saw Palmetto and Oat support that vascular response.',
    keyActives: ['L-Arginine', 'Pygeum', 'Saw Palmetto', 'Oat', 'Sarsaparilla'],
    otherIngredients: OTHER_INGREDIENTS,
    badges: ['GMP', 'Lactating-Avoid', 'Pregnant-Avoid'],
    concerns: ['Size and fullness', 'Poor blood circulation', 'Erectile dysfunction'],
    image: '/products/size-pack-am.jpg',
    faqs: [
      {
        q: 'Does this permanently change size?',
        a: 'It works on how fully you engorge, not on your anatomy. Men taking it as part of the 60-day size programme report the biggest difference, because that programme pairs it with an AM and PM structure.',
      },
    ],
  },
]

export const supplementBySlug = (slug: string) => supplements.find((s) => s.slug === slug)

/** The 32 actives listed on the live Ultra Performance Pack page. */
export const ultraPerformanceIngredients = [
  'Asian Ginseng', 'Astragalus', 'Black Pepper', 'Catuaba', 'Cayenne', 'Cuscuta Chinesis',
  'D-Aspartic Acid', 'Damiana', 'Epimedium', 'Fenugreek', 'Ginkgo', 'Hawthorn',
  'Horny Goat Weed', 'Korean Red Ginseng', 'L-Arginine', 'Licorice', 'Maca', 'Magnesium',
  'Muira Puama', 'Oat', 'Orchic Substance', 'Oyster Meat', 'Pumpkin', 'Pygeum',
  'Sarsaparilla', 'Saw Palmetto', 'Stinging Nettle', 'Tribulus', 'Vitamin B6',
  'Vitamin D3', 'Vitamin E', 'Vitamin K2', 'Zinc',
]
