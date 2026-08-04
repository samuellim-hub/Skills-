import { useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  bySlug,
  formatPrice,
  getCategory,
  priceUnit,
  products,
  reviews,
  type Product as TProduct,
} from '../data/catalog'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import Accordion from '../components/Accordion'
import { Check, Flask, Lock, Shield, Star, Truck } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

/** Blend breakdowns shown on pack products, taken from the catalogue. */
const blendsBySlug: Record<string, { name: string; note: string }[]> = {
  'zesttee-ultra-performance-pack': [
    { name: 'Super Charge Blend', note: 'Rapid onset support for the moment itself.' },
    { name: 'Power & Stamina Blend', note: 'Endurance so the session outlasts the nerves.' },
    { name: 'Male Performance Blend', note: 'Circulation and arousal, dialled up together.' },
    { name: 'Testosterone Blend', note: 'The hormonal floor everything else stands on.' },
    { name: 'Total Engorgement Blend', note: 'Fullness and firmness at peak.' },
  ],
  'performance-pack': [
    { name: 'Arginine-Citrulline', note: 'Nitric oxide precursors for blood flow.' },
    { name: 'Fenugreek', note: 'Supports libido and free testosterone.' },
    { name: 'Male Performance Blend', note: 'Arousal, drive and firmness.' },
  ],
  'control-pack': [
    { name: '5-HTP', note: 'Serotonin support for ejaculatory control.' },
    { name: 'Ashwagandha', note: 'Calms the stress response behind the clock.' },
    { name: 'ControlX', note: 'Extends performance time.' },
    { name: 'SAMe', note: 'Mood and nervous-system balance.' },
  ],
  'testosterone-pack': [
    { name: 'Tongkat Ali', note: 'Traditional testosterone support, clinically studied.' },
    { name: 'Vitamin D3', note: '5x dose — the most common deficiency in men.' },
    { name: 'Max Testosterone Blend', note: 'Energy, endurance, focus and mood.' },
  ],
  'prostate-pack': [
    { name: 'Saw Palmetto', note: 'The best-studied botanical for prostate health.' },
    { name: 'Pygeum', note: 'Supports robust, complete urination.' },
    { name: 'Lycopene', note: 'Antioxidant support for prostate tissue.' },
    { name: 'Pumpkin Seed Oil', note: 'Zinc-rich support for volume.' },
  ],
}

const galleryFor = (p: TProduct): string[] => {
  const extra: Record<string, string[]> = {
    'zesttee-ultra-performance-pack': [
      '/products/ultra-performance-blends.jpg',
      '/products/hero-lineup.jpg',
      '/products/welcome-box.jpg',
    ],
    'performance-pack': ['/products/hero-lineup.jpg', '/products/welcome-box.jpg'],
    'testosterone-pack': ['/products/hero-lineup.jpg', '/products/yellow-box.jpg'],
    'control-pack': ['/products/control-wipes.jpg', '/products/welcome-box.jpg'],
    'prostate-pack': ['/products/hero-lineup.jpg', '/products/welcome-box.jpg'],
    priligy: ['/products/welcome-box.jpg'],
    'am-size-pack': ['/products/size-pack-pm.jpg', '/products/welcome-box.jpg'],
    'pm-size-pack': ['/products/size-pack-am.jpg', '/products/welcome-box.jpg'],
  }
  return [p.image, ...(extra[p.slug] ?? ['/products/welcome-box.jpg'])]
}

const trustRow = [
  { Icon: Lock, label: 'Plain, unbranded packaging' },
  { Icon: Truck, label: 'Delivered in 1–2 business days' },
  { Icon: Shield, label: 'Singapore-registered' },
  { Icon: Flask, label: 'Evidence-based formulation' },
]

