import { site } from '../../data/site'

/**
 * "Coming soon" banner for the upcoming face-care range (home page).
 * Deep-wine panel: pipeline photo on the left, write-up + WhatsApp CTA on the right.
 */
export default function FaceCareSection() {
  return (
    <section className="bg-bone-50 pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col overflow-hidden rounded-[20px] bg-burgundy-900 text-bone-50 lg:flex-row">
          <div className="lg:w-1/2">
            <img
              src="/images/products/products in the pipeline.jpeg"
              alt="The upcoming face care range"
              loading="lazy"
              decoding="async"
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
          </div>

          <div className="flex flex-col items-start justify-center gap-4 px-6 py-10 sm:px-12 lg:w-1/2">
            <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-copper-light">
              Coming soon
            </span>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Our face care range</h2>
            <p className="leading-relaxed text-bone-50/85">
              Carrot glow facial oil, foaming cleanser, Glowlift scrub, toner and cream, niacinamide
              serum and kojic acid soap.
            </p>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center rounded-full bg-bone-50 px-6 py-3.5 text-[15px] font-bold text-burgundy-900 transition-opacity hover:opacity-90"
            >
              Tell me when it launches
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
