import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { reviews } from '../data/catalog'
import { contact, socialProof } from '../data/nav'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import TrustBar from '../components/TrustBar'
import { Arrow, Star, Whatsapp } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

const pillars = [
  {
    n: '01',
    title: 'No one goes first alone',
    body: 'Every man who books a consult has been where you are — sitting on it for months, wondering whether it counts as a real problem. It does, and 10,000 men before you already made the call.',
  },
  {
    n: '02',
    title: 'Straight answers only',
    body: 'No euphemisms, no upsell theatre. If a supplement will not fix what you have, we say so and point you at the medication that will.',
  },
  {
    n: '03',
    title: 'What happens here stays here',
    body: 'Plain packaging, neutral billing descriptors, and a consult that exists between you and a licensed doctor. Nothing else.',
  },
]

const stories = [
  {
    quote:
      'I put it off for two years because I did not want to sit in a clinic waiting room. The whole thing took five minutes on my phone at 11pm.',
    author: 'Wei Jie',
    detail: '34 · started with the assessment',
  },
  {
    quote:
      'What surprised me was how ordinary it turned out to be. The doctor had clearly had the conversation a thousand times before.',
    author: 'Ravi',
    detail: '41 · ED consult',
  },
  {
    quote:
      'I told exactly one friend. He had been on treatment for a year already and never mentioned it. That is how common this is.',
    author: 'Daniel',
    detail: '38 · Control Pack',
  },
]

export default function Community() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Our Community — #ZestteeEmpowers | Zesttee Singapore'
    const meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute('content') ?? ''
    meta?.setAttribute(
      'content',
      'Ten thousand Singaporean men have already taken the first step on their sexual health and hair loss. Read their reviews, hear their stories, and join the community.',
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
        <div className="shell py-14 text-center md:py-20">
          <span className="chip-ink">#ZestteeEmpowers</span>
          <h1 className="display-lg mx-auto mt-6 max-w-3xl text-ink">
            Ten thousand men
            <br />
            already went first.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/75">
            Men&rsquo;s health has a silence problem, not a treatment problem. Everything on this
            page exists to break the first one &mdash; because the men who solved this were not
            braver than you. They just started.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/sg/assessment" className="btn-primary group">
              Start free assessment
              <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
            <a href={contact.whatsappHref} className="btn-ghost">
              Ask us anything on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-b border-hair py-12">
        <div className="shell grid gap-8 text-center sm:grid-cols-3">
          {[
            { v: socialProof.customers, l: 'customers served' },
            { v: '22', l: 'years in men’s health' },
            { v: '5.0', l: 'average Trustpilot rating' },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
            >
              <div className="text-[42px] font-bold leading-none tracking-tightest text-ink">
                {s.v}
              </div>
              <div className="mt-3 text-[13px] uppercase tracking-[0.12em] text-ink-400">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What we stand for */}
      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">What this community stands for</div>
            <h2 className="display-md mt-3">Three rules. That is the whole charter.</h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-px overflow-hidden rounded-[3px] bg-hair md:grid-cols-3">
            {pillars.map((p) => (
              <RevealItem key={p.n}>
                <div className="h-full bg-white p-8 md:p-10">
                  <div className="text-[13px] font-semibold tracking-[0.14em] text-zest-600">{p.n}</div>
                  <h3 className="mt-5 text-[21px] font-semibold tracking-tight text-ink">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{p.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-canvas py-16 md:py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <div className="eyebrow">In their words</div>
            <h2 className="display-md mt-3">The part nobody says out loud.</h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((s) => (
              <RevealItem key={s.author}>
                <figure className="flex h-full flex-col rounded-[3px] border-2 border-ink bg-white p-8">
                  <blockquote className="text-[17px] font-medium leading-relaxed tracking-tight text-ink">
                    &ldquo;{s.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto pt-7">
                    <div className="text-[15px] font-semibold text-ink">{s.author}</div>
                    <div className="mt-0.5 text-[13px] text-ink-400">{s.detail}</div>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-8 text-[12.5px] text-ink-400">
            Names changed and details generalised at each customer&rsquo;s request.
          </p>
        </div>
      </section>

      {/* Trustpilot */}
      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Our Trustpilot</div>
              <h2 className="display-md mt-3">Reviewed by the men who use it.</h2>
            </div>
            <a href="#" className="btn-ghost btn-sm">
              Leave us a review
            </a>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <RevealItem key={r.author}>
                <figure className="flex h-full flex-col rounded-[3px] border border-hair bg-white p-8">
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
          <div className="mt-14">
            <TrustBar compact />
          </div>
        </div>
      </section>

      {/* Social + CTA */}
      <section className="banner-zest border-y-2 border-ink">
        <div className="shell grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="display-md text-ink">Follow @zestteehealth</h2>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink/75">
              Straight-talking men&rsquo;s health on Instagram and Facebook &mdash; what actually
              works, what is marketing, and the questions men are too embarrassed to type into a
              search bar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="btn-primary">Instagram</a>
              <a href="#" className="btn-ghost">Facebook</a>
            </div>
          </div>
          <div className="rounded-[3px] border-2 border-ink bg-white p-8">
            <h3 className="text-[19px] font-semibold tracking-tight text-ink">Have a question?</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              WhatsApp us any time. A real person answers, and nothing you ask goes any further.
            </p>
            <a
              href={contact.whatsappHref}
              className="mt-6 inline-flex items-center gap-2.5 rounded-[3px] border-2 border-ink px-5 py-3 text-[14.5px] font-semibold text-ink transition-colors duration-300 hover:bg-canvas"
            >
              <span className="h-4 w-4 text-zest-600">
                <Whatsapp />
              </span>
              {contact.whatsappNumber}
            </a>
            <p className="mt-5 text-[13px] text-ink-400">
              Or email{' '}
              <a href={`mailto:${contact.email}`} className="text-ink link-underline">
                {contact.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