function PurchasePanel({ product }: { product: TProduct }) {
  const isSubscription = product.price.kind === 'per-month'
  const [plan, setPlan] = useState<'sub' | 'once'>(isSubscription ? 'sub' : 'once')
  const [qty, setQty] = useState(1)

  const base =
    product.price.kind === 'at-consult'
      ? null
      : product.price.kind === 'per-tablet'
        ? product.price.amount
        : product.price.amount

  const subPrice = base != null ? Math.round(base * 0.85 * 100) / 100 : null

  return (
    <div className="mt-9">
      {isSubscription && base != null && (
        <div className="space-y-3">
          {(
            [
              {
                id: 'sub' as const,
                title: 'Subscribe & save 15%',
                note: 'Delivered monthly. Pause or cancel any time.',
                price: subPrice!,
                badge: 'Most popular',
              },
              {
                id: 'once' as const,
                title: 'One-time purchase',
                note: 'A single 30-day supply.',
                price: base,
              },
            ]
          ).map((opt) => {
            const active = plan === opt.id
            return (
              <button
                key={opt.id}
                onClick={() => setPlan(opt.id)}
                className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ease-zest ${
                  active
                    ? 'border-ink bg-canvas'
                    : 'border-hair bg-white hover:border-ink/25'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    active ? 'border-ink bg-ink' : 'border-hair'
                  }`}
                >
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[15px] font-semibold tracking-tight text-ink">
                      {opt.title}
                    </span>
                    {opt.badge && (
                      <span className="rounded-full bg-zest px-2 py-0.5 text-[10.5px] font-semibold text-ink">
                        {opt.badge}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-[13px] text-ink-500">{opt.note}</span>
                </span>
                <span className="text-[15px] font-semibold tracking-tight text-ink">
                  SGD {opt.price.toFixed(2)}
                </span>
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-6 flex items-center gap-4">
        <div className="flex items-center rounded-full border border-hair">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-11 w-11 text-[18px] text-ink-500 transition-colors hover:text-ink"
            aria-label="Decrease quantity"
          >
            &minus;
          </button>
          <span className="w-8 text-center text-[15px] font-medium tabular-nums">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(9, q + 1))}
            className="h-11 w-11 text-[18px] text-ink-500 transition-colors hover:text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button className="btn-primary flex-1">
          {product.price.kind === 'at-consult' ? 'Start free assessment' : 'Add to bag'}
        </button>
      </div>

      <p className="mt-4 text-[12.5px] leading-relaxed text-ink-400">
        {product.price.kind === 'at-consult' || product.price.kind === 'per-tablet'
          ? 'Prescription medication. Dispensed only after review by a licensed Singapore doctor.'
          : 'Supplement. No prescription required. Free delivery on every order.'}
      </p>
    </div>
  )
}

export default function Product({ slug }: { slug: string }) {
  const product = bySlug(slug)
  const [active, setActive] = useState(0)

  const gallery = useMemo(() => (product ? galleryFor(product) : []), [product])
  const related = useMemo(
    () =>
      product
        ? products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3)
        : [],
    [product],
  )

  if (!product) return <Navigate to="/" replace />

  const category = getCategory(product.category)!
  const blends = blendsBySlug[product.slug]

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-20">
        <div className="shell py-5 text-[13px] text-ink-400">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to={`/sg/sexual-health/${category.id}`} className="transition-colors hover:text-ink">
            {category.name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </div>
      </div>

      {/* Buy block */}
      <section className="pb-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl bg-canvas">
              <AnimatePresence mode="wait">
                <motion.img
                  key={gallery[active]}
                  src={gallery[active]}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="mx-auto aspect-square w-full object-contain p-10 md:p-16"
                />
              </AnimatePresence>
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 flex gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    className={`h-[74px] w-[74px] shrink-0 overflow-hidden rounded-xl border bg-canvas p-2 transition-all duration-300 ease-zest ${
                      active === i ? 'border-ink' : 'border-hair hover:border-ink/25'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {product.badge && (
                <span className="inline-block rounded-full bg-zest px-3 py-1 text-[11px] font-semibold tracking-tight text-ink">
                  {product.badge}
                </span>
              )}
              <h1 className="display-md mt-4">{product.name}</h1>
              {product.generic && (
                <div className="mt-2 text-[16px] text-ink-400">{product.generic}</div>
              )}
              <p className="lede mt-5">{product.tagline}</p>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex gap-0.5 text-[#00B67A]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="h-4 w-4">
                      <Star />
                    </span>
                  ))}
                </span>
                <span className="text-[13.5px] text-ink-500">5.0 &middot; Trustpilot rated</span>
              </div>

              <div className="mt-8 flex items-baseline gap-3 border-t border-hair pt-8">
                <span className="text-[36px] font-bold tracking-tightest text-ink">
                  {formatPrice(product.price)}
                </span>
                {product.price.kind === 'one-time' && product.price.was && (
                  <span className="text-[16px] text-ink-400 line-through">
                    U.P. ${product.price.was}
                  </span>
                )}
                <span className="text-[14px] text-ink-400">{priceUnit(product.price)}</span>
              </div>

              <ul className="mt-7 space-y-3">
                {product.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-0.5 h-[18px] w-[18px] shrink-0 text-zest-600">
                      <Check />
                    </span>
                    <span className="text-[15px] leading-relaxed text-ink-600">{b}</span>
                  </li>
                ))}
              </ul>

              <PurchasePanel product={product} />

              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hair pt-8">
                {trustRow.map(({ Icon, label }) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <span className="h-4 w-4 shrink-0 text-ink-400">
                      <Icon />
                    </span>
                    <span className="text-[13px] text-ink-500">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What's inside */}
      {blends && (
        <section className="bg-canvas py-24 md:py-28">
          <div className="shell">
            <Reveal className="max-w-2xl">
              <div className="eyebrow">What&rsquo;s inside</div>
              <h2 className="display-md mt-4">
                {blends.length} blends. One packet.
                <br className="hidden sm:block" /> Nothing to remember.
              </h2>
              <p className="lede mt-5">
                Each capsule does one job. Together they cover the whole picture &mdash; which is why
                they ship pre-dosed rather than as a shelf of bottles.
              </p>
            </Reveal>

            <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
              <RevealGroup className="divide-y divide-hair border-y border-hair">
                {blends.map((b, i) => (
                  <RevealItem key={b.name}>
                    <div className="flex items-baseline gap-6 py-6">
                      <span className="w-8 shrink-0 text-[13px] font-semibold tabular-nums text-zest-600">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-[18px] font-semibold tracking-tight text-ink">
                          {b.name}
                        </h3>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-ink-500">{b.note}</p>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <Reveal delay={0.1}>
                <img
                  src={gallery[1] ?? product.image}
                  alt={`${product.name} contents`}
                  loading="lazy"
                  className="mx-auto w-full max-w-[460px] mix-blend-multiply"
                />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* How to take */}
      <section className="py-24 md:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">How to take it</div>
            <h2 className="display-md mt-4">Thirty seconds a day.</h2>
          </Reveal>
          <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-hair md:grid-cols-3">
            {[
              {
                n: '01',
                t: 'Tear one packet',
                b: 'Every packet is a complete, pre-measured daily dose. No counting, no pill organiser.',
              },
              {
                n: '02',
                t: 'Take with food',
                b: 'Morning, with breakfast and a full glass of water, is what most men settle into.',
              },
              {
                n: '03',
                t: 'Repeat for 30 days',
                b: 'Most men notice a difference inside the first cycle. The compounding happens after.',
              },
            ].map((s) => (
              <RevealItem key={s.n}>
                <div className="h-full bg-white p-9 md:p-10">
                  <div className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">
                    {s.n}
                  </div>
                  <h3 className="mt-5 text-[21px] font-semibold tracking-tight text-ink">{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{s.b}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Detail accordion */}
      <section className="pb-24 md:pb-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <div className="eyebrow">The details</div>
            <h2 className="display-md mt-4">Everything else.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion
              defaultOpen={0}
              rows={[
                {
                  q: 'Is a prescription required?',
                  a:
                    product.price.kind === 'per-tablet' || product.price.kind === 'at-consult'
                      ? 'Yes. This is a Singapore-registered prescription medication. Complete the free five-minute assessment and a licensed Singapore doctor will review it before anything is dispensed.'
                      : 'No. This is a supplement pack and ships without a prescription. If you are on other medication, run it past your doctor first.',
                },
                {
                  q: 'How discreet is the delivery?',
                  a: 'Completely. Plain outer packaging, no branding, no product names, and a neutral billing descriptor. Nobody handling the parcel can tell what is inside.',
                },
                {
                  q: 'When will I notice a difference?',
                  a:
                    product.price.kind === 'per-month'
                      ? 'Most men report a noticeable shift within the first 30-day cycle, with the fuller effect building across two to three months of consistent daily use.'
                      : 'Onset depends on the specific medication — anywhere from 15 minutes to an hour. Your doctor will walk you through the timing during your consult.',
                },
                {
                  q: 'Can I pause or cancel?',
                  a: 'Any time, from your account, with no phone call and no retention script. Pause a month, skip a month, or stop entirely.',
                },
                {
                  q: 'Shipping and returns',
                  a: 'Free discreet delivery across Singapore within 1–2 business days. Unopened items can be returned within 30 days. For safety reasons, opened medication cannot be returned.',
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-canvas py-24 md:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">Reviews</div>
            <h2 className="display-md mt-4">Men who took the first step.</h2>
          </Reveal>
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <RevealItem key={r.author}>
                <figure className="flex h-full flex-col rounded-2xl border border-hair bg-white p-8">
                  <div className="mb-5 flex gap-1 text-[#00B67A]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="h-3.5 w-3.5">
                        <Star />
                      </span>
                    ))}
                  </div>
                  <blockquote className="text-[16.5px] font-medium leading-relaxed tracking-tight text-ink">
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto pt-7 text-[13.5px] text-ink-400">
                    {r.author} &middot; {r.source}
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-24 md:py-28">
          <div className="shell">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="display-md">Pairs well with</h2>
              <Link
                to={`/sg/sexual-health/${category.id}`}
                className="text-[15px] font-medium text-ink link-underline"
              >
                All {category.name}
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
