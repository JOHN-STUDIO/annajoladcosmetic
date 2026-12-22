import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/formatCurrency'
import QuantitySelector from '../ui/QuantitySelector'
import ProductImage from '../product/ProductImage'

interface CartItemRowProps {
  product: Product
  quantity: number
}

export default function CartItemRow({ product, quantity }: CartItemRowProps) {
  const { setQuantity, remove } = useCart()
  const lineTotal = product.price * quantity

  return (
    <li className="flex gap-4 border-b border-line py-5">
      <Link
        to={`/product/${product.id}`}
        className="shrink-0"
        aria-label={`View ${product.name}`}
        tabIndex={-1}
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          aspect="aspect-square"
          fit="contain"
          className="size-20 rounded-[10px] bg-blush-100"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {/* Name + line total — name wraps (never hidden), total stays on its own column */}
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/product/${product.id}`}
            className="font-sans text-[15px] font-bold leading-snug text-ink hover:text-burgundy-700"
          >
            {product.name}
          </Link>
          <strong className="shrink-0 font-sans text-[15px] font-bold text-ink tabular-nums">
            {formatNaira(lineTotal)}
          </strong>
        </div>

        <div className="flex items-center justify-between gap-3">
          <QuantitySelector value={quantity} onChange={(qty) => setQuantity(product.id, qty)} />
          <button
            type="button"
            className="text-[13px] font-semibold text-muted underline-offset-2 transition-colors hover:text-burgundy-700 hover:underline"
            onClick={() => remove(product.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}
