const ALUMNI_LOGOS = [
  {
    src: '/images/Alumni Cherie Blair.png',
    alt: 'Cherie Blair Foundation for Women'
  },
  {
    src: '/images/Alumni Mentoring Women in Business.png',
    alt: 'Mentoring Women in Business'
  }
]

/**
 * "Programme alumna" strip — partner programme logos, shown on the home page.
 */
export default function PipelineAlumniLogos() {
  return (
    <section className="bg-bone-50 pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 border-t border-line pt-14 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-16">
          <h2 className="font-display text-2xl font-bold text-ink">Programme alumna</h2>
          {ALUMNI_LOGOS.map((logo) => (
            <img
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              loading="lazy"
              className="h-20 w-auto max-w-[220px] object-contain sm:h-24"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
