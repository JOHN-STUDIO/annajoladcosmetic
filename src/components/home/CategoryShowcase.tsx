import { Link } from 'react-router-dom'
import type { Category } from '../../types'
import { products } from '../../data/products'
import { formatNaira } from '../../utils/formatCurrency'
import Reveal from '../ui/Reveal'

interface CategoryCard {
  category: Category
  image: string
  /** Offer line, or null to show the product count ("N scents") instead. */
  offer: string | null
}

// Category order and tile images follow the home design.
const CARDS: CategoryCard[] = [
  { category: 'Lip Care', image: '/images/products/strawberry-kiss.jpeg', offer: 'Free gifts at 4, 7 and 12' },
  { category: 'Soaps', image: '/images/products/turmeric-goat-milk-soap.jpeg', offer: 'Buy 6, get 1 free' },
  { category: 'Creams', image: '/images/products/Beauty Deep.jpeg', offer: 'Free gift when you buy 4' },
  { category: 'Perfume', image: '/images/products/mousuf-1.jpeg', offer: null }
]

export default function CategoryShowcase() {
  return (
    <section className="bg-bone-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Shop by category</h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CARDS.map((card) => {
            const inCategory = products.filter((p) => p.category === card.category)
            const min = inCategory.reduce((lo, p) => Math.min(lo, p.price), Infinity)
            return (
              <Reveal key={card.category}>
                <Link
                  to={`/shop?category=${encodeURIComponent(card.category)}`}
                  className="group flex flex-col gap-3"
                  aria-label={`Shop ${card.category}`}
                >
                  <div className="overflow-hidden rounded-[16px] border border-line bg-blush-100">
                    <img
                      src={card.image}
                      alt={card.category}
                      loading="lazy"
                      decoding="async"
                      className="h-56 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] sm:h-72"
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{card.category}</h3>
                  {Number.isFinite(min) ? (
                    <span className="text-sm text-muted">From {formatNaira(min)}</span>
                  ) : null}
                  <span className="text-[13px] font-bold text-copper">
                    {card.offer ?? `${inCategory.length} scents`}
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
