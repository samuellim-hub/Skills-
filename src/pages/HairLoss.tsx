import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { byCategory, getCategory, productPath } from '../data/catalog'
import { medicationsIn, medicationPath } from '../data/medications'
import SmartImage from '../components/SmartImage'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import Accordion from '../components/Accordion'
import TrustBar from '../components/TrustBar'
import { Arrow, Check, Flask, Shield } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

/** Straight from the live page — the numbers that make the case for starting now. */
const facts = [
  { value: '40%', label: 'have hair loss by age 35' },
  { value: '70%', label: 'have hair loss by age 80' },
  { value: '42%', label: 'experience significant hair loss' },
  { value: '95%', label: 'is caused by androgenetic alopecia' },
]

const steps = [
  {
    n: '1',
    title: 'Assess your hair loss',
    body: 'Five minutes online tells us how far it has progressed and whether Singapore-registered medication is suitable for you.',
  },
  {
    n: '2',
    title: 'Get personalised treatment',
    body: 'Prescription tablets, over-the-counter minoxidil, a daily follicle pack — or all three. You choose what you order.',
  },
  {
    n: '3',
    title: 'Enjoy ongoing care',
    body: 'Photograph your progress each month and adjust with your doctor over telehealth. No clinic visit, ever.',
  },
]

const options = [
  {
    n: '1',
    title: 'Supplements',
    body: 'An evidence-based daily pack that supports follicle strength, thickness and scalp health — the groundwork that makes everything else work harder.',
    to: '/sg/hair-loss/zesttee-hair-pack',
    cta: 'See the Hair Growth Pack',
  },
  {
    n: '2',
    title: 'Medication + spray',
    body: 'Finasteride blocks the hormone shrinking your follicles. Minoxidil feeds and widens what is left. Together they outperform either alone.',
    to: '/sg/hair-loss/finasteride',
    cta: 'See finasteride',
  },
  {
    n: '3',
    title: 'Doctor-led care',
    body: 'A licensed Singapore doctor reviews your assessment, sets the plan and stays with you as it changes. Every consult is included.',
    to: '/sg/assessment',
    cta: 'Start free assessment',
  },
]

const timeline = [
  {
    period: '1–2 months',
    title: 'Save it',
    body: 'Expect no visible change yet. Some men shed more fine hairs than usual in this window — it is temporary, normal, and a sign the cycle is resetting.',
  },
  {
    period: '3–6 months',
    title: 'Regrow it',
    body: 'Hair loss has usually slowed, stopped, or in some cases begun to reverse. This is where the photograph you took on day one starts to earn its keep.',
  },
  {
    period: '6 months+',
    title: 'Keep it',
    body: 'The fuller picture arrives around twelve months. What you have gained is maintained by staying on treatment — stop, and the clock restarts.',
  },
]

const faqs = [
  {
    q: 'What causes male hair loss?',
    a: 'Around 95% of male hair loss is androgenetic alopecia — male pattern baldness. Dihydrotestosterone (DHT) progressively shrinks genetically susceptible follicles until they stop producing visible hair. It is hormonal and hereditary, not a hygiene or stress problem.',
  },
  {
    q: 'How early should I start treatment?',
    a: 'As early as you notice it. Treatment is far better at protecting follicles that are still alive than at reviving ones that have closed. Every month you wait is hair you are choosing not to keep.',
  },
  {
    q: 'Should I use finasteride, minoxidil, or both?',
    a: 'Both, if you can. They act on completely different mechanisms — finasteride removes the hormonal attack, minoxidil improves blood supply and extends the growth phase. Studies consistently show the combination preserves hair better than either treatment alone.',
  },
  {
    q: 'How long until I see results?',
    a: 'Expect little change in the first two months, a noticeable slowdown or reversal between months three and six, and the fullest picture at around twelve months. Take a photo before you start — your own memory is a poor judge of your hairline.',
  },
  {
    q: 'What happens if I stop treatment?',
    a: 'Hair maintained by treatment depends on continued treatment. Stopping typically returns you to your original trajectory within three to six months, and the hair gained during treatment is lost.',
  },
  {
    q: 'Do I need a prescription?',
    a: 'For finasteride, yes — the free five-minute assessment goes to a licensed Singapore doctor. Minoxidil spray and the Hair Growth Pack are available over the counter with no consult needed.',
  },
]

