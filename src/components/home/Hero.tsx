import Button from '../ui/Button'
import HeroSlideshow from './HeroSlideshow'

export default function Hero() {
  return (
    <section className="bg-blush-100">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 min-[480px]:py-14 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-20">
        {/* Copy — below the image on mobile */}
        <div className="order-2 max-w-xl lg:order-1">
          <h1
            className="hero-enter font-display text-[2rem] font-bold leading-[1.1] text-ink min-[480px]:text-5xl sm:text-[3.4rem]"
            style={{ animationDelay: '40ms' }}
          >
            Beauty essentials for your{' '}
            <em className="font-medium italic text-copper">everyday glow</em>
          </h1>

          <p
            className="hero-enter mt-6 max-w-md text-[17px] leading-relaxed text-muted"
            style={{ animationDelay: '90ms' }}
          >
            Sweetlips glosses, handcrafted soaps, rich creams and perfume. Pick your favourites and
            order on WhatsApp.
          </p>

          <div
            className="hero-enter mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap"
            style={{ animationDelay: '150ms' }}
          >
            <Button to="/shop" variant="primary" size="lg" className="w-full justify-center min-[480px]:w-auto">
              Shop the collection
            </Button>
            <Button to="/about" variant="outline" size="lg" className="w-full justify-center min-[480px]:w-auto">
              Our story
            </Button>
          </div>

          <p className="hero-enter mt-6 text-sm text-muted" style={{ animationDelay: '210ms' }}>
            Lip gloss from ₦2,000 · Delivery 24–72 hours after production
          </p>
        </div>

        {/* Image — auto-rotating slideshow (hero-1 … hero-4 in /public/images) */}
        <div className="relative order-1 lg:order-2">
          <div
            aria-hidden="true"
            className="absolute inset-[-0.75rem] rounded-[24px] bg-blush-200/70 min-[480px]:inset-[-1.25rem]"
          />
          <div className="relative overflow-hidden rounded-[20px] shadow-card">
            <HeroSlideshow />
          </div>
        </div>
      </div>
    </section>
  )
}
