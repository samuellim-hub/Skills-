import { Link } from 'react-router-dom'
import { contact, footerColumns } from '../data/nav'
import { Whatsapp } from './icons'

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-white">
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
              className="mt-6 inline-flex items-center gap-2.5 rounded-[3px] border-2 border-ink px-4 py-2.5 text-[13.5px] font-medium text-ink transition-colors duration-300 hover:bg-canvas"
            >
              <span className="h-4 w-4 text-zest-600">
                <Whatsapp />
              </span>
              WhatsApp {contact.whatsappNumber}
            </a>
            <p className="mt-5 text-[13px] text-ink-400">
              Email us any time at{' '}
              <a href={`mailto:${contact.email}`} className="text-ink link-underline">
                {contact.email}
              </a>
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link
                      to={l.to}
                      className="text-[14px] text-ink-600 transition-colors duration-200 hover:text-ink"
                    >
                      {l.label}
                    </Link>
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
            <span className="flex flex-wrap items-center gap-5">
              <span>Singapore</span>
              <span aria-hidden>&middot;</span>
              <Link to="/sg/sitemap" className="transition-colors hover:text-ink">
                Sitemap
              </Link>
              <span aria-hidden>&middot;</span>
              <a href="#" className="transition-colors hover:text-ink">Privacy</a>
              <a href="#" className="transition-colors hover:text-ink">Terms of Use</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
