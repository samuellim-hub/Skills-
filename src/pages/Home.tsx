import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { bySlug, categories, categoryPath, pillars, products, productPath } from '../data/catalog'
import { socialProof } from '../data/nav'
import SmartImage from '../components/SmartImage'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import TrustBar from '../components/TrustBar'
import ProductCard from '../components/ProductCard'
import Reviews from '../components/Reviews'
import { Arrow, Check, Lock, Shield, Star, Truck } from '../components/icons'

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
            <Link to="/sg/assessment" className="btn-primary group">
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

/** Section 1 on the live page: Assess → personalised treatment → ongoing care. */
const howItWorks = [
  {
    n: '1',
    title: 'Assess your ED/PE',
    body: 'Five minutes of questions about your sexual health. Opt into a telehealth consult with a Zesttee doctor if you want medication for immediate improvement.',
  },
  {
    n: '2',
    title: 'Get personalised treatment',
    body: 'Medication, personalised supplements and lifestyle guidance, matched to what your answers actually showed. Order only what you want.',
  },
  {
    n: '3',
    title: 'Get ongoing care',
    body: 'Adjust your plan month to month through telehealth consults with our doctors. No clinic visit, no repeat explanations.',
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">How it works</div>
          <h2 className="display-md mt-4">Three steps. Nothing awkward.</h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
          {howItWorks.map((s) => (
            <RevealItem key={s.n}>
              <div className="h-full bg-white p-9 md:p-10">
                <div className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">{s.n}</div>
                <h3 className="mt-5 text-[23px] font-semibold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{s.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10">
          <Link to="/sg/assessment" className="btn-primary group">
            Start assessment
            <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/** Section 2: your personal treatment options — the three routes into the range. */
const optionLinks = ['/sg/sexual-health/zesttee-ultra-performance-pack', '/sg/sexual-health/sildenafil', '/sg/build-your-own-pack']

function TreatmentOptions() {
  return (
    <section id="options" className="bg-canvas py-20 md:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">Your personal treatment options</div>
          <h2 className="display-md mt-4">An integrated approach to your sexual health.</h2>
          <p className="lede mt-5">
            Medication for immediate improvement. Supplements for the long game. And a pack you build
            yourself when neither shelf quite fits.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <RevealItem key={p.n}>
              <Link
                to={optionLinks[i]}
                className="card-hover group flex h-full flex-col rounded-[3px] border-2 border-ink bg-white p-8 md:p-9"
              >
                <span className="chip-zest self-start">{p.n}</span>
                <h3 className="mt-5 text-[23px] font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-500">{p.body}</p>
                <span className="mt-8 flex items-center gap-2 text-[14.5px] font-medium text-ink">
                  Read more
                  <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

/** Section 3: Our Zesttee Packs For Men — the five daily packs, in the live order. */
const packSlugs = [
  'zesttee-control-pack',
  'zesttee-performance-pack',
  'zesttee-prostate-pack',
  'zesttee-testosterone-pack',
  'zesttee-ultra-performance-pack',
]

function ZestteePacks() {
  const packs = packSlugs.map((s) => products.find((p) => p.slug === s)!).filter(Boolean)

  return (
    <section id="packs" className="py-20 md:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">Our Zesttee packs for men</div>
          <h2 className="display-md mt-4">Daily supplements that heal the natural way.</h2>
          <p className="lede mt-5">
            Proven blends for men&rsquo;s sexual health, pre-dosed into 30 daily packets. Long-lasting
            improvement, one packet at a time &mdash; no prescription needed.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packs.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.14 }}
            className="h-full"
          >
            <Link
              to="/sg/build-your-own-pack"
              className="banner-zest card-hover group flex h-full flex-col justify-between rounded-[3px] border-2 border-ink p-8"
            >
              <div>
                <span className="chip-ink">Build your own</span>
                <h3 className="display-sm mt-6 text-ink">
                  Or build the pack
                  <br /> yourself.
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
                  Pick the blends that match what you are actually working on. We pre-dose them into
                  30 daily packets and knock up to 25% off the more you add.
                </p>
              </div>
              <span className="mt-9 flex items-center gap-2 text-[14.5px] font-semibold text-ink">
                Start building
                <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                  <Arrow />
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CategoryGrid() {
  return (
    <section id="what-we-treat" className="bg-canvas py-20 md:py-28">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="eyebrow">What we treat</div>
            <h2 className="display-md mt-4">Start where it matters.</h2>
          </div>
          <Link
            to="/sg/sitemap"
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
                to={categoryPath(c)}
                className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[3px] border border-hair bg-white"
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
    <section className="py-20 md:py-28">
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

          <Link to={productPath(flagship)} className="btn-dark mt-10">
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

/** Section 4: the easiest way to get ED & PE treatments. */
const easyWins = [
  { Icon: Truck, t: '1-day delivery', b: 'Ordered today, at your door tomorrow across Singapore.' },
  { Icon: Lock, t: 'Discreet packaging', b: 'Plain outer box, neutral billing descriptor, self-pickup available.' },
  { Icon: Check, t: 'Free assessment & consult', b: 'Five minutes online, reviewed by a licensed Singapore doctor at no charge.' },
  { Icon: Shield, t: 'Affordable medications', b: 'Singapore-registered generics from SGD 5.64 per tablet.' },
  { Icon: Check, t: 'Easy payment options', b: 'PayNow, bank transfer, and credit or debit card.' },
  { Icon: Shield, t: 'Proven ED/PE supplements', b: 'Serving over 10,000 customers across 22 years.' },
  { Icon: Lock, t: 'No clinic visit', b: 'Nothing to book, nowhere to sit, nobody to run into.' },
  { Icon: Shield, t: 'Utmost confidentiality', b: 'Your consult stays between you and your doctor. Full stop.' },
]

function EasiestWay() {
  return (
    <section className="banner-zest border-y-2 border-ink py-20 md:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">Our Zesttee experience</div>
          <h2 className="display-md mt-4 text-ink">
            The easiest way to get ED &amp; PE treatment.
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75">
            Evaluated by a doctor from the comfort of home. Affordable medication within one to two
            business days. That is the entire experience.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-[3px] border-2 border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {easyWins.map(({ Icon, t, b }) => (
            <RevealItem key={t}>
              <div className="h-full bg-white p-7">
                <span className="h-6 w-6 text-zest-600">
                  <Icon />
                </span>
                <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-ink">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{b}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

/** Section 5: the two flagship concerns, told as a story rather than a spec. */
function ConcernSpotlight() {
  const spotlights = [
    {
      c: categories.find((x) => x.id === 'ed')!,
      title: 'Discreet ED treatment',
      body: '40% of men by age 40 cannot attain an erection adequate for sex. It is a blood-flow problem with a well-understood fix — and no embarrassing clinic visit attached.',
    },
    {
      c: categories.find((x) => x.id === 'pe')!,
      title: 'Reliable PE treatment',
      body: 'Do you ejaculate before you want to? One in three men do. There is one approved medication for it, and you could be holding it by this time tomorrow.',
    },
  ]

  return (
    <section className="py-20 md:py-28">
      <div className="shell grid gap-6 md:grid-cols-2">
        {spotlights.map((s, i) => (
          <motion.div
            key={s.c.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.75, ease: EASE, delay: i * 0.09 }}
          >
            <Link
              to={categoryPath(s.c)}
              className="card-hover group flex h-full flex-col overflow-hidden rounded-[3px] border-2 border-ink bg-white"
            >
              <span className="block aspect-[16/9] overflow-hidden border-b-2 border-ink bg-canvas">
                <SmartImage
                  remote={s.c.remoteImage}
                  fallback={s.c.image}
                  alt={s.c.name}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-zest group-hover:scale-[1.05]"
                />
              </span>
              <span className="flex flex-1 flex-col p-8 md:p-9">
                <span className="text-[24px] font-semibold tracking-tight text-ink">{s.title}</span>
                <span className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-500">{s.body}</span>
                <span className="mt-8 flex items-center gap-2 text-[14.5px] font-medium text-ink">
                  Read more
                  <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/** Section 7: follow us — the live page's last band before the footer. */
function Social() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-[3px] border-2 border-ink bg-white px-8 py-12 text-center">
            <h2 className="display-sm max-w-xl">
              Follow @zestteehealth on Instagram &amp; Facebook
            </h2>
            <p className="max-w-lg text-[15px] leading-relaxed text-ink-500">
              Straight-talking men&rsquo;s health — what works, what is marketing, and the questions
              men are too embarrassed to type into a search bar.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/sg/community" className="btn-primary">
                Meet the community
              </Link>
              <a href="#" className="btn-ghost">
                Follow on Instagram
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function AssessmentCTA() {
  return (
    <section id="assessment" className="pb-20 md:pb-28">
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
                <Link to="/sg/assessment" className="btn-primary">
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
  useEffect(() => {
    const prev = document.title
    document.title = 'Zesttee: Discreet Men’s Sexual Health Clinic in Singapore'
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content') ?? ''
    meta?.setAttribute(
      'content',
      'Treat ED, premature ejaculation, low testosterone and prostate concerns online in Singapore. Free five-minute assessment, licensed doctor consult, discreet 1–2 day delivery.',
    )
    return () => {
      document.title = prev
      meta?.setAttribute('content', prevDesc)
    }
  }, [])

  return (
    <>
      <Hero />
      <TrustBar />
      <HowItWorks />
      <TreatmentOptions />
      <ZestteePacks />
      <CategoryGrid />
      <SystemBand />
      <EasiestWay />
      <ConcernSpotlight />
      <Reviews />
      <Social />
      <AssessmentCTA />
    </>
  )
}
