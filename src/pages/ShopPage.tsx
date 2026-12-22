import { useMemo, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import type { Category, Product } from '../types'
import { products, getCategories } from '../data/products'
import { collectionIntros } from '../data/collections'
import Seo from '../components/ui/Seo'
import ProductGrid from '../components/product/ProductGrid'
import CollectionIntro from '../components/product/CollectionIntro'

type SortKey = 'featured' | 'price-asc' | 'price-desc'

// Filter order follows the shop design: All, then Lip care, Soaps, Creams, Perfume.
const FILTER_ORDER: Category[] = ['Lip Care', 'Soaps', 'Creams', 'Perfume']

export default function ShopPage() {
  const categories = getCategories()
  const location = useLocation()
  const requested = new URLSearchParams(location.search).get('category')
  const [sort, setSort] = useState<SortKey>('featured')

  // The URL is the single source of truth for the active filter (shareable/crawlable).
  const active: string =
    requested && categories.includes(requested as Category) ? requested : 'All'
  const filterHref = (category: string): string =>
    category === 'All' ? '/shop' : `/shop?category=${encodeURIComponent(category)}`

  const visible = useMemo(() => {
    const base =
      active === 'All' ? products : products.filter((product) => product.category === active)
    const sorted: Product[] = [...base]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    return sorted
  }, [active, sort])

  const intro =
    active === 'Soaps' ? collectionIntros.Soaps : active === 'Lip Care' ? collectionIntros.Lipglosses : null

  return (
    <>
      <Seo path="/shop" />

      {/* Header */}
      <section className="bg-blush-100 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">Shop the collection</h1>
          <p className="mt-3 text-muted">
            {products.length} products across lip care, soaps, creams and perfume.
          </p>
        </div>
      </section>

      <section className="bg-bone-50 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters + sort */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter products by category">
              {['All', ...FILTER_ORDER].map((category) => (
                <Link
                  key={category}
                  to={filterHref(category)}
                  aria-current={active === category ? 'page' : undefined}
                  className={`min-h-11 rounded-full border-[1.5px] px-5 py-2 text-sm font-bold transition-colors ${
                    active === category
                      ? 'border-burgundy-700 bg-burgundy-700 text-bone-50'
                      : 'border-burgundy-700 bg-bone-50 text-burgundy-700 hover:bg-blush-100'
                  }`}
                >
                  {category === 'Lip Care' ? 'Lip care' : category}
                </Link>
              ))}
            </div>

            <label className="flex items-center gap-2 text-sm text-muted">
              Sort
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="min-h-11 rounded-full border border-line bg-bone-50 px-4 font-sans text-sm text-ink"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>

          {/* Free-gift summary */}
          <div className="mt-6 rounded-[14px] bg-blush-100 px-5 py-4 text-[15px] text-ink">
            <strong className="font-bold text-copper">Free gifts:</strong> Lip care at 4, 7 and 12 ·
            Soaps buy 6 get 1 free · Creams buy 4
          </div>

          {intro ? <CollectionIntro intro={intro} className="mt-8" /> : null}

          <div className="mt-10">
            <ProductGrid products={visible} />
          </div>
        </div>
      </section>
    </>
  )
}
