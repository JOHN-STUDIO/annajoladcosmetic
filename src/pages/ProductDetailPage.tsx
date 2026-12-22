import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById, getRelatedProducts } from '../data/products'
import { formatNaira } from '../utils/formatCurrency'
import { site } from '../data/site'
import Seo from '../components/ui/Seo'
import Button from '../components/ui/Button'
import QuantitySelector from '../components/ui/QuantitySelector'
import ProductImage from '../components/product/ProductImage'
import ProductImageCarousel from '../components/product/ProductImageCarousel'
import ProductGrid from '../components/product/ProductGrid'
import { CartIcon, CheckIcon, SparkleIcon, WhatsAppIcon } from '../components/ui/icons'
import { useCart } from '../context/CartContext'
import type { Category } from '../types'

const ADDED_STATE_MS = 1600

const GIFT_LINE: Partial<Record<Category, string>> = {
  'Lip Care': 'Free gifts on lip care at 4, 7 and 12.',
  Soaps: 'Buy 6 soaps, get 1 free.',
  Creams: 'Buy 4 creams, get a free gift.'
}

export default function ProductDetailPage() {
  const params = useParams()
  const product = params.id ? getProductById(params.id) : undefined
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)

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
    if (phase === 'loading' || !product) return
    setPhase('loading')
    add(product, quantity)
    setPulse((n) => n + 1)
    if (revertTimer.current !== null) window.clearTimeout(revertTimer.current)
    revertTimer.current = window.setTimeout(() => {
      setPhase('added')
      revertTimer.current = window.setTimeout(() => setPhase('idle'), ADDED_STATE_MS)
    }, 350)
  }

  if (!product) {
    return (
      <>
        <Seo />
        <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center">
          <span className="text-burgundy-300">
            <SparkleIcon size={32} />
          </span>
          <h1 className="font-display text-3xl font-bold text-ink">Product not found</h1>
          <p className="max-w-md text-sm text-muted">
            The product you're looking for may have been renamed or removed. Browse the full
            collection to find your new favourite.
          </p>
          <Button to="/shop" variant="primary" size="lg">
            Browse the collection
          </Button>
        </section>
      </>
    )
  }

  const related = getRelatedProducts(product, 4)
  const giftLine = GIFT_LINE[product.category]

  return (
    <>
      <Seo path={`/product/${product.id}`} />

      <section className="bg-bone-50 pb-16 pt-6 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <li><Link to="/" className="hover:text-burgundy-700">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-burgundy-700">
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{product.name}</li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Image */}
            <div className="relative lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-[18px] bg-blush-100">
                {product.category === 'Perfume' && product.image2 ? (
                  <ProductImageCarousel
                    images={[product.image, product.image2]}
                    alt={`${product.name} — ${product.category}`}
                    aspect="aspect-square"
                    priority
                  />
                ) : (
                  <ProductImage
                    src={product.image}
                    alt={`${product.name} — ${product.category}`}
                    aspect="aspect-square"
                    fit="contain"
                    priority
                  />
                )}
              </div>
              {pulse > 0 ? (
                <span
                  key={pulse}
                  aria-hidden="true"
                  className="plus-one pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-burgundy-700 px-4 py-2 font-sans text-base font-bold text-bone-50 shadow-lift"
                >
                  +{quantity}
                </span>
              ) : null}
            </div>

            {/* Info */}
            <div className="max-w-xl">
              <span className="text-[13px] font-bold text-copper">{product.category}</span>
              <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-ink min-[400px]:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 font-sans text-2xl font-bold text-ink tabular-nums">
                {formatNaira(product.price)}
              </p>

              {product.description ? (
                <p className="mt-6 leading-relaxed text-muted">{product.description}</p>
              ) : null}

              {product.note ? (
                <p className="mt-5 rounded-[12px] border-l-2 border-burgundy-300 bg-blush-100 px-5 py-4 text-sm leading-relaxed text-muted">
                  <strong className="font-bold text-ink">Please note</strong> {product.note}
                </p>
              ) : null}

              {/* Actions */}
              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
                <QuantitySelector value={quantity} onChange={setQuantity} />
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1 justify-center"
                  loading={phase === 'loading'}
                  onClick={handleAdd}
                  ariaLabel={`Add ${quantity} of ${product.name} to cart`}
                >
                  {phase === 'added' ? (
                    <>
                      <CheckIcon size={18} />
                      Added
                    </>
                  ) : (
                    <>
                      <CartIcon size={18} />
                      Add to bag · {formatNaira(product.price * quantity)}
                    </>
                  )}
                </Button>
              </div>

              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex min-h-[52px] items-center justify-center gap-2 rounded-full border-[1.5px] border-whatsapp px-6 text-[15px] font-bold text-whatsapp transition-colors hover:bg-whatsapp hover:text-white"
              >
                <WhatsAppIcon size={18} />
                Ask a question on WhatsApp
              </a>

              {/* Reassurance callout */}
              <div className="mt-6 rounded-[12px] bg-blush-100 px-5 py-4 text-[15px] leading-relaxed text-ink">
                {giftLine ? <strong className="font-bold text-copper">{giftLine}</strong> : null}
                {giftLine ? <br /> : null}
                Delivery 24–72 hours after production · Pay by bank transfer
              </div>

              {/* Accordions (built from the product data in the repo) */}
              <div className="mt-8 flex flex-col">
                {product.benefits.length > 0 ? (
                  <details className="accordion border-t border-line py-4" open>
                    <summary className="font-sans text-base font-bold text-ink">What it does</summary>
                    <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 leading-relaxed text-muted">
                      {product.benefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}

                {product.howToUse ? (
                  <details className="accordion border-t border-line py-4">
                    <summary className="font-sans text-base font-bold text-ink">How to use</summary>
                    <p className="mt-3 leading-relaxed text-muted">{product.howToUse}</p>
                  </details>
                ) : null}

                {product.size ? (
                  <details className="accordion border-y border-line py-4">
                    <summary className="font-sans text-base font-bold text-ink">Size</summary>
                    <p className="mt-3 leading-relaxed text-muted">{product.size}</p>
                  </details>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-blush-100 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">You may also love</h2>
            <div className="mt-10">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
