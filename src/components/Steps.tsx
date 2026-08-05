import { motion } from 'framer-motion'
import { steps } from '../data/catalog'
import Reveal from './Reveal'

export default function Steps() {
  return (
    <section id="how-it-works" className="py-24 md:py-32">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">How it works</div>
          <h2 className="display-md mt-4">Three steps. No waiting room.</h2>
          <p className="lede mt-5">
            From the first question to the box at your door, the whole thing happens on your phone.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Progress rail that draws itself in on scroll */}
          {/* Rail spans first circle centre → last circle centre */}
          <div className="absolute left-[26px] right-[calc(33.333%-26px)] top-[26px] hidden h-px bg-hair md:block">
            <motion.div
              className="h-px origin-left bg-zest"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-20% 0px' }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="grid gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.16 * i }}
                className="relative"
              >
                <div className="flex h-[52px] items-center">
                  <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-hair bg-white text-[15px] font-semibold tracking-tight text-ink">
                    {s.n}
                  </span>
                </div>
                <h3 className="mt-6 text-[22px] font-semibold tracking-tight text-ink">{s.title}</h3>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-500">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
