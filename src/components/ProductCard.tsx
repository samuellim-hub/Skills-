import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { formatPrice, priceUnit, type Product } from '../data/catalog'
import { Arrow } from './icons'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { price } = product

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.07 }}
      className="group h-full"
    >
      <Link
        to={`/sg/sexual-health/${product.slug}`}
        className="card-hover flex h-full flex-col overflow-hidden rounded-2xl border border-hair bg-white"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
          {product.badge && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-zest px-3 py-1 text-[11px] font-semibold tracking-tight text-ink">
              {product.badge}
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-7 transition-transform duration-[900ms] ease-zest group-hover:scale-[1.07]"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-[19px] font-semibold leading-tight tracking-tight text-ink">
            {product.name}
          </h3>
          {product.generic && (
            <div className="mt-0.5 text-[13px] text-ink-400">{product.generic}</div>
          )}
          <p className="mt-2.5 text-[14px] leading-relaxed text-ink-500">{product.tagline}</p>

          <div className="mt-auto flex items-end justify-between pt-7">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-[19px] font-semibold tracking-tight text-ink">
                  {formatPrice(price)}
                </span>
                {price.kind === 'one-time' && price.was && (
                  <span className="text-[13px] text-ink-400 line-through">U.P. ${price.was}</span>
                )}
              </div>
              <div className="mt-0.5 text-[12.5px] text-ink-400">{priceUnit(price)}</div>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas p-2 text-ink transition-all duration-500 ease-zest group-hover:bg-zest">
              <Arrow />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
