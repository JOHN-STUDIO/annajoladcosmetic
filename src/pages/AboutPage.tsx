import { Link } from 'react-router-dom'
import { site } from '../data/site'
import Seo from '../components/ui/Seo'
import ProductImage from '../components/product/ProductImage'

const VALUES = [
  {
    title: 'Natural ingredients',
    text: 'Shea butter, cocoa butter, raw honey, plant oils and brown sugar, in short, honest lists.'
  },
  {
    title: 'Cruelty free',
    text: 'Our products are never tested on animals.'
  },
  {
    title: 'Trust that lasts',
    text: 'We want you to trust our products enough to pass that trust down the generations.'
  }
]

export default function AboutPage() {
  return (
    <>
      <Seo path="/about" />

      {/* Hero */}
      <section className="bg-blush-100">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <h1 className="font-display text-4xl font-bold leading-[1.12] text-ink sm:text-5xl">
              Made with care for skin, body and hair
            </h1>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
              {site.aboutBrand.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[20px] bg-bone-50 shadow-card">
            <ProductImage
              src={site.founder.image}
              alt={`${site.founder.name} — ${site.founder.role}`}
              aspect="aspect-[4/5]"
              fit="contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-bone-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {VALUES.map((value) => (
            <div key={value.title} className="border-t-2 border-copper pt-5">
              <h2 className="font-display text-2xl font-bold text-ink">{value.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bone-50 pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] bg-burgundy-700 px-8 py-12 text-bone-50 sm:flex-row sm:items-center sm:px-12">
            <h2 className="font-display text-3xl font-bold">Find your everyday favourite</h2>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center rounded-full bg-bone-50 px-7 py-3.5 text-[15px] font-bold text-burgundy-900 transition-opacity hover:opacity-90"
            >
              Shop the collection
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
