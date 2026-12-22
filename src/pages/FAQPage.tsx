import { useState } from 'react'
import { faqItems } from '../data/faq'
import { site } from '../data/site'
import Seo from '../components/ui/Seo'
import FAQItem from '../components/faq/FAQItem'
import { WhatsAppIcon } from '../components/ui/icons'

// Group the existing FAQ entries into the two sections shown in the design.
const GROUPS: Array<{ title: string; ids: string[] }> = [
  {
    title: 'Ordering and delivery',
    ids: ['place-order', 'whatsapp-ordering', 'delivery-time', 'multiple-products', 'contact-brand']
  },
  {
    title: 'Products',
    ids: ['products-offered', 'which-product', 'ingredients']
  }
]

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(faqItems.length > 0 ? faqItems[0].id : null)

  return (
    <>
      <Seo path="/faq" />

      <section className="bg-blush-100 py-14 text-center sm:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">How can we help?</h1>
          <p className="mt-3 text-muted">Quick answers on ordering, delivery and our products.</p>
        </div>
      </section>

      <section className="bg-bone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-12 px-4 sm:px-6 lg:px-8">
          {GROUPS.map((group) => {
            const items = group.ids
              .map((id) => faqItems.find((item) => item.id === id))
              .filter((item): item is NonNullable<typeof item> => Boolean(item))
            if (items.length === 0) return null
            return (
              <div key={group.title}>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">{group.title}</h2>
                <div className="mt-5 space-y-3">
                  {items.map((item) => (
                    <FAQItem
                      key={item.id}
                      item={item}
                      isOpen={item.id === openId}
                      onToggle={(id) => setOpenId(openId === id ? null : id)}
                    />
                  ))}
                </div>
              </div>
            )
          })}

          {/* Still have a question? */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-[16px] bg-blush-100 px-7 py-7 sm:flex-row sm:items-center">
            <strong className="font-display text-xl font-bold text-ink">Still have a question?</strong>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
