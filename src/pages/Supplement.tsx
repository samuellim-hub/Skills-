import { useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { caution, supplementBySlug, supplements } from '../data/supplements'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import Accordion from '../components/Accordion'
import TrustBar from '../components/TrustBar'
import { Arrow, Check, Flask, Shield } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * One template, every blend. Section order mirrors the live supplement page:
 * price → how it works → safety → benefits → research → ingredients → caution.
 */
export default function Supplement({ slug }: { slug: string }) {
  const s = supplementBySlug(slug)

  // Answer-engine surfaces read the title and description, so keep them per-blend.
  useEffect(() => {
    if (!s) return
    const prev = document.title
    document.title = `${s.name} — ${s.promise} | Zesttee`
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content') ?? ''
    meta?.setAttribute('content', `${s.name}: ${s.promise} ${s.howItWorks}`)
    return () => {
      document.title = prev
      meta?.setAttribute('content', prevDesc)
    }
  }, [s])

  if (!s) return <Navigate to="/" replace />

  const others = supplements.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <>
      <div className="shell py-5 text-[13px] text-ink-400">
        <Link to="/" className="transition-colors hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/sg/build-your-own-pack" className="transition-colors hover:text-ink">Supplements</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{s.name}</span>
      </div>

      {/* Hero */}
      <section className="banner-zest border-b-2 border-ink">
        <div className="shell grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="chip-ink">Single blend · No prescription needed</span>
            <h1 className="display-lg mt-6 text-ink">{s.name}</h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75">{s.promise}</p>

            <div className="mt-8 flex items-baseline gap-3">
              <span className="text-[40px] font-bold leading-none tracking-tightest text-ink">
                SGD {s.pricePerMonth}
              </span>
              <span className="text-[15px] text-ink/60">/mth</span>
              <span className="text-[14px] text-ink/50">· SGD {s.pricePerDay.toFixed(2)}/day</span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="btn-primary group">
                Add to cart
                <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                  <Arrow />
                </span>
              </button>
              <Link to="/sg/build-your-own-pack" className="btn-ghost">
                Add to a pack
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {s.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-[2px] border border-ink/25 bg-white/50 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/70"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="frame-ink aspect-square overflow-hidden">
              <img src={s.image} alt={s.name} className="h-full w-full object-contain p-8" />
            </div>
            <div className="badge-stat absolute -bottom-5 right-5 text-left sm:right-8">
              <div className="text-[22px] font-bold leading-none tracking-tight">
                ${s.pricePerDay.toFixed(2)}
              </div>
              <div className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/70">
                per day
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="eyebrow">How {s.name} works</div>
            <h2 className="display-md mt-3">The mechanism, plainly.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[18px] leading-relaxed text-ink-600">{s.howItWorks}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {s.keyActives.map((a) => (
                <span
                  key={a}
                  className="rounded-[2px] border-2 border-ink bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink"
                >
                  {a}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-canvas py-16 md:py-20">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">The benefits</div>
            <h2 className="display-md mt-3">What it actually does for you.</h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
            {s.benefits.map((b, i) => (
              <RevealItem key={b}>
                <div className="flex h-full flex-col bg-white p-8 md:p-9">
                  <span className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-4 flex gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 text-ink">
                      <Check />
                    </span>
                    <span className="text-[18px] font-semibold leading-snug tracking-tight text-ink">
                      {b}
                    </span>
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Research */}
      <section className="py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <div className="rounded-[3px] border-2 border-ink bg-white p-8 md:p-12">
              <div className="flex items-center gap-3">
                <span className="h-6 w-6 text-zest-600">
                  <Flask />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
                  What research says
                </span>
              </div>
              <p className="mt-6 max-w-3xl text-[19px] leading-relaxed text-ink">{s.research}</p>
              <button className="btn-ghost btn-sm mt-8">See studies</button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Concerns it maps to — internal linking for search */}
      <section className="pb-16 md:pb-20">
        <div className="shell">
          <Reveal>
            <div className="eyebrow">Related areas of concern</div>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.concerns.map((c) => (
                <span
                  key={c}
                  className="rounded-[2px] bg-canvas px-4 py-2 text-[13.5px] font-medium text-ink-600"
                >
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ — question-shaped for answer engines */}
      <section className="pb-16 md:pb-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal>
            <div className="eyebrow">Questions</div>
            <h2 className="display-md mt-3">{s.name}, answered.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Accordion rows={s.faqs.map((f) => ({ q: f.q, a: f.a }))} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* Ingredients + caution */}
      <section className="bg-canvas py-16 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="eyebrow">Other ingredients</div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-600">{s.otherIngredients}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex gap-4 rounded-[3px] border-2 border-ink bg-white p-6">
              <span className="mt-0.5 h-6 w-6 shrink-0 text-ink">
                <Shield />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold tracking-tight text-ink">Caution</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{caution}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="py-16 md:py-20">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-md">Works well with</h2>
            <Link to="/sg/build-your-own-pack" className="text-[15px] font-medium text-ink link-underline">
              Build your own pack
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {others.map((o, i) => (
              <motion.div
                key={o.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: EASE, delay: i * 0.07 }}
              >
                <Link
                  to={`/sg/supplements/${o.slug}`}
                  className="card-hover group flex h-full flex-col overflow-hidden rounded-[3px] border border-hair bg-white"
                >
                  <span className="block aspect-[4/3] overflow-hidden bg-canvas">
                    <img
                      src={o.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain p-6 transition-transform duration-[900ms] ease-zest group-hover:scale-[1.07]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="text-[17px] font-semibold tracking-tight text-ink">{o.name}</span>
                    <span className="mt-2 text-[14px] leading-snug text-ink-500">{o.promise}</span>
                    <span className="mt-auto pt-6 text-[15px] font-semibold text-ink">
                      SGD {o.pricePerMonth}
                      <span className="font-normal text-ink-400"> /mth</span>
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
    </>
  )
}
