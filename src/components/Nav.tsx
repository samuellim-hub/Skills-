import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, categoryPath } from '../data/catalog'
import { announcement, primaryLinks, promo, utilityLinks, type NavLink as TNavLink } from '../data/nav'
import { Bag, Chevron, Close, Menu, Search, Star, User } from './icons'

const EASE = [0.16, 1, 0.3, 1] as const

function AnnouncementBar() {
  return (
    <div className="bg-ink">
      <Link
        to={announcement.to}
        className="flex items-center justify-center gap-2 py-[7px] text-center text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zest transition-colors duration-300 hover:text-white"
      >
        <span className="h-2.5 w-2.5">
          <Star />
        </span>
        {announcement.text}
        <span className="h-2.5 w-2.5">
          <Star />
        </span>
      </Link>
    </div>
  )
}

function UtilityBar() {
  return (
    <div className="border-t border-white/10 bg-ink">
      <div className="shell flex h-8 items-center justify-between">
        {/* Secondary links would wrap on narrow screens — the drawer carries them there */}
        <nav className="hidden shrink-0 items-center gap-6 whitespace-nowrap sm:flex">
          {utilityLinks.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/60 transition-colors duration-200 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-4 whitespace-nowrap">
          <Link
            to="/sg/assessment"
            className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/60 transition-colors duration-200 hover:text-white"
          >
            Dashboard
          </Link>
          <button className="h-[15px] w-[15px] text-white/60 transition-colors hover:text-white" aria-label="Account">
            <User />
          </button>
          <button className="relative h-[15px] w-[15px] text-white/60 transition-colors hover:text-white" aria-label="Bag">
            <Bag />
            <span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-zest" />
          </button>
        </div>
      </div>
    </div>
  )
}

function PromoBar() {
  return (
    /* Deeper yellow + rule keeps the strip readable where a yellow hero follows it. */
    <div className="border-b-2 border-ink bg-zest-bannerDeep">
      <a
        href={promo.to}
        className="block py-[7px] text-center text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink"
      >
        <span aria-hidden>🎁</span> {promo.text}
      </a>
    </div>
  )
}

/** Compact list panel for the non-category menus. */
function DropdownPanel({ link }: { link: TNavLink }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.26, ease: EASE }}
      className="absolute left-1/2 top-full z-50 w-[330px] -translate-x-1/2 border-2 border-ink bg-white p-2 shadow-[0_24px_60px_-24px_rgba(10,10,10,0.35)]"
    >
      {link.children?.map((c) => (
        <Link
          key={c.label}
          to={c.to}
          className="group/item block px-4 py-3 transition-colors duration-200 hover:bg-zest-banner"
        >
          <div className="text-[14px] font-semibold tracking-tight text-ink">{c.label}</div>
          {c.note && <div className="mt-0.5 text-[12.5px] leading-snug text-ink-500">{c.note}</div>}
        </Link>
      ))}
    </motion.div>
  )
}

/** Full-width imagery menu for "What We Treat". */
function MegaPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="absolute inset-x-0 top-full z-50 border-y-2 border-ink bg-white"
    >
      <div className="shell grid grid-cols-3 gap-5 py-8 lg:grid-cols-6">
        {categories.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: EASE, delay: 0.04 * i }}
          >
            <Link to={categoryPath(c)} className="group/tile block">
              {/* White interior: the packs are shot on white, so a yellow ground
                  either shows a hard seam or (with multiply) stains them yellow. */}
              <div className="mb-3 aspect-[4/3] overflow-hidden border-2 border-ink bg-white">
                <img
                  src={c.image}
                  alt=""
                  className="h-full w-full object-contain p-3 transition-transform duration-700 ease-zest group-hover/tile:scale-[1.07]"
                />
              </div>
              <div className="text-[13.5px] font-semibold tracking-tight text-ink">{c.name}</div>
              <p className="mt-1 text-[12px] leading-snug text-ink-500">{c.blurb}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(null)
    setMobile(false)
  }, [location.pathname, location.hash])

  return (
    <header className="relative z-50">
      <AnnouncementBar />
      <UtilityBar />

      {/* Main bar — the only sticky row, so the page keeps its chrome light on scroll */}
      <div
        className="sticky top-0 z-50 border-b-2 border-ink bg-white/95 backdrop-blur-xl"
        onMouseLeave={() => setOpen(null)}
      >
        <div className="shell">
          <div className="flex h-[60px] items-center justify-between gap-4 xl:gap-6">
            <Link to="/" className="shrink-0" aria-label="Zesttee home">
              <span className="text-[19px] font-bold uppercase tracking-[0.24em] text-ink">Zesttee</span>
            </Link>

            {/* The link row carries eight items, so it has to give ground before
                the icon cluster does — hence min-w-0 and a tighter lg gap. */}
            <nav className="hidden min-w-0 items-center gap-3.5 lg:flex xl:gap-6">
              {primaryLinks.map((l) => {
                const hasPanel = l.mega || !!l.children
                return (
                  <div key={l.label} onMouseEnter={() => setOpen(hasPanel ? l.label : null)}>
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.04em] transition-colors duration-200 xl:text-[12px] xl:tracking-[0.09em] ${
                          isActive ? 'text-ink' : 'text-ink-600 hover:text-ink'
                        }`
                      }
                    >
                      {l.label}
                      {hasPanel && (
                        <motion.span
                          animate={{ rotate: open === l.label ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="h-3 w-3"
                        >
                          <Chevron />
                        </motion.span>
                      )}
                    </NavLink>
                  </div>
                )
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <button
                className="hidden h-9 w-9 items-center justify-center p-2 text-ink-600 transition-colors hover:text-ink sm:flex"
                aria-label="Search"
              >
                <Search />
              </button>
              <button
                className="flex h-9 w-9 items-center justify-center p-2 text-ink lg:hidden"
                onClick={() => setMobile((v) => !v)}
                aria-label="Menu"
              >
                {mobile ? <Close /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Panels */}
        <AnimatePresence>
          {open &&
            (() => {
              const link = primaryLinks.find((l) => l.label === open)
              if (!link) return null
              if (link.mega) return <MegaPanel key="mega" />
              if (link.children)
                return (
                  <div key={link.label} className="relative hidden lg:block">
                    <DropdownPanel link={link} />
                  </div>
                )
              return null
            })()}
        </AnimatePresence>
      </div>

      <PromoBar />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.36, ease: EASE }}
            className="overflow-hidden border-b-2 border-ink bg-white lg:hidden"
          >
            <div className="shell space-y-1 py-5">
              {primaryLinks.map((l) => (
                <div key={l.label}>
                  <Link
                    to={l.to}
                    className="block px-2 py-3 text-[15px] font-semibold uppercase tracking-[0.08em] text-ink"
                  >
                    {l.label}
                  </Link>
                  {(l.mega ? categories.map((c) => ({ label: c.name, to: categoryPath(c) })) : l.children)?.map(
                    (c) => (
                      <Link
                        key={c.label}
                        to={c.to}
                        className="block px-5 py-2 text-[14px] text-ink-500 transition-colors hover:text-ink"
                      >
                        {c.label}
                      </Link>
                    ),
                  )}
                </div>
              ))}
              <Link to="/sg/assessment" className="btn-primary !mt-5 w-full">
                Start free assessment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