export default function HairLoss() {
  const category = getCategory('hair')!
  const meds = medicationsIn('hair-loss')
  const packs = byCategory('hair').filter((p) => p.slug === 'zesttee-hair-pack')

  useEffect(() => {
    const prev = document.title
    document.title = 'Men’s Hair Loss Treatment in Singapore — Finasteride & Minoxidil | Zesttee'
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content') ?? ''
    meta?.setAttribute(
      'content',
      'Treat male pattern hair loss online in Singapore. Finasteride from SGD 1.50 per tablet, minoxidil 5% spray SGD 75, and a daily Hair Growth Pack. Free doctor consult, discreet delivery.',
    )
    return () => {
      document.title = prev
      meta?.setAttribute('content', prevDesc)
    }
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="banner-zest border-b-2 border-ink">
        <div className="shell grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="chip-ink">Men&rsquo;s hair loss</span>
            <h1 className="display-lg mt-6 whitespace-pre-line text-ink">{category.headline}</h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75">{category.sub}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/sg/assessment" className="btn-primary group">
                Start free assessment
                <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                  <Arrow />
                </span>
              </Link>
              <Link to="/sg/hair-loss/finasteride" className="btn-ghost">
                Shop treatments
              </Link>
            </div>

            <div className="mt-9">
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
              <SmartImage
                remote={category.remoteImage}
                fallback={category.image}
                alt="Zesttee men's hair loss treatment"
                loading="eager"
                className="h-full w-full object-cover"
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

      {/* How it works */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">How it works</div>
            <h2 className="display-md mt-3">Three steps. No clinic visit.</h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
            {steps.map((s) => (
              <RevealItem key={s.n}>
                <div className="h-full bg-white p-8 md:p-10">
                  <div className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">{s.n}</div>
                  <h3 className="mt-5 text-[21px] font-semibold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <Link to="/sg/assessment" className="btn-primary group">
              Start free assessment
              <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Treatment options */}
      <section className="bg-canvas py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">Your personal treatment options</div>
            <h2 className="display-md mt-3">An integrated approach to your hair health.</h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {options.map((o) => (
              <RevealItem key={o.n}>
                <div className="flex h-full flex-col rounded-[3px] border-2 border-ink bg-white p-8">
                  <span className="chip-zest self-start">{o.n}</span>
                  <h3 className="mt-5 text-[21px] font-semibold tracking-tight text-ink">{o.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-500">{o.body}</p>
                  <Link
                    to={o.to}
                    className="mt-7 text-[14.5px] font-medium text-ink link-underline self-start"
                  >
                    {o.cta}
                  </Link>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* What is hair loss + facts */}
      <section className="py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal>
            <h2 className="display-md">What is male hair loss?</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-600">
              Ninety-five per cent of it is androgenetic alopecia &mdash; male pattern baldness. A
              hormone called DHT binds to genetically susceptible follicles and miniaturises them
              round after round, until the hair they produce is too fine to see and then stops
              entirely.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-600">
              It is hereditary and hormonal. Nothing you did caused it and no shampoo will reverse
              it. What does work is removing the hormonal signal and feeding what is still there
              &mdash; which is exactly what finasteride and minoxidil do.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[3px] bg-hair">
              {facts.map((f) => (
                <div key={f.value} className="bg-white p-7">
                  <div className="text-[34px] font-bold leading-none tracking-tightest text-ink">
                    {f.value}
                  </div>
                  <div className="mt-3 text-[13.5px] leading-snug text-ink-500">{f.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Effective treatments */}
      <section className="bg-canvas py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <div className="eyebrow">Effective treatments</div>
            <h2 className="display-md mt-3">Two mechanisms beat one.</h2>
            <p className="lede mt-5">
              The two most effective hair loss treatments are topical minoxidil and finasteride
              tablets. Studies show that using both preserves hair better than using either one
              alone &mdash; because they solve different halves of the same problem.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {meds.map((m, i) => (
              <motion.div
                key={m.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.07 }}
                className="group h-full"
              >
                <Link
                  to={medicationPath(m)}
                  className="card-hover flex h-full flex-col overflow-hidden rounded-[3px] border-2 border-ink bg-white"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden border-b-2 border-ink bg-white">
                    <span className="chip-zest absolute left-4 top-4 z-10">
                      {m.rx ? 'Prescription' : 'No prescription'}
                    </span>
                    <SmartImage
                      remote={m.remoteImage}
                      fallback={m.image}
                      alt={m.short}
                      className="h-full w-full object-contain p-7 transition-transform duration-[900ms] ease-zest group-hover:scale-[1.07]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="text-[19px] font-semibold tracking-tight text-ink">{m.short}</span>
                    <span className="mt-0.5 text-[13px] text-ink-400">{m.generic}</span>
                    <span className="mt-2.5 text-[14px] leading-relaxed text-ink-500">
                      {m.efficacy.value} {m.efficacy.label}
                    </span>
                    <span className="mt-auto flex items-end justify-between pt-7">
                      <span>
                        <span className="text-[19px] font-semibold tracking-tight text-ink">
                          From SGD {Math.min(...m.tiers.map((t) => t.perUnit)).toFixed(2)}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-400">per {m.unit}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas p-2 text-ink transition-all duration-500 ease-zest group-hover:bg-zest">
                        <Arrow />
                      </span>
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}

            {packs.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.7, ease: EASE, delay: (i + 2) * 0.07 }}
                className="group h-full"
              >
                <Link
                  to={productPath(p)}
                  className="card-hover flex h-full flex-col overflow-hidden rounded-[3px] border-2 border-ink bg-white"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden border-b-2 border-ink bg-white">
                    <span className="chip-zest absolute left-4 top-4 z-10">Supplement pack</span>
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-contain p-7 transition-transform duration-[900ms] ease-zest group-hover:scale-[1.07]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="text-[19px] font-semibold tracking-tight text-ink">{p.name}</span>
                    <span className="mt-2.5 text-[14px] leading-relaxed text-ink-500">{p.tagline}</span>
                    <span className="mt-auto flex items-end justify-between pt-7">
                      <span>
                        <span className="text-[19px] font-semibold tracking-tight text-ink">
                          SGD 98
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-400">per month</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas p-2 text-ink transition-all duration-500 ease-zest group-hover:bg-zest">
                        <Arrow />
                      </span>
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">What to expect with treatment</div>
            <h2 className="display-md mt-3">A year, honestly described.</h2>
          </Reveal>
          <RevealGroup className="mt-12 divide-y divide-hair border-y border-hair">
            {timeline.map((t) => (
              <RevealItem key={t.period}>
                <div className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-10">
                  <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-zest-600">
                    {t.period}
                  </div>
                  <div>
                    <h3 className="text-[21px] font-semibold tracking-tight text-ink">{t.title}</h3>
                    <p className="mt-2.5 max-w-2xl text-[15.5px] leading-relaxed text-ink-500">
                      {t.body}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Why Zesttee */}
      <section className="bg-canvas py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">Our Zesttee experience</div>
            <h2 className="display-md mt-3">The easiest way to get hair loss treatment.</h2>
            <p className="lede mt-5">
              Evaluated by a doctor from your sofa. Affordable, Singapore-registered medication at
              your door within two business days. No clinic, no waiting room, no explaining yourself
              at a counter.
            </p>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[3px] bg-hair sm:grid-cols-2 lg:grid-cols-3">
            {[
              { Icon: Shield, t: 'Utmost confidentiality', b: 'Plain packaging and a neutral billing descriptor. Nobody needs to know.' },
              { Icon: Check, t: 'Free assessment & consult', b: 'Five minutes online, reviewed by a licensed Singapore doctor at no charge.' },
              { Icon: Flask, t: 'Proven, registered medication', b: 'Finasteride and minoxidil — the two treatments with the strongest evidence behind them.' },
            ].map(({ Icon, t, b }) => (
              <RevealItem key={t}>
                <div className="h-full bg-white p-8">
                  <span className="h-6 w-6 text-zest-600">
                    <Icon />
                  </span>
                  <h3 className="mt-5 text-[18px] font-semibold tracking-tight text-ink">{t}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-500">{b}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <div className="eyebrow">FAQ</div>
            <h2 className="display-md mt-3">Hair loss, answered.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion rows={faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="banner-zest border-y-2 border-ink">
        <div className="shell py-14 text-center md:py-20">
          <h2 className="display-md mx-auto max-w-2xl text-ink">
            The best time to start was five years ago. The second best is now.
          </h2>
          <Link to="/sg/assessment" className="btn-primary group mt-9">
            Start your free assessment
            <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    </>
  )
}
