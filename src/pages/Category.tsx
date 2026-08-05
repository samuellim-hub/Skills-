import { useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { byCategory, getCategory, type Product } from '../data/catalog'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import ProductCard from '../components/ProductCard'
import Accordion from '../components/Accordion'
import TrustBar from '../components/TrustBar'
import { Flask, Stethoscope, Truck } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

type Filter = 'all' | 'medication' | 'packs' | 'topical'

const filterOf = (p: Product): Exclude<Filter, 'all'> => {
  if (p.price.kind === 'per-tablet' || p.price.kind === 'at-consult') return 'medication'
  if (p.slug === 'control-spray' || p.slug === 'control-wipes') return 'topical'
  return 'packs'
}

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'medication', label: 'Medication' },
  { id: 'packs', label: 'Daily packs' },
  { id: 'topical', label: 'Topical' },
]

const advantages = [
  {
    Icon: Stethoscope,
    title: 'Free online assessment',
    body: 'Quick, simple and confidential. A licensed Singapore doctor reviews every answer.',
  },
  {
    Icon: Flask,
    title: 'Singapore-registered meds',
    body: 'Safe, reliable and clinically approved. No grey-market imports, ever.',
  },
  {
    Icon: Truck,
    title: 'Discreet 1-day delivery',
    body: 'Private packaging with nothing on the label. Delivered straight to you.',
  },
]

const faqs = [
  {
    q: 'Do I need a prescription?',
    a: 'For medication, yes — and getting one takes about five minutes. Complete the free online assessment and a licensed Singapore doctor reviews it, usually the same day. Daily supplement packs need no prescription.',
  },
  {
    q: 'Will anyone know what I ordered?',
    a: 'No. Everything ships in plain packaging with no branding, no product names and nothing on the label that hints at the contents. The billing descriptor is equally neutral.',
  },
  {
    q: 'How fast will it arrive?',
    a: 'Discreet delivery lands within 1–2 business days across Singapore once your consult is complete.',
  },
  {
    q: 'How do I know which one is right for me?',
    a: 'That is exactly what the consult is for. Tell the doctor what you are experiencing and they will match you to the option that fits — including telling you if you do not need medication at all.',
  },
  {
    q: 'Is it safe to take with other medication?',
    a: 'It depends on what you are taking. Nitrates in particular are not compatible with ED medication. Declare everything during your assessment and the doctor will flag any interaction before anything is dispensed.',
  },
]

export default function Category({ slug }: { slug: string }) {
  const category = getCategory(slug)
  const [filter, setFilter] = useState<Filter>('all')

  const items = useMemo(() => (category ? byCategory(category.id) : []), [category])
  const visible = useMemo(
    () => (filter === 'all' ? items : items.filter((p) => filterOf(p) === filter)),
    [items, filter],
  )

  const available = useMemo(
    () => new Set<Filter>(['all', ...items.map(filterOf)]),
    [items],
  )

  if (!category) return <Navigate to="/" replace />

  return (
    <>
      {/* Breadcrumb */}
      <div>
        <div className="shell py-5 text-[13px] text-ink-400">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/sg/sexual-health" className="transition-colors hover:text-ink">
            Sexual Health
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{category.name}</span>
        </div>
      </div>

      {/* Category hero */}
      <section className="banner-zest">
        <div className="shell grid items-center gap-12 py-14 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className="chip-ink">{category.name}</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.06 }}
              className="display-lg mt-6 whitespace-pre-line text-ink"
            >
              {category.headline}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.16 }}
              className="mt-6 max-w-lg text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-ink/75"
            >
              {category.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.28 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link to="/sg/assessment" className="btn-primary">
                Start free assessment
              </Link>
              <a href="https://wa.me/6588899378" className="btn-ghost">
                Ask a doctor
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.36 }}
              className="mt-9"
            >
              <TrustBar compact onBanner />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[500px]"
          >
            <div className="frame-ink aspect-[4/3.2] overflow-hidden">
              <SmartImage
                remote={category.remoteImage}
                fallback={category.image}
                alt={category.name}
                loading="eager"
                className={`h-full w-full ${
                  category.remoteImage ? 'object-cover' : 'object-contain p-7'
                }`}
              />
            </div>
            {category.stat && (
              <div className="badge-stat absolute -bottom-5 right-5 max-w-[210px] text-left sm:right-8">
                <div className="text-[22px] font-bold leading-none tracking-tight">
                  {category.stat.value}
                </div>
                <div className="mt-1.5 text-[9.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/70">
                  {category.stat.label}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <div className="sticky top-[60px] z-30 border-b border-hair bg-white/85 backdrop-blur-xl">
        <div className="shell flex items-center justify-between gap-6 py-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {filters
              .filter((f) => available.has(f.id))
              .map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-300 ease-zest ${
                    filter === f.id
                      ? 'bg-ink text-white'
                      : 'border border-hair text-ink-600 hover:border-ink/25 hover:text-ink'
                  }`}
                >
                  {f.label}
                </button>
              ))}
          </div>
          <span className="hidden shrink-0 text-[13px] text-ink-400 sm:block">
            {visible.length} {visible.length === 1 ? 'product' : 'products'}
          </span>
        </div>
      </div>

      {/* Grid */}
      <section className="py-16 md:py-20">
        <div className="shell">
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Advantage */}
      <section className="bg-canvas py-24 md:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">The Zesttee advantage</div>
            <h2 className="display-md mt-4">Built to remove every excuse.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
            {advantages.map(({ Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
                className="h-full bg-white p-9 md:p-10"
              >
                <span className="block h-7 w-7 text-zest-600">
                  <Icon />
                </span>
                <h3 className="mt-6 text-[19px] font-semibold tracking-tight text-ink">{title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-500">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="eyebrow">Questions</div>
            <h2 className="display-md mt-4">Asked quietly, answered plainly.</h2>
            <p className="lede mt-5">
              Still unsure? Message us on WhatsApp &mdash; a real person replies.
            </p>
            <a href="https://wa.me/6588899378" className="btn-ghost mt-8">
              WhatsApp 8889-ZEST
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion rows={faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
