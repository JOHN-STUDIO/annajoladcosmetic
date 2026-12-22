import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { site } from '../../data/site'
import { useCart } from '../../context/CartContext'
import Logo from '../ui/Logo'
import { CartIcon, CloseIcon, MenuIcon, WhatsAppIcon, InstagramIcon, TikTokIcon } from '../ui/icons'

interface NavItem {
  to: string
  label: string
}

// Primary navigation — category links point at the shop's real filter params.
const NAV_LINKS: NavItem[] = [
  { to: '/shop', label: 'Shop all' },
  { to: '/shop?category=Lip%20Care', label: 'Lip care' },
  { to: '/shop?category=Soaps', label: 'Soaps' },
  { to: '/shop?category=Creams', label: 'Creams' },
  { to: '/shop?category=Perfume', label: 'Perfume' },
  { to: '/about', label: 'Our story' },
  { to: '/faq', label: 'Help' },
  { to: '/contact', label: 'Contact' }
]

export default function Navbar() {
  const { totalItems, openCart } = useCart()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  const current = `${location.pathname}${location.search}`
  const isActive = (to: string): boolean => {
    if (to === '/shop') return location.pathname === '/shop' && !location.search
    return current === to
  }

  return (
    <header className="sticky top-0 z-30">
      <nav
        className={`border-b border-line transition-all duration-300 ${scrolled ? 'bg-bone-50/95 shadow-card backdrop-blur-sm' : 'bg-bone-50'}`}
        aria-label="Main navigation"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-w-0 shrink items-center focus-visible:outline-none"
            aria-label="Anna J'olad Cosmetics — home"
          >
            <Logo imgClassName="h-10 min-[420px]:h-12" />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-6 xl:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`py-2 text-[15px] font-sans transition-colors ${
                  isActive(link.to)
                    ? 'font-semibold text-burgundy-700'
                    : 'text-ink hover:text-burgundy-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-burgundy-700 px-4 py-2.5 text-sm font-bold text-bone-50 transition-all duration-200 hover:bg-burgundy-800 active:scale-95"
              aria-label={`Open bag, ${totalItems} item${totalItems === 1 ? '' : 's'}`}
              onClick={openCart}
            >
              <CartIcon size={18} />
              <span className="hidden min-[400px]:inline">Bag</span>
              {totalItems > 0 ? (
                <span
                  key={totalItems}
                  className="cart-badge-pop grid min-w-5 place-items-center rounded-full bg-bone-50 px-1 text-[11px] font-bold text-burgundy-700"
                >
                  {Math.min(totalItems, 99)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line bg-bone-50 text-ink transition-all duration-200 hover:border-burgundy-500 hover:text-burgundy-700 active:scale-90 xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile / tablet menu — full navigation */}
      {menuOpen ? (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bone-50 px-6 pb-10 pt-5">
          <div className="flex items-center justify-between">
            <Logo imgClassName="h-11" />
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line text-ink transition-all duration-200 hover:border-burgundy-500 hover:text-burgundy-700 active:scale-90"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col divide-y divide-line">
            <Link
              to="/"
              className={`py-4 font-display text-2xl ${location.pathname === '/' ? 'font-bold text-burgundy-700' : 'text-ink'}`}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`py-4 font-display text-2xl ${isActive(link.to) ? 'font-bold text-burgundy-700' : 'text-ink'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex gap-4">
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full border border-line text-whatsapp transition-colors hover:bg-bone-200"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={22} />
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full border border-line text-burgundy-600 transition-colors hover:bg-bone-200"
              aria-label={`Follow on Instagram ${site.instagram.handle}`}
            >
              <InstagramIcon size={22} />
            </a>
            <a
              href={site.tiktok.url}
              target="_blank"
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-bone-200"
              aria-label={`Follow on TikTok ${site.tiktok.handle}`}
            >
              <TikTokIcon size={22} />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
