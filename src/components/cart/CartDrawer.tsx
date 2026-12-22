import { useEffect } from 'react'
import { useCart } from '../../context/CartContext'
import { getProductById } from '../../data/products'
import { formatNaira } from '../../utils/formatCurrency'
import { getGiftStatus } from '../../utils/gifts'
import type { OrderLine } from '../../utils/whatsapp'
import CartItemRow from './CartItemRow'
import WhatsAppButton from '../whatsapp/WhatsAppButton'
import Button from '../ui/Button'
import { CartIcon, CloseIcon } from '../ui/icons'

export default function CartDrawer() {
  const { lines, totalItems, subtotal, isOpen, closeCart, clear } = useCart()

  const orderLines: OrderLine[] = lines.flatMap((line) => {
    const product = getProductById(line.productId)
    return product ? [{ name: product.name, quantity: line.quantity, price: product.price }] : []
  })

  const gift = getGiftStatus(lines)
  const totalEarned = gift.active.reduce((sum, line) => sum + line.earned, 0)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, closeCart])

  const empty = (
    <div className="flex flex-col items-center justify-center gap-6 px-8 py-16 text-center">
      <span className="text-burgundy-300">
        <CartIcon size={44} />
      </span>
      <h2 className="font-display text-2xl font-bold text-ink">Your bag is empty</h2>
      <p className="max-w-sm text-sm leading-relaxed text-muted">
        Add a few beauty essentials and they will show up here, ready to order on WhatsApp.
      </p>
      <Button to="/shop" variant="primary" onClick={closeCart}>
        Shop the collection
      </Button>
    </div>
  )

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`cart-drawer fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-bone-50 shadow-lift ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-ink">
            Your bag{totalItems > 0 ? ` (${totalItems})` : ''}
          </h2>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition-all duration-200 hover:border-burgundy-500 hover:text-burgundy-700 active:scale-90"
            aria-label="Close bag"
            onClick={closeCart}
          >
            <CloseIcon size={18} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex-1 overflow-y-auto pb-10">{empty}</div>
        ) : (
          <>
            {gift.primary ? (
              <div className="flex flex-col gap-2 border-b border-line bg-blush-100 px-5 py-4 text-sm sm:px-6">
                <strong className="font-bold text-ink">{gift.primary.message}</strong>
                <div className="h-2 overflow-hidden rounded-full bg-bone-50">
                  <div
                    className="h-full rounded-full bg-copper transition-[width] duration-300"
                    style={{ width: `${gift.primary.pct}%` }}
                  />
                </div>
                {totalEarned > 0 ? (
                  <span className="font-semibold text-copper">
                    🎁 {totalEarned} free gift{totalEarned > 1 ? 's' : ''} unlocked — we'll add{' '}
                    {totalEarned > 1 ? 'them' : 'it'} to your order.
                  </span>
                ) : null}
              </div>
            ) : null}

            <div className="flex-1 overflow-y-auto px-5 py-2 sm:px-6">
              <ul>
                {lines.flatMap((line) => {
                  const product = getProductById(line.productId)
                  return product
                    ? [<CartItemRow key={line.productId} product={product} quantity={line.quantity} />]
                    : []
                })}
              </ul>
              <button
                type="button"
                className="mt-5 text-[13px] font-semibold text-muted underline decoration-line underline-offset-2 transition-colors hover:text-burgundy-700"
                onClick={clear}
              >
                Clear bag
              </button>
            </div>

            <footer className="border-t border-line bg-bone-50 px-5 py-5 sm:px-6">
              <div className="flex items-center justify-between text-lg">
                <span className="font-sans text-muted">Subtotal</span>
                <strong className="font-sans font-bold text-ink tabular-nums">
                  {formatNaira(subtotal)}
                </strong>
              </div>
              <p className="mt-1.5 text-[13px] text-muted">
                Delivery fee and bank details are confirmed on WhatsApp.
              </p>

              <div className="mt-4">
                <WhatsAppButton lines={orderLines} label="Send order on WhatsApp" size="lg" className="w-full" />
              </div>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}
