import { site } from '../data/site'
import Seo from '../components/ui/Seo'
import { Link } from 'react-router-dom'

// "2348032324015" → "+234 803 232 4015"
function prettyPhone(digits: string): string {
  const m = digits.match(/^(\d{3})(\d{3})(\d{3})(\d{4})$/)
  return m ? `+${m[1]} ${m[2]} ${m[3]} ${m[4]}` : `+${digits}`
}

const CARDS = [
  {
    key: 'instagram',
    title: 'Instagram',
    label: 'New drops and restocks',
    value: `@${site.instagram.handle}`,
    href: site.instagram.url
  },
  {
    key: 'tiktok',
    title: 'TikTok',
    label: 'See the products in action',
    value: `@${site.tiktok.handle}`,
    href: site.tiktok.url
  },
  {
    key: 'email',
    title: 'Email',
    label: 'For longer questions',
    value: 'Write to us',
    href: `mailto:${site.email}`
  }
]

export default function ContactPage() {
  return (
    <>
      <Seo path="/contact" />

      <section className="bg-bone-50 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          {/* WhatsApp panel */}
          <div
            className="flex flex-col items-start justify-center gap-5 rounded-[20px] px-8 py-12 text-bone-50 sm:px-12"
            style={{ background: '#0B5548' }}
          >
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
              Talk to us on WhatsApp
            </h1>
            <p className="text-[17px] leading-relaxed text-bone-50/90">
              The fastest way to order, track a delivery or get a product recommendation.
            </p>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center rounded-full bg-bone-50 px-7 py-3.5 text-[15px] font-bold transition-opacity hover:opacity-90"
              style={{ color: '#0B5548' }}
            >
              Start a chat
            </a>
            <span className="text-bone-50/90">{prettyPhone(site.whatsappNumber)}</span>
          </div>

          {/* Channels */}
          <div className="flex flex-col justify-center gap-4">
            {CARDS.map((card) => (
              <a
                key={card.key}
                href={card.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-line bg-bone-50 px-7 py-6 transition-colors hover:border-burgundy-500"
              >
                <span className="flex flex-col gap-1">
                  <strong className="font-display text-xl font-bold text-ink">{card.title}</strong>
                  <span className="text-muted">{card.label}</span>
                </span>
                <span className="font-bold text-burgundy-700">{card.value}</span>
              </a>
            ))}
            <p className="pt-2 text-muted">
              Ordering question?{' '}
              <Link to="/faq" className="font-bold text-burgundy-700 hover:underline">
                Check the help page
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
