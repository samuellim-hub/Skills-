import { useEffect } from 'react'
import { Route, Routes, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Category from './pages/Category'
import Product from './pages/Product'
import Assessment from './pages/Assessment'
import BuildPack from './pages/BuildPack'
import Supplement from './pages/Supplement'
import Medication from './pages/Medication'
import HairLoss from './pages/HairLoss'
import Community from './pages/Community'
import SitemapPage from './pages/Sitemap'
import { bySlug, getCategory } from './data/catalog'
import { medicationBySlug } from './data/medications'

const EASE = [0.16, 1, 0.3, 1] as const

/** Scroll to the top on navigation, or to the hash target when one is present. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

/**
 * Categories and products sit at the same URL depth on zesttee.com
 * (`/sg/sexual-health/ed` and `/sg/sexual-health/zesttee-ultra-performance-pack`),
 * so one route resolves the slug against both collections.
 */
function CategoryOrProduct() {
  const { slug = '' } = useParams()
  // Medications get the direct-checkout template, not the generic product page.
  if (medicationBySlug(slug)) return <Medication slug={slug} />
  if (getCategory(slug)) return <Category slug={slug} />
  if (bySlug(slug)) return <Product slug={slug} />
  return <Home />
}

/** Hair loss sits at its own top-level path but resolves the same two shapes. */
function HairLossDetail() {
  const { slug = '' } = useParams()
  if (medicationBySlug(slug)) return <Medication slug={slug} />
  if (bySlug(slug)) return <Product slug={slug} />
  return <HairLoss />
}

function SupplementRoute() {
  const { slug = '' } = useParams()
  return <Supplement slug={slug} />
}

export default function App() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <ScrollManager />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/sg/sexual-health" element={<Home />} />
              <Route path="/sg/assessment" element={<Assessment />} />
              <Route path="/sg/build-your-own-pack" element={<BuildPack />} />
              <Route path="/sg/community" element={<Community />} />
              <Route path="/sg/sitemap" element={<SitemapPage />} />
              <Route path="/sg/hair-loss" element={<HairLoss />} />
              <Route path="/sg/hair-loss/:slug" element={<HairLossDetail />} />
              <Route path="/sg/supplements/:slug" element={<SupplementRoute />} />
              <Route path="/sg/sexual-health/:slug" element={<CategoryOrProduct />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
