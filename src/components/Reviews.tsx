import { reviews } from '../data/catalog'
import { Star } from './icons'
import Reveal, { RevealGroup, RevealItem } from './Reveal'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-canvas py-24 md:py-32">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <div className="eyebrow">Reviews</div>
          <h2 className="display-md mt-4">
            Rated 5.0 by men who
            <br className="hidden sm:block" /> never planned to talk about it.
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 flex items-center gap-4">
          <div className="flex gap-1 text-[#00B67A]">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="h-5 w-5">
                <Star />
              </span>
            ))}
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-ink">5.0</span>
          <span className="text-[14px] text-ink-500">on Trustpilot</span>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3" staggerChildren={0.1}>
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
                <blockquote className="text-[17px] font-medium leading-relaxed tracking-tight text-ink">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto pt-7 text-[13.5px] text-ink-400">
                  {r.author} &middot; {r.source}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
