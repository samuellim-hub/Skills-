import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import TrustBar from '../components/TrustBar'
import { Arrow, Check } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Blends a man can combine into one daily packet. Names, actives and imagery all
 * come from the catalogue; the per-blend prices are derived from the published
 * pack pricing so a rebuilt pack lands near its off-the-shelf equivalent.
 */
type Blend = {
  id: string
  slug: string
  name: string
  goal: string
  actives: string
  price: number
  perDay: number
  image: string
}

/** Prices, names and benefit lines scraped from the live supplement pages. */
const blends: Blend[] = [
  { id: 'male-performance', slug: 'male-performance-blend', name: 'Male Performance Blend',
    goal: 'Performance, size and ejaculation control', actives: 'L-Arginine · Maca · Horny Goat Weed',
    price: 22.5, perDay: 0.75, image: '/products/performance-pouch.jpg' },
  { id: 'power-stamina', slug: 'power-stamina-blend', name: 'Power & Stamina Blend',
    goal: 'Harder erections and longer sessions', actives: 'Korean Red Ginseng · Tribulus · Cayenne',
    price: 45, perDay: 1.5, image: '/products/ultra-performance-sachet.jpg' },
  { id: 'super-charge', slug: 'super-charge-blend', name: 'Super Charge Blend',
    goal: 'Rapid onset before the moment', actives: 'L-Arginine · Ginkgo · Catuaba',
    price: 39, perDay: 1.3, image: '/products/ultra-erect-1.jpg' },
  { id: 'testosterone', slug: 'testosterone-blend', name: 'Testosterone Blend',
    goal: 'Drive, energy, focus and mood', actives: 'Vitamin D3 · Zinc · D-Aspartic Acid',
    price: 34.5, perDay: 1.15, image: '/products/hero-lineup.jpg' },
  { id: 'engorgement', slug: 'total-engorgement-blend', name: 'Total Engorgement Blend',
    goal: 'Maximum fullness and girth', actives: 'L-Arginine · Pygeum · Saw Palmetto',
    price: 48, perDay: 1.6, image: '/products/size-pack-am.jpg' },
  { id: 'controlx', slug: 'controlx', name: 'ControlX',
    goal: 'Ejaculatory control without numbing', actives: 'Rhodiola · Lemon Balm · Saffron',
    price: 39, perDay: 1.3, image: '/products/control-pack-sachet.jpg' },
]

/** Volume discount — the more blends in one packet, the cheaper each becomes. */
const discountFor = (n: number) => (n >= 5 ? 0.25 : n >= 4 ? 0.2 : n >= 3 ? 0.15 : n >= 2 ? 0.08 : 0)

