import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/formatCurrency'
import Button from '../ui/Button'
import ProductImage from './ProductImage'
import ProductImageCarousel from './ProductImageCarousel'
import { CheckIcon } from '../ui/icons'

interface ProductCardProps {
  product: Product
}

/** How long the button stays on "✓ Added" before reverting to "Add". */
const ADDED_STATE_MS = 1600

export default function ProductCard({ product }: ProductCardProps) {
  const { add } = useCart()
  const detailsUrl = `/product/${product.id}`

  const [phase, setPhase] = useState<'idle' | 'loading' | 'added'>('idle')
  const [pulse, setPulse] = useState(0)
  const revertTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (revertTimer.current !== null) window.clearTimeout(revertTimer.current)
    },
    []
  )

  const handleAdd = () => {
    if (phase === 'loading') return
    setPhase('loading')
    add(product)
    setPulse((n) => n + 1)
    if (revertTimer.current !== null) window.clearTimeout(revertTimer.current)
    revertTimer.current = window.setTimeout(() => {
      setPhase('added')
      revertTimer.current = window.setTimeout(() => setPhase('idle'), ADDED_STATE_MS)
    }, 350)
  }

  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link to={detailsUrl} aria-label={`View ${product.name}`} className="block overflow-hidden rounded-[16px] bg-blush-100">
          {product.category === 'Perfume' && product.image2 ? (
            <ProductImageCarousel
              images={[product.image, product.image2]}
              alt={`${product.name} — ${product.category}`}
              aspect="aspect-[4/5]"
              className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <ProductImage
              src={product.image}
              alt={`${product.name} — ${product.category}`}
              aspect="aspect-[4/5]"
              fit="contain"
              className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}

          {product.category !== 'Perfume' && (
            <img
              src="/images/ribbon-tag.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-2 z-20 h-16 w-16 rotate-[-5deg] drop-shadow-lg md:h-24 md:w-24"
            />
          )}
        </Link>

        {pulse > 0 ? (
          <span
            key={pulse}
            aria-hidden="true"
            className="plus-one pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-burgundy-700 px-3 py-1.5 font-sans text-sm font-bold text-bone-50 shadow-lift"
          >
            +1
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col pt-3.5">
        <span className="text-[13px] font-bold text-copper">{product.category}</span>
        <h3 className="mt-1 min-h-[2.6em] font-display text-lg font-bold leading-snug text-ink transition-colors duration-200 group-hover:text-burgundy-700 sm:text-xl">
          <Link to={detailsUrl}>{product.name}</Link>
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <strong className="font-sans text-base font-bold text-ink tabular-nums">
            {formatNaira(product.price)}
          </strong>
          <Button
            variant="primary"
            size="sm"
            loading={phase === 'loading'}
            onClick={handleAdd}
            ariaLabel={`Add ${product.name} to cart`}
          >
            {phase === 'added' ? (
              <>
                <CheckIcon size={16} />
                Added
              </>
            ) : (
              'Add'
            )}
          </Button>
        </div>
      </div>
    </article>
  )
}
