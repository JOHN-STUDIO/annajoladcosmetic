import { NavLink } from 'react-router-dom'
import { site } from '../../data/site'
import { useCart } from '../../context/CartContext'
import { CartIcon, WhatsAppIcon } from '../ui/icons'

/** SVG home (house) glyph to match the outline icon set. */
function HomeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.5 L12 4 l8 6.5 V20 h-5 v-6 h-6 v6 H4 Z" />
    </svg>
  )
}

/** Shop (storefront) glyph. */
function ShopGlyph({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9 h16 v10 a1 1 0 0 1-1 1 H5 a1 1 0 0 1-1-1 Z" />
      <path d="M4 9 l1.2-4.2 A1 1 0 0 1 6.2 4 h11.6 a1 1 0 0 1 1 .8 L20 9" />
      <path d="M9 13 h6" />
    </svg>
  )
}

const linkBase =
  'flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-sans font-bold transition-colors'

/**
 * Fixed bottom navigation on phones: Home · Shop · Bag · WhatsApp.
 * Hidden from large screens, where the full header navigation is visible.
 */
export default function MobileBottomBar() {
  const { totalItems, openCart } = useCart()

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-bone-50/95 backdrop-blur-sm lg:hidden"
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) => `${linkBase} ${isActive ? 'text-burgundy-700' : 'text-ink'}`}
      >
        <HomeIcon />
        Home
      </NavLink>

      <NavLink
        to="/shop"
        className={({ isActive }) => `${linkBase} ${isActive ? 'text-burgundy-700' : 'text-ink'}`}
      >
        <ShopGlyph />
        Shop
      </NavLink>

      <button type="button" onClick={openCart} className={`${linkBase} relative text-ink`}>
        <span className="relative">
          <CartIcon size={22} />
          {totalItems > 0 ? (
            <span className="absolute -right-2.5 -top-2 grid min-w-4.5 place-items-center rounded-full bg-burgundy-700 px-1 text-[10px] font-bold text-bone-50">
              {Math.min(totalItems, 99)}
            </span>
          ) : null}
        </span>
        Bag
      </button>

      <a
        href={`https://wa.me/${site.whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        className={`${linkBase} text-whatsapp`}
      >
        <WhatsAppIcon size={21} />
        WhatsApp
      </a>
    </nav>
  )
}
