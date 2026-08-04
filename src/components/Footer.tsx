import { Link } from 'react-router-dom'
import { categories } from '../data/catalog'
import { contact } from '../data/nav'
import { Whatsapp } from './icons'

const columns = [
  {
    title: 'Support',
    links: ['Free assessment', 'Talk to a doctor', 'Track your order', 'Shipping & returns', 'Contact us'],
  },
  {
    title: 'Company',
    links: ['About Zesttee', 'The science', 'Our doctors', 'Reviews', 'Careers'],
  },
  {
    title: 'Legal',
    links: ['Privacy policy', 'Terms of service', 'Medical disclaimer', 'Cookie preferences'],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-hair bg-white">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <img src="/products/logo-zesttee.png" alt="Zesttee" className="h-6 w-auto" />
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-ink-500">
              Singapore&rsquo;s discreet men&rsquo;s health platform. Doctor-led, evidence-based, and
              delivered in a box that says nothing about what&rsquo;s inside.
            </p>
            <a
              href={contact.whatsappHref}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-hair px-4 py-2.5 text-[13.5px] font-medium text-ink transition-colors duration-300 hover:border-ink/30 hover:bg-canvas"
            >
              <span className="h-4 w-4 text-zest-600">
                <Whatsapp />
              </span>
              WhatsApp {contact.whatsappNumber}
            </a>
          </div>

          <div>
            <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-400">Shop</h3>
            <ul className="mt-4 space-y-2.5">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/sg/sexual-health/${c.id}`}
                    className="text-[14px] text-ink-600 transition-colors duration-200 hover:text-ink"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[14px] text-ink-600 transition-colors duration-200 hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-hair pt-8">
          <p className="max-w-4xl text-[12px] leading-relaxed text-ink-400">
            Prescription medication is dispensed only after a consultation with a licensed Singapore
            doctor and is not suitable for everyone. Supplements are not intended to diagnose, treat,
            cure or prevent any disease. Always read the label and consult your doctor if you are
            taking other medication.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-[12.5px] text-ink-400 sm:flex-row sm:items-center sm:justify-between">
            <span>&copy; {new Date().getFullYear()} Zesttee. All rights reserved.</span>
            <span className="flex items-center gap-5">
              <span>Singapore</span>
              <span aria-hidden>&middot;</span>
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-ink">
                {contact.email}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
