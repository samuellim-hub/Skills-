import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { categories } from '../data/catalog'
import { Bag, Close, Menu, Search, User } from './icons'

const EASE = [0.16, 1, 0.3, 1] as const

const primaryLinks = [
  { label: 'Sexual Health', to: '/sg/sexual-health', mega: true },
  { label: 'How It Works', to: '/sg/sexual-health#how-it-works' },
  { label: 'The Science', to: '/sg/sexual-health#science' },
  { label: 'Reviews', to: '/sg/sexual-health#reviews' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close every overlay on navigation.
  useEffect(() => {
    setMega(false)
    setMobile(false)
  }, [location.pathname, location.hash])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-zest ${
        scrolled || mega ? 'border-b border-hair bg-white/85 backdrop-blur-xl' : 'bg-white/0'
      }`}
      onMouseLeave={() => setMega(false)}
    >
      <div className="shell">
        <div className="flex h-14 items-center justify-between">
          {/* Brand */}
          <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Zesttee home">
            <img src="/products/logo-zesttee.png" alt="Zesttee" className="h-[22px] w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex">
            {primaryLinks.map((l) => (
              <div key={l.label} onMouseEnter={() => setMega(!!l.mega)}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `link-underline text-[13.5px] font-medium tracking-tight transition-colors duration-200 ${
                      isActive && l.mega ? 'text-ink' : 'text-ink-600 hover:text-ink'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Utilities */}
          <div className="flex items-center gap-1.5">
            <button className="hidden h-9 w-9 items-center justify-center rounded-full p-2 text-ink-600 transition-colors hover:bg-canvas hover:text-ink sm:flex" aria-label="Search">
              <Search />
            </button>
            <button className="hidden h-9 w-9 items-center justify-center rounded-full p-2 text-ink-600 transition-colors hover:bg-canvas hover:text-ink sm:flex" aria-label="Account">
              <User />
            </button>
            <button className="relative flex h-9 w-9 items-center justify-center rounded-full p-2 text-ink-600 transition-colors hover:bg-canvas hover:text-ink" aria-label="Bag">
              <Bag />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-zest" />
            </button>
            <Link to="/sg/sexual-health#assessment" className="btn-primary btn-sm ml-1.5 hidden md:inline-flex">
              Free assessment
            </Link>
            <button
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full p-2 text-ink lg:hidden"
              onClick={() => setMobile((v) => !v)}
              aria-label="Menu"
            >
              {mobile ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="absolute inset-x-0 top-14 hidden border-b border-hair bg-white/95 backdrop-blur-xl lg:block"
          >
            <div className="shell grid grid-cols-5 gap-6 py-9">
              {categories.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.04 * i }}
                >
                  <Link to={`/sg/sexual-health/${c.id}`} className="group block">
                    <div className="mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-canvas">
                      <img
                        src={c.image}
                        alt=""
                        className="h-full w-full object-contain p-3 transition-transform duration-700 ease-zest group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="text-[13.5px] font-semibold tracking-tight text-ink">{c.name}</div>
                    <p className="mt-1 text-[12.5px] leading-snug text-ink-500">{c.blurb}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.36, ease: EASE }}
            className="overflow-hidden border-t border-hair bg-white lg:hidden"
          >
            <div className="shell space-y-1 py-5">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/sg/sexual-health/${c.id}`}
                  className="flex items-center justify-between rounded-lg px-2 py-3 text-[17px] font-semibold tracking-tight hover:bg-canvas"
                >
                  {c.name}
                </Link>
              ))}
              <div className="!mt-4 border-t border-hair pt-4">
                {primaryLinks.slice(1).map((l) => (
                  <Link key={l.label} to={l.to} className="block px-2 py-2.5 text-[15px] text-ink-600">
                    {l.label}
                  </Link>
                ))}
              </div>
              <Link to="/sg/sexual-health#assessment" className="btn-primary !mt-4 w-full">
                Start free assessment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
