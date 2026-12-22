import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { WhatsAppIcon } from '../ui/icons'

const SHOP_LINKS = [
  { to: '/shop?category=Lip%20Care', label: 'Lip care' },
  { to: '/shop?category=Soaps', label: 'Soaps' },
  { to: '/shop?category=Creams', label: 'Creams' },
  { to: '/shop?category=Perfume', label: 'Perfume' }
]

const HELP_LINKS = [
  { to: '/faq', label: 'How to order' },
  { to: '/faq', label: 'Delivery' },
  { to: '/contact', label: 'Contact us' },
  { to: '/about', label: 'Our story' }
]

const HEADING = 'text-[13px] font-sans font-bold uppercase tracking-[0.12em] text-copper-light'
const LINK = 'text-sm text-bone-50/85 transition-colors hover:text-bone-50'

export default function Footer() {
  const chatHref = `https://wa.me/${site.whatsappNumber}`

  return (
    <footer className="bg-burgundy-900 text-bone-50">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-10">
          {/* Brand */}
          <div className="flex max-w-sm flex-col items-start gap-4">
            <p className="font-display text-2xl font-bold">{site.brandName}</p>
            <p className="text-sm leading-relaxed text-bone-50/85">
              Lip, body and hair care. Order on WhatsApp, pay by bank transfer, delivered across
              Nigeria.
            </p>
            <a
              href={chatHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-bone-50 px-5 py-3 text-sm font-bold text-burgundy-900 transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon size={18} className="text-whatsapp" />
              Chat on WhatsApp
            </a>
          </div>

          <nav aria-label="Shop" className="flex flex-col gap-3">
            <h2 className={HEADING}>Shop</h2>
            {SHOP_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className={LINK}>
                {link.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Help" className="flex flex-col gap-3">
            <h2 className={HEADING}>Help</h2>
            {HELP_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className={LINK}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className={HEADING}>Follow</h2>
            <a href={site.instagram.url} target="_blank" rel="noreferrer" className={LINK}>
              Instagram
            </a>
            <a href={site.tiktok.url} target="_blank" rel="noreferrer" className={LINK}>
              TikTok
            </a>
            <a href={`mailto:${site.email}`} className={`${LINK} break-all`}>
              {site.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-bone-50/15 px-6 py-6 text-center">
        <p className="text-[13px] text-bone-50/70">
          © {new Date().getFullYear()} {site.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
