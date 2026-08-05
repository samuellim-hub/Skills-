import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Chevron } from './icons'

export type AccordionRow = { q: string; a: ReactNode }

export default function Accordion({
  rows,
  defaultOpen = -1,
}: {
  rows: AccordionRow[]
  defaultOpen?: number
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="divide-y divide-hair border-y border-hair">
      {rows.map((row, i) => {
        const isOpen = open === i
        return (
          <div key={row.q}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-[16px] font-medium tracking-tight text-ink md:text-[17px]">
                {row.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-5 w-5 shrink-0 text-ink-400"
              >
                <Chevron />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-2xl pb-7 text-[15px] leading-relaxed text-ink-500">
                    {row.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
