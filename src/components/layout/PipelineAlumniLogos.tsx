import Reveal from '../ui/Reveal'

const ALUMNI_LOGOS = [
  {
    src: '/images/Alumni Cherie Blair.png',
    alt: 'Cherie Hair Foundation for Women',
  },
  {
    src: '/images/Alumni Mentoring Women in Business.png',
    alt: 'Mentoring Women in Business',
  },
]

/**
 * Site-wide "Alumni partners" section, shown directly under the
 * "Products in the Pipeline" banner and before the footer.
 * Displays two smaller logos side by side with "Alumni" heading above.
 */
export default function PipelineAlumniLogos() {
  return (
    <section className="bg-bone-100 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Alumni
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 items-center justify-center">
            {ALUMNI_LOGOS.map((logo) => (
              <div key={logo.src} className="text-center flex flex-col items-center">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="w-full h-auto max-w-xs sm:max-w-sm object-contain mx-auto"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}