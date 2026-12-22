import { Link } from 'react-router-dom'
import type { Testimonial } from '../../types'
import { products } from '../../data/products'

interface TestimonialCardProps {
  testimonial: Testimonial
  /** Position in the list, shown as a numbered badge (1, 2, 3 …). */
  index: number
}

export default function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  // Resolve the referenced product (by name) for the "Shop" link.
  const product = testimonial.product
    ? products.find((p) => p.name === testimonial.product)
    : undefined

  return (
    <figure className="flex h-full flex-col justify-between gap-6 rounded-[16px] border border-line bg-bone-50 p-7">
      <blockquote className="font-display text-xl leading-snug text-ink">
        “{testimonial.quote}”
      </blockquote>

      <figcaption className="flex items-center gap-3.5">
        <span
          className="grid shrink-0 place-items-center rounded-full bg-blush-100 font-display text-lg font-bold text-burgundy-700"
          style={{ width: 52, height: 52 }}
          aria-hidden="true"
        >
          {index}
        </span>
        <span className="min-w-0">
          <span className="block font-sans font-bold text-ink">{testimonial.name}</span>
          {product ? (
            <Link to={`/product/${product.id}`} className="text-sm text-burgundy-700 hover:underline">
              Shop {product.name}
            </Link>
          ) : testimonial.product ? (
            <span className="text-sm text-muted">{testimonial.product}</span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  )
}
