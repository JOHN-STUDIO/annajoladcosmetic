import Reveal from '../ui/Reveal'

const STEPS = [
  {
    title: 'Fill your bag',
    text: 'Add products and watch your free-gift progress climb as you go.'
  },
  {
    title: 'Send it on WhatsApp',
    text: 'Your order is written out for you. Just press send and we confirm the details.'
  },
  {
    title: 'Pay and receive',
    text: 'Pay by bank transfer. Delivery takes 24–72 hours after production.'
  }
]

export default function HowItWorks() {
  return (
    <section className="bg-bone-50 pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[20px] bg-blush-100 px-6 py-12 sm:px-12 sm:py-14">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">Order in three steps</h2>

            <ol className="mt-10 grid gap-8 sm:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-2">
                  <span className="font-display text-4xl font-bold text-copper">{index + 1}</span>
                  <h3 className="font-display text-xl font-bold text-ink">{step.title}</h3>
                  <p className="leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
