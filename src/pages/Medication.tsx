import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  medicationBySlug,
  medications,
  medicationPath,
  rxSteps,
  type Medication as TMedication,
} from '../data/medications'
import SmartImage from '../components/SmartImage'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import Accordion from '../components/Accordion'
import TrustBar from '../components/TrustBar'
import { Arrow, Check, Flask, Lock, Shield, Truck } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

const plural = (unit: string, n: number) => (n === 1 ? unit : `${unit}s`)

/**
 * The direct-to-cart checkout panel: pick a strength, pick a quantity, add to
 * cart. This is the whole point of a medication page — it sits above the fold
 * on every one of them, exactly as it does on the live Priligy page.
 */
function CheckoutPanel({ med }: { med: TMedication }) {
  const [strength, setStrength] = useState(0)
  const [tier, setTier] = useState(() => {
    const popular = med.tiers.findIndex((t) => t.badge === 'Most popular')
    return popular >= 0 ? popular : 0
  })

  const chosen = med.tiers[tier]
  const chosenStrength = med.strengths[strength]

  return (
    <div className="rounded-[3px] border-2 border-ink bg-white">
      <div className="border-b-2 border-ink bg-zest-banner px-6 py-5">
        <h2 className="text-[17px] font-semibold tracking-tight text-ink">
          {med.rx ? 'Choose your prescription' : 'Choose your order'}
        </h2>
        <p className="mt-1 text-[13px] text-ink/70">
          {med.rx
            ? 'Select a dose and quantity — a doctor confirms it before anything ships.'
            : 'No prescription needed. Ships in 1–2 business days.'}
        </p>
      </div>

      <div className="px-6 py-6">
        {med.strengths.length > 1 && (
          <>
            <div className="eyebrow">Which strength would you prefer?</div>
            <div className="mt-4 grid gap-2.5" style={{ gridTemplateColumns: `repeat(${med.strengths.length}, minmax(0, 1fr))` }}>
              {med.strengths.map((s, i) => {
                const on = i === strength
                return (
                  <button
                    key={s.dose}
                    onClick={() => setStrength(i)}
                    aria-pressed={on}
                    className={`rounded-[3px] border-2 px-3 py-3.5 text-center transition-all duration-300 ease-zest ${
                      on ? 'border-ink bg-zest-banner' : 'border-hair bg-white hover:border-ink/40'
                    }`}
                  >
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-400">
                      {s.label}
                    </span>
                    <span className="mt-1 block text-[17px] font-bold tracking-tight text-ink">
                      {s.dose}
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        )}
        {chosenStrength.note && (
          <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">{chosenStrength.note}</p>
        )}

        <div className={`eyebrow ${med.strengths.length > 1 || chosenStrength.note ? 'mt-8' : ''}`}>
          How many would you like?
        </div>
        <div className="mt-4 space-y-2.5">
          {med.tiers.map((t, i) => {
            const on = i === tier
            return (
              <button
                key={t.qty}
                onClick={() => setTier(i)}
                aria-pressed={on}
                className={`flex w-full items-center gap-4 rounded-[3px] border-2 p-4 text-left transition-all duration-300 ease-zest ${
                  on ? 'border-ink bg-zest-banner' : 'border-hair bg-white hover:border-ink/40'
                }`}
              >
                <span
                  className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    on ? 'border-ink bg-ink' : 'border-hair bg-white'
                  }`}
                >
                  {on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[15px] font-semibold tracking-tight text-ink">
                      {t.qty} {plural(med.unit, t.qty)}
                    </span>
                    {t.badge && <span className="chip-zest">{t.badge}</span>}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-ink-500">
                    SGD {t.perUnit.toFixed(2)} per {med.unit}
                  </span>
                </span>
                <span className="shrink-0 text-[16px] font-semibold tabular-nums tracking-tight text-ink">
                  SGD {t.total.toFixed(2)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex items-baseline justify-between border-t-2 border-ink pt-5">
          <span className="text-[14px] text-ink-500">
            {chosen.qty} × {chosenStrength.dose}
          </span>
          <span className="text-[26px] font-bold tabular-nums tracking-tightest text-ink">
            SGD {chosen.total.toFixed(2)}
          </span>
        </div>

        <button className="btn-primary group mt-5 w-full">
          Add to cart
          <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
            <Arrow />
          </span>
        </button>

        <p className="mt-4 text-[12px] leading-relaxed text-ink-400">
          {med.rx
            ? 'Prescription medication. You will complete a short assessment at checkout; a licensed Singapore doctor reviews it before anything is dispensed.'
            : 'Over-the-counter medication. No assessment required, though a free consult is available if you want one.'}
        </p>
      </div>
    </div>
  )
}

const trustRow = [
  { Icon: Lock, label: 'Plain, unbranded packaging' },
  { Icon: Truck, label: '1–2 business day delivery' },
  { Icon: Shield, label: 'Singapore-registered' },
  { Icon: Flask, label: 'Doctor-reviewed' },
]

export default function Medication({ slug }: { slug: string }) {
  const med = medicationBySlug(slug)

  useEffect(() => {
    if (!med) return
    const prevTitle = document.title
    document.title = med.seoTitle
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content') ?? ''
    meta?.setAttribute('content', med.seoDescription)
    return () => {
      document.title = prevTitle
      meta?.setAttribute('content', prevDesc)
    }
  }, [med])

  const related = useMemo(
    () => (med ? medications.filter((m) => m.section === med.section && m.slug !== med.slug).slice(0, 3) : []),
    [med],
  )

  if (!med) return <Navigate to="/" replace />

  const sectionLabel = med.section === 'hair-loss' ? 'Men’s Hair Loss' : 'Men’s Sexual Health'
  const sectionTo = med.section === 'hair-loss' ? '/sg/hair-loss' : '/sg/sexual-health'

  return (
    <>
      <div className="shell py-5 text-[13px] text-ink-400">
        <Link to="/" className="transition-colors hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link to={sectionTo} className="transition-colors hover:text-ink">{sectionLabel}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{med.short}</span>
      </div>

      {/* Buy block */}
      <section className="banner-zest border-b-2 border-ink">
        <div className="shell grid gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="chip-ink">
              {med.rx ? 'Prescription medication' : 'Over the counter'}
            </span>
            <h1 className="display-lg mt-6 text-ink">{med.buyTitle}</h1>
            <p className="mt-3 text-[19px] font-semibold tracking-tight text-ink/80">
              {med.productTitle}
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/75">{med.promise}</p>

            {med.registered && (
              <p className="mt-5 flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/70">
                <span className="mt-0.5 h-4 w-4 shrink-0 text-ink">
                  <Shield />
                </span>
                <span>
                  <strong className="font-semibold text-ink">Singapore registered</strong> to ensure
                  your safety and effectiveness.
                </span>
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="badge-stat text-left">
                <div className="text-[22px] font-bold leading-none tracking-tight">
                  {med.efficacy.value}
                </div>
                <div className="mt-1.5 max-w-[190px] text-[9.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/70">
                  {med.efficacy.label}
                </div>
              </div>
              <div className="flex flex-col justify-center gap-2 rounded-[2px] border border-ink/25 bg-white/50 px-5 py-3">
                <span className="text-[12.5px] text-ink/70">
                  <strong className="font-semibold text-ink">Onset</strong> · {med.onset}
                </span>
                <span className="text-[12.5px] text-ink/70">
                  <strong className="font-semibold text-ink">Lasts</strong> · {med.duration}
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
              className="mt-10 max-w-[380px]"
            >
              <div className="frame-ink aspect-[4/3] overflow-hidden">
                <SmartImage
                  remote={med.remoteImage}
                  fallback={med.image}
                  alt={med.productTitle}
                  loading="eager"
                  className="h-full w-full object-contain p-6"
                />
              </div>
            </motion.div>
          </div>

          <div className="lg:sticky lg:top-[76px] lg:self-start">
            <CheckoutPanel med={med} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 md:py-20">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">How it works</div>
            <h2 className="display-md mt-3">Three steps. No clinic visit.</h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
            {rxSteps.map((s) => (
              <RevealItem key={s.n}>
                <div className="h-full bg-white p-8 md:p-9">
                  <div className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">
                    {s.n}
                  </div>
                  <h3 className="mt-5 text-[20px] font-semibold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* What / how */}
      <section className="bg-canvas py-16 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="display-md">What is {med.short}?</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-600">{med.what}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-md">How does {med.short} work?</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-600">{med.how}</p>
          </Reveal>
        </div>
      </section>

      {/* Suitability + how to take */}
      <section className="py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="h-full rounded-[3px] border-2 border-ink bg-white p-8 md:p-9">
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 text-ink">
                  <Shield />
                </span>
                <h2 className="text-[21px] font-semibold tracking-tight text-ink">
                  Who can &amp; can&rsquo;t take {med.short}?
                </h2>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-600">
                Most adult men can take {med.short}. It is <strong className="font-semibold text-ink">not</strong>{' '}
                suitable for:
              </p>
              <ul className="mt-5 space-y-3">
                {med.notFor.map((n) => (
                  <li key={n} className="flex gap-3">
                    <span className="mt-2 h-1 w-3 shrink-0 bg-ink" />
                    <span className="text-[14.5px] leading-relaxed text-ink-600">{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-[3px] border-2 border-ink bg-white p-8 md:p-9">
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 text-ink">
                  <Check />
                </span>
                <h2 className="text-[21px] font-semibold tracking-tight text-ink">
                  How to take {med.short}
                </h2>
              </div>
              <ol className="mt-6 space-y-4">
                {med.howToTake.map((h, i) => (
                  <li key={h} className="flex gap-4">
                    <span className="w-5 shrink-0 text-[13px] font-semibold tabular-nums text-zest-600">
                      {i + 1}.
                    </span>
                    <span className="text-[14.5px] leading-relaxed text-ink-600">{h}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 border-t border-hair pt-6">
                <h3 className="text-[15px] font-semibold tracking-tight text-ink">
                  What are the side effects?
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-500">{med.sideEffects}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust row */}
      <section className="pb-16">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-5 border-y border-hair py-8 md:grid-cols-4">
          {trustRow.map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="h-4 w-4 shrink-0 text-zest-600">
                <Icon />
              </span>
              <span className="text-[13px] text-ink-500">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ — question-shaped for answer engines */}
      <section className="pb-16 md:pb-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <div className="eyebrow">FAQ on {med.short}</div>
            <h2 className="display-md mt-3">{med.short}, answered.</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-500">
              Still unsure? Every order includes a consult with a licensed Singapore doctor who can
              answer anything not covered here.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion rows={med.faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* Cross-sell */}
      {related.length > 0 && (
        <section className="bg-canvas py-16 md:py-20">
          <div className="shell">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <div className="eyebrow">The Zesttee approach</div>
                <h2 className="display-md mt-3">Other options worth knowing about.</h2>
              </div>
              <Link to={sectionTo} className="text-[15px] font-medium text-ink link-underline">
                All {sectionLabel}
              </Link>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {related.map((r, i) => (
                <motion.div
                  key={r.slug}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: EASE, delay: i * 0.07 }}
                >
                  <Link
                    to={medicationPath(r)}
                    className="card-hover group flex h-full flex-col overflow-hidden rounded-[3px] border border-hair bg-white"
                  >
                    <span className="block aspect-[4/3] overflow-hidden bg-white">
                      <SmartImage
                        remote={r.remoteImage}
                        fallback={r.image}
                        alt={r.short}
                        className="h-full w-full object-contain p-6 transition-transform duration-[900ms] ease-zest group-hover:scale-[1.07]"
                      />
                    </span>
                    <span className="flex flex-1 flex-col p-6">
                      <span className="text-[17px] font-semibold tracking-tight text-ink">{r.short}</span>
                      {r.generic && (
                        <span className="mt-0.5 text-[13px] text-ink-400">{r.generic}</span>
                      )}
                      <span className="mt-auto pt-6 text-[15px] font-semibold text-ink">
                        From SGD {Math.min(...r.tiers.map((t) => t.perUnit)).toFixed(2)}
                        <span className="font-normal text-ink-400"> per {r.unit}</span>
                      </span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-14">
              <TrustBar compact />
            </div>
          </div>
        </section>
      )}
    </>
  )
}
