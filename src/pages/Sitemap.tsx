import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { byCategory, categoryPath, products, productPath, sexualHealthCategories } from '../data/catalog'
import { medications, medicationPath } from '../data/medications'
import { supplements } from '../data/supplements'
import Reveal from '../components/Reveal'

type Node = { label: string; to: string; note?: string; children?: Node[] }

/**
 * Generated from the same data the nav and footer use, so a new product appears
 * here automatically rather than being remembered into place.
 */
const tree = (): Node[] => [
  { label: 'Home', to: '/', note: 'Men’s Sexual Health Clinic' },
  {
    label: 'Men’s Sexual Health',
    to: '/sg/sexual-health',
    note: 'Category hub — same page as Home',
    children: sexualHealthCategories.map((c) => ({
      label: c.name,
      to: categoryPath(c),
      note: c.blurb,
      children: byCategory(c.id).map((p) => ({ label: p.name, to: productPath(p), note: p.tagline })),
    })),
  },
  {
    label: 'Medication — direct checkout',
    to: '/sg/sexual-health/sildenafil',
    note: 'Strength and quantity selection, straight to cart',
    children: medications.map((m) => ({
      label: m.short,
      to: medicationPath(m),
      note: `${m.productTitle} · from SGD ${Math.min(...m.tiers.map((t) => t.perUnit)).toFixed(2)} per ${m.unit}`,
    })),
  },
  {
    label: 'Men’s Hair Loss',
    to: '/sg/hair-loss',
    note: 'Hair loss medication and supplement packs',
    children: byCategory('hair').map((p) => ({
      label: p.name,
      to: productPath(p),
      note: p.tagline,
    })),
  },
  {
    label: 'Supplements — single blends',
    to: '/sg/supplements/controlx',
    note: 'One detail template, applied to every blend',
    children: supplements.map((s) => ({
      label: s.name,
      to: `/sg/supplements/${s.slug}`,
      note: `SGD ${s.pricePerMonth}/mth · ${s.promise}`,
    })),
  },
  {
    label: 'Build Your Own Pack',
    to: '/sg/build-your-own-pack',
    note: 'Combine blends into one pre-dosed daily packet',
  },
  {
    label: 'Free assessment',
    to: '/sg/assessment',
    note: 'Five-question flow that routes to medication, supplements or a consult',
  },
  { label: 'Our Community', to: '/sg/community', note: '#ZestteeEmpowers, reviews and stories' },
  { label: 'Sitemap', to: '/sg/sitemap', note: 'This page' },
]

export default function Sitemap() {
  useEffect(() => {
    const prev = document.title
    document.title = 'Sitemap | Zesttee Singapore'
    return () => {
      document.title = prev
    }
  }, [])

  const nodes = tree()
  const total = nodes.reduce(
    (n, a) => n + 1 + (a.children?.reduce((m, b) => m + 1 + (b.children?.length ?? 0), 0) ?? 0),
    0,
  )

  return (
    <>
      <section className="banner-zest border-b-2 border-ink">
        <div className="shell py-12 md:py-16">
          <span className="chip-ink">Sitemap</span>
          <h1 className="display-lg mt-6 text-ink">Every page, in order.</h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/75">
            {total} pages across sexual health, hair loss, supplements and the assessment flow
            &mdash; generated from the product catalogue, so it cannot drift out of date.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell">
          <div className="divide-y divide-hair border-y border-hair">
            {nodes.map((top) => (
              <Reveal key={top.to + top.label}>
                <div className="py-8">
                  <Link
                    to={top.to}
                    className="text-[22px] font-semibold tracking-tight text-ink link-underline"
                  >
                    {top.label}
                  </Link>
                  {top.note && <p className="mt-1.5 text-[14px] text-ink-500">{top.note}</p>}

                  {top.children && (
                    <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                      {top.children.map((mid) => (
                        <div key={mid.to + mid.label}>
                          <Link
                            to={mid.to}
                            className="text-[15.5px] font-semibold text-ink link-underline"
                          >
                            {mid.label}
                          </Link>
                          {mid.note && (
                            <p className="mt-1 text-[13px] leading-snug text-ink-400">{mid.note}</p>
                          )}
                          {mid.children && mid.children.length > 0 && (
                            <ul className="mt-3 space-y-1.5 border-l-2 border-hair pl-4">
                              {mid.children.map((leaf) => (
                                <li key={leaf.to + leaf.label}>
                                  <Link
                                    to={leaf.to}
                                    className="text-[13.5px] text-ink-600 transition-colors hover:text-ink"
                                  >
                                    {leaf.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-[13px] text-ink-400">
            {products.length} products &middot; {medications.length} medications &middot;{' '}
            {supplements.length} single blends
          </p>
        </div>
      </section>
    </>
  )
}
