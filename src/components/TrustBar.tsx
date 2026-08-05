import { Flask, Lock, Shield } from './icons'
import { RevealGroup, RevealItem } from './Reveal'

const marks = [
  { Icon: Lock, title: 'Discreet', body: 'No clinic visits. Plain packaging. 100% private.' },
  { Icon: Flask, title: 'Evidence-Based', body: 'Formulated on published clinical science.' },
  { Icon: Shield, title: 'Singapore-Registered', body: 'HSA-registered medication, licensed doctors.' },
]

export default function TrustBar({
  compact = false,
  onBanner = false,
}: {
  compact?: boolean
  /** Yellow grounds need ink icons — the zest accent disappears against them. */
  onBanner?: boolean
}) {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        {marks.map(({ Icon, title }) => (
          <span
            key={title}
            className={`flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] ${
              onBanner ? 'text-ink/70' : 'text-ink-600'
            }`}
          >
            <span className={`h-4 w-4 ${onBanner ? 'text-ink' : 'text-zest-600'}`}>
              <Icon />
            </span>
            {title}
          </span>
        ))}
      </div>
    )
  }

  return (
    <section className="border-y border-hair">
      <RevealGroup className="shell grid divide-y divide-hair sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {marks.map(({ Icon, title, body }) => (
          <RevealItem key={title}>
            <div className="flex items-start gap-4 py-8 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <span className="mt-0.5 h-6 w-6 shrink-0 text-zest-600">
                <Icon />
              </span>
              <div>
                <div className="text-[15px] font-semibold tracking-tight text-ink">{title}</div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-500">{body}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