export default function BuildPack() {
  const [picked, setPicked] = useState<string[]>(['male-performance'])

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const { subtotal, discount, total } = useMemo(() => {
    const sub = blends.filter((b) => picked.includes(b.id)).reduce((s, b) => s + b.price, 0)
    const rate = discountFor(picked.length)
    const disc = Math.round(sub * rate * 100) / 100
    return { subtotal: sub, discount: disc, total: sub - disc }
  }, [picked])

  const rate = discountFor(picked.length)
  const nextTierAt = picked.length < 5 ? Math.max(2, picked.length + 1) : null

  return (
    <>
      {/* Banner */}
      <section className="banner-zest border-b-2 border-ink">
        <div className="shell grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="chip-ink">Build your own pack</span>
            <h1 className="display-lg mt-6 text-ink">
              One packet.
              <br />
              Built around you.
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/75">
              Pick the blends that match what you are actually working on. We pre-dose them into 30
              daily packets and ship it monthly &mdash; one packet a day, nothing to remember.
            </p>
            <div className="mt-8">
              <TrustBar compact onBanner />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[480px]"
          >
            <div className="frame-ink aspect-[4/3.2] overflow-hidden">
              <img
                src="/products/ultra-performance-blends.jpg"
                alt="A daily packet and the blends inside it"
                className="h-full w-full object-contain p-6"
              />
            </div>
            <div className="badge-stat absolute -bottom-5 right-5 max-w-[210px] text-left sm:right-8">
              <div className="text-[22px] font-bold leading-none tracking-tight">30</div>
              <div className="mt-1.5 text-[9.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/70">
                daily packets per box
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          {/* Blend picker */}
          <div>
            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="eyebrow">Choose your blends</div>
                <h2 className="display-md mt-3">What are you fixing?</h2>
              </div>
              <span className="shrink-0 text-[13px] text-ink-400">
                {picked.length} selected
              </span>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {blends.map((b, i) => {
                const on = picked.includes(b.id)
                return (
                  <motion.button
                    key={b.id}
                    onClick={() => toggle(b.id)}
                    aria-pressed={on}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease: EASE, delay: (i % 2) * 0.06 }}
                    className={`flex flex-col overflow-hidden rounded-[3px] border-2 text-left transition-all duration-300 ease-zest ${
                      on ? 'border-ink bg-zest-banner' : 'border-hair bg-white hover:border-ink/40'
                    }`}
                  >
                    <span className="relative block aspect-[16/9] overflow-hidden border-b-2 border-inherit bg-white">
                      <img src={b.image} alt="" loading="lazy" className="h-full w-full object-contain p-4" />
                      <span
                        className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-[2px] border-2 transition-colors duration-300 ${
                          on ? 'border-ink bg-ink text-white' : 'border-hair bg-white text-transparent'
                        }`}
                      >
                        <span className="h-3.5 w-3.5">
                          <Check />
                        </span>
                      </span>
                    </span>
                    <span className="flex flex-1 flex-col p-5">
                      <span className="text-[16px] font-semibold leading-tight tracking-tight text-ink">
                        {b.name}
                      </span>
                      <span className="mt-1.5 text-[14px] text-ink-600">{b.goal}</span>
                      <span className="mt-3 text-[12.5px] text-ink-400">{b.actives}</span>
                      <span className="mt-4 text-[14px] font-semibold tabular-nums text-ink">
                        SGD {b.price}
                        <span className="font-normal text-ink-400"> /mth · ${b.perDay.toFixed(2)}/day</span>
                      </span>
                    </span>
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Sticky summary */}
          <div className="lg:sticky lg:top-[76px] lg:self-start">
            <div className="rounded-[3px] border-2 border-ink bg-white">
              <div className="border-b-2 border-ink bg-zest-banner px-6 py-5">
                <h3 className="text-[18px] font-semibold tracking-tight text-ink">Your packet</h3>
                <p className="mt-1 text-[13px] text-ink/70">30 daily packets, delivered monthly</p>
              </div>

              <div className="px-6 py-5">
                {picked.length === 0 ? (
                  <p className="py-6 text-[14px] leading-relaxed text-ink-500">
                    Nothing selected yet. Pick at least one blend to build your packet.
                  </p>
                ) : (
                  <ul className="divide-y divide-hair">
                    <AnimatePresence initial={false}>
                      {blends
                        .filter((b) => picked.includes(b.id))
                        .map((b) => (
                          <motion.li
                            key={b.id}
                            layout
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="flex items-baseline justify-between gap-4 overflow-hidden py-3"
                          >
                            <span className="text-[14px] leading-snug text-ink-600">{b.name}</span>
                            <span className="shrink-0 text-[14px] tabular-nums text-ink">
                              {b.price.toFixed(2)}
                            </span>
                          </motion.li>
                        ))}
                    </AnimatePresence>
                  </ul>
                )}

                <dl className="mt-5 space-y-2 border-t-2 border-ink pt-5 text-[14px]">
                  <div className="flex justify-between">
                    <dt className="text-ink-500">Subtotal</dt>
                    <dd className="tabular-nums text-ink">SGD {subtotal.toFixed(2)}</dd>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between">
                      <dt className="text-ink-500">Bundle discount {Math.round(rate * 100)}%</dt>
                      <dd className="tabular-nums text-ink">&minus; SGD {discount.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between pt-2">
                    <dt className="text-[15px] font-semibold text-ink">Monthly total</dt>
                    <dd className="text-[24px] font-bold tabular-nums tracking-tight text-ink">
                      SGD {total.toFixed(2)}
                    </dd>
                  </div>
                </dl>

                {nextTierAt && picked.length < 5 && (
                  <p className="mt-4 rounded-[2px] bg-canvas px-4 py-3 text-[12.5px] leading-snug text-ink-500">
                    Add {nextTierAt - picked.length === 0 ? 'one' : nextTierAt - picked.length} more
                    blend to unlock {Math.round(discountFor(nextTierAt) * 100)}% off.
                  </p>
                )}

                <button
                  disabled={picked.length === 0}
                  className="btn-primary group mt-6 w-full disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Add my packet
                  <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </button>

                <p className="mt-4 text-[12px] leading-relaxed text-ink-400">
                  Supplement blends only &mdash; no prescription required. Pause or cancel any time.
                </p>
              </div>
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-ink-500">
              Not sure what to pick?{' '}
              <Link to="/sg/assessment" className="font-medium text-ink link-underline">
                Take the free assessment
              </Link>{' '}
              and we will build it for you.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
