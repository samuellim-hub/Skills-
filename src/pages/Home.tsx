import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { bySlug, categories, pillars, products } from '../data/catalog'
import { socialProof } from '../data/nav'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import TrustBar from '../components/TrustBar'
import ProductCard from '../components/ProductCard'
import Steps from '../components/Steps'
import Reviews from '../components/Reviews'
import { Arrow, Check, Star } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 60])

  return (
    <section ref={ref} className="banner-zest relative overflow-hidden">
      <div className="shell grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="chip-ink">Singapore&rsquo;s discreet men&rsquo;s health clinic</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
            className="display-lg mt-7 text-ink"
          >
            Men&rsquo;s Sexual
            <br />
            Health Clinic
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.18 }}
            className="mt-6 max-w-lg text-[clamp(1rem,1.3vw,1.1875rem)] leading-relaxed text-ink/75"
          >
            Get treatment for ED, PE, low testosterone and prostate concerns. Build your personalised
            improvement plan in five minutes &mdash; no clinic visit required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.28 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link to="/sg/sexual-health#assessment" className="btn-primary group">
              Start free assessment
              <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
            <Link to="/sg/sexual-health/zesttee-ultra-performance-pack" className="btn-ghost">
              Shop supplements
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="flex gap-0.5 text-ink">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="h-[15px] w-[15px]">
                  <Star />
                </span>
              ))}
            </span>
            <span className="text-[13px] font-medium text-ink/70">{socialProof.trustLine}</span>
          </motion.div>
        </div>

        {/* Framed product — the brand's signature black container */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="frame-ink aspect-[4/3.4] overflow-hidden">
            <img
              src="/products/hero-lineup.jpg"
              alt="Zesttee daily packs and monthly box"
              className="h-full w-full object-contain p-6"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
            className="badge-stat absolute -bottom-5 right-5 text-left sm:right-8"
          >
            <div className="text-[22px] font-bold leading-none tracking-tight">
              {socialProof.customers}
            </div>
            <div className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white/70">
              {socialProof.customersLabel}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section id="science" className="bg-canvas py-24 md:py-32">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">The ecosystem</div>
          <h2 className="display-md mt-4">
            Everything men&rsquo;s health needs.
            <br className="hidden sm:block" /> Nothing it doesn&rsquo;t.
          </h2>
          <p className="lede mt-5">
            Medication when you need something now. Supplements for the long game. Testing so you
            stop guessing.
          </p>
        </Reveal>

        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
          {pillars.map((p) => (
            <RevealItem key={p.n}>
              <div className="h-full bg-white p-9 md:p-10">
                <div className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">{p.n}</div>
                <h3 className="mt-5 text-[24px] font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{p.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function CategoryGrid() {
  return (
    <section className="py-24 md:py-32">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="eyebrow">Shop by concern</div>
            <h2 className="display-md mt-4">Start where it matters.</h2>
          </div>
          <Link
            to="/sg/sexual-health/ed"
            className="group inline-flex items-center gap-2 text-[15px] font-medium text-ink"
          >
            View everything
            <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.75, ease: EASE, delay: (i % 3) * 0.08 }}
              className={i === 0 ? 'lg:col-span-2' : ''}
            >
              <Link
                to={`/sg/sexual-health/${c.id}`}
                className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[3px] border border-hair bg-canvas"
              >
                <div
                  className={`relative z-10 flex min-h-[300px] flex-1 flex-col p-7 pr-[34%] sm:p-9 md:min-h-[340px] md:p-10 ${
                    i === 0 ? 'lg:pr-[34%]' : 'lg:pr-[46%]'
                  }`}
                >
                  <h3 className="text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[30px]">
                    {c.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{c.blurb}</p>
                  {c.stat && (
                    <div className="mt-7 flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:gap-2.5">
                      <span className="whitespace-nowrap text-[34px] font-bold leading-none tracking-tightest text-ink">
                        {c.stat.value}
                      </span>
                      <span className="text-[13px] leading-snug text-ink-400 sm:max-w-[150px]">
                        {c.stat.label}
                      </span>
                    </div>
                  )}
                  <span className="mt-auto flex items-center gap-2 pt-9 text-[14.5px] font-medium text-ink">
                    Explore
                    <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </span>
                </div>
                <div
                  className={`pointer-events-none absolute -bottom-2 right-3 z-0 flex w-[30%] items-end justify-end ${
                    i === 0 ? 'h-[70%] lg:h-[76%] lg:w-[30%]' : 'h-[64%] lg:h-[68%] lg:w-[32%]'
                  }`}
                >
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="max-h-full w-auto max-w-full object-contain object-bottom mix-blend-multiply transition-transform duration-[900ms] ease-zest group-hover:scale-[1.06]"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SystemBand() {
  const flagship = bySlug('zesttee-ultra-performance-pack')!
  const facts = [
    { k: '30-day supply', v: 'Each monthly order contains 30 individual daily packets.' },
    { k: '1 packet a day', v: 'One pack, one moment in your morning. That is the whole routine.' },
    { k: 'Synergistic blends', v: 'Every packet is a curated mix of capsules dosed to work together.' },
  ]

  return (
    <section className="bg-canvas py-24 md:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="eyebrow">The Zesttee system</div>
          <h2 className="display-md mt-4">
            Consistency is the
            <br className="hidden sm:block" /> active ingredient.
          </h2>
          <p className="lede mt-5 max-w-lg">
            Most men do not fail because the formula is wrong. They fail because a shelf of bottles
            is a chore. So we pre-dosed everything into one packet a day.
          </p>

          <dl className="mt-10 space-y-6">
            {facts.map((f) => (
              <div key={f.k} className="flex gap-4">
                <span className="mt-1 h-5 w-5 shrink-0 text-zest-600">
                  <Check />
                </span>
                <div>
                  <dt className="text-[15.5px] font-semibold tracking-tight text-ink">{f.k}</dt>
                  <dd className="mt-1 text-[14.5px] leading-relaxed text-ink-500">{f.v}</dd>
                </div>
              </div>
            ))}
          </dl>

          <Link to={`/sg/sexual-health/${flagship.slug}`} className="btn-dark mt-10">
            See the Ultra Performance Pack
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <img
            src="/products/ultra-performance-blends.jpg"
            alt="Ultra Performance Pack with its five capsule blends"
            loading="lazy"
            className="mx-auto w-full max-w-[540px] mix-blend-multiply"
          />
        </Reveal>
      </div>
    </section>
  )
}

function Featured() {
  const featured = ['zesttee-ultra-performance-pack', 'priligy', 'testosterone-pack', 'sildenafil']
    .map((s) => products.find((p) => p.slug === s)!)
    .filter(Boolean)

  return (
    <section className="py-24 md:py-32">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">Best sellers</div>
          <h2 className="display-md mt-4">What most men start with.</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AssessmentCTA() {
  return (
    <section id="assessment" className="py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <div className="banner-zest relative overflow-hidden border-[3px] border-ink px-8 py-14 md:px-14 md:py-16">
            <div className="relative z-10 max-w-xl">
              <span className="chip-ink">Free · Five minutes · Fully online</span>
              <h2 className="display-md mt-6 text-ink">
                Five minutes now.
                <br /> A different year ahead.
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-ink/75">
                Answer a few questions, speak to a Singapore-licensed doctor, and get exactly what
                you need &mdash; nothing you don&rsquo;t.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/sg/sexual-health#assessment" className="btn-primary">
                  Start free assessment
                </Link>
                <a href="https://wa.me/6588899378" className="btn-ghost">
                  WhatsApp us instead
                </a>
              </div>
            </div>
            {/* White plate keeps the pack legible — multiply-blending it onto the
                yellow ground turns the box muddy. */}
            <div className="frame-ink pointer-events-none absolute bottom-12 right-12 hidden w-[38%] max-w-[400px] overflow-hidden p-5 lg:block">
              <img src="/products/welcome-box.jpg" alt="" loading="lazy" className="w-full" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Pillars />
      <CategoryGrid />
      <SystemBand />
      <Featured />
      <Steps />
      <Reviews />
      <AssessmentCTA />
    </>
  )
}
