import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { bySlug } from '../data/catalog'
import { isFlagged, questions, recommend, type Answers } from '../data/assessment'
import ProductCard from '../components/ProductCard'
import TrustBar from '../components/TrustBar'
import { Arrow, Check, Shield, Stethoscope } from '../components/icons'

const EASE = [0.16, 1, 0.3, 1] as const

export default function Assessment() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [dir, setDir] = useState(1)

  const done = step >= questions.length
  const q = questions[Math.min(step, questions.length - 1)]
  const selected = answers[q.id] ?? []
  const canContinue = selected.length > 0

  const results = useMemo(() => (done ? recommend(answers) : []), [done, answers])
  const flagged = useMemo(() => isFlagged(answers), [answers])

  const pick = (id: string) => {
    setAnswers((prev) => {
      const cur = prev[q.id] ?? []
      if (!q.multi) return { ...prev, [q.id]: [id] }
      // "None of these" is exclusive with the risk factors above it.
      if (id === 'none') return { ...prev, [q.id]: ['none'] }
      const next = cur.includes(id)
        ? cur.filter((x) => x !== id)
        : [...cur.filter((x) => x !== 'none'), id]
      return { ...prev, [q.id]: next }
    })
  }

  const go = (delta: number) => {
    setDir(delta)
    setStep((s) => Math.max(0, s + delta))
  }

  const restart = () => {
    setDir(-1)
    setStep(0)
    setAnswers({})
  }

  // Count the question you are on, so step one reads as progress rather than zero.
  const progress = Math.round(((Math.min(step, questions.length) + 1) / questions.length) * 100)

  return (
    <>
      {/* Banner header */}
      <section className="banner-zest border-b-2 border-ink">
        <div className="shell py-12 md:py-14">
          <span className="chip-ink">Free assessment · 5 minutes · No clinic visit</span>
          <h1 className="display-lg mt-6 max-w-2xl text-ink">
            {done ? 'Your personalised plan.' : 'Let’s work out what you actually need.'}
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/75">
            {done
              ? 'Based on your answers, here is where we would start. A licensed Singapore doctor reviews everything before anything ships.'
              : 'Five questions. No one reads them but the doctor who reviews your case.'}
          </p>

          {!done && (
            <div className="mt-9 max-w-md">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                <span>
                  Question {step + 1} of {questions.length}
                </span>
                <span className="tabular-nums">{progress}%</span>
              </div>
              <div className="mt-2 h-[6px] w-full border border-ink bg-white">
                <motion.div
                  className="h-full bg-ink"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Body */}
      <section className="py-14 md:py-20">
        <div className="shell max-w-3xl">
          <AnimatePresence mode="wait" custom={dir}>
            {!done ? (
              <motion.div
                key={q.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -28 }}
                transition={{ duration: 0.42, ease: EASE }}
              >
                <div className="eyebrow">{q.eyebrow}</div>
                <h2 className="display-md mt-3">{q.title}</h2>
                {q.help && <p className="lede mt-4 max-w-xl">{q.help}</p>}

                <div className="mt-9 grid gap-3">
                  {q.choices.map((c) => {
                    const on = selected.includes(c.id)
                    return (
                      <button
                        key={c.id}
                        onClick={() => pick(c.id)}
                        aria-pressed={on}
                        className={`flex w-full items-start gap-4 rounded-[3px] border-2 p-5 text-left transition-all duration-300 ease-zest ${
                          on
                            ? 'border-ink bg-zest-banner'
                            : 'border-hair bg-white hover:border-ink/40'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border-2 transition-colors duration-300 ${
                            on ? 'border-ink bg-ink text-white' : 'border-hair text-transparent'
                          }`}
                        >
                          <span className="h-3 w-3">
                            <Check />
                          </span>
                        </span>
                        <span>
                          <span className="block text-[16px] font-semibold tracking-tight text-ink">
                            {c.label}
                          </span>
                          {c.note && (
                            <span className="mt-0.5 block text-[14px] text-ink-500">{c.note}</span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-10 flex items-center gap-3">
                  {step > 0 && (
                    <button onClick={() => go(-1)} className="btn-ghost">
                      Back
                    </button>
                  )}
                  <button
                    onClick={() => go(1)}
                    disabled={!canContinue}
                    className="btn-primary group disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    {step === questions.length - 1 ? 'See my plan' : 'Continue'}
                    <span className="h-4 w-4 transition-transform duration-500 ease-zest group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                {flagged && (
                  <div className="mb-10 flex gap-4 rounded-[3px] border-2 border-ink bg-white p-6">
                    <span className="mt-0.5 h-6 w-6 shrink-0 text-ink">
                      <Shield />
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold tracking-tight text-ink">
                        A doctor needs to review this personally
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
                        You flagged a heart condition or nitrate medication. Combined with ED
                        medication that can cause a dangerous drop in blood pressure, so we have left
                        prescriptions out of your plan entirely. Your consult will cover what is safe
                        for you.
                      </p>
                    </div>
                  </div>
                )}

                <div className="eyebrow">Recommended for you</div>
                <h2 className="display-md mt-3">
                  {results.length > 0 ? 'Where we would start.' : 'Let’s talk it through.'}
                </h2>

                {results.length > 0 ? (
                  <div className="mt-10 grid gap-6 sm:grid-cols-2">
                    {results.map((slug, i) => {
                      const p = bySlug(slug)
                      return p ? <ProductCard key={slug} product={p} index={i} /> : null
                    })}
                  </div>
                ) : (
                  <p className="lede mt-5 max-w-xl">
                    Your answers do not point cleanly at one product, which is common and completely
                    fine. Book the consult and a doctor will work it out with you.
                  </p>
                )}

                <div className="mt-12 rounded-[3px] border-2 border-ink bg-zest-banner p-8 md:p-10">
                  <span className="mt-0.5 mb-5 block h-7 w-7 text-ink">
                    <Stethoscope />
                  </span>
                  <h3 className="text-[24px] font-semibold tracking-tight text-ink">
                    Next: a 15-minute video call
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/75">
                    A licensed Singapore doctor reviews your answers, confirms what is safe, and
                    releases your order. Delivered discreetly in 1&ndash;2 business days.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="https://wa.me/6588899378" className="btn-primary">
                      Book my consult
                    </a>
                    <button onClick={restart} className="btn-ghost">
                      Start over
                    </button>
                  </div>
                </div>

                <div className="mt-12">
                  <TrustBar compact />
                </div>

                <p className="mt-8 text-[12.5px] leading-relaxed text-ink-400">
                  This assessment is a starting point, not a diagnosis. Prescription medication is
                  dispensed only after review by a licensed Singapore doctor.
                </p>

                <Link
                  to="/sg/sexual-health/ed"
                  className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-ink link-underline"
                >
                  Or browse everything yourself
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
