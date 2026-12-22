import { testimonials } from '../../data/testimonials'
import TestimonialCard from '../testimonials/TestimonialCard'
import Reveal from '../ui/Reveal'

export default function TestimonialsSection() {
  const visible = testimonials.slice(0, 3)

  return (
    <section className="bg-bone-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">What customers say</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-3">
          {visible.map((testimonial, index) => (
            <Reveal key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} index={index + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
