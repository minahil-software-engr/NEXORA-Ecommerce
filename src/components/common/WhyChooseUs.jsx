import { Gem, Package, RefreshCw, ShieldCheck } from 'lucide-react'
import SectionHeader from './SectionHeader'

const FEATURES = [
  {
    icon: Gem,
    title: 'Curated Quality',
    text: 'Every piece is selected for craftsmanship, materials, and lasting value.',
  },
  {
    icon: Package,
    title: 'Thoughtful Delivery',
    text: 'Carefully packaged and shipped with complimentary delivery on qualifying orders.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    text: 'A simple 14-day return process, designed to give you confidence in every purchase.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    text: 'Protected payments and trusted methods, from cards to cash on delivery.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section" aria-labelledby="why-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="The NEXORA Promise"
          title="Why Choose Us"
          subtitle="Considered details, from the products we select to the experience you receive."
          align="center"
          headingId="why-heading"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div className="px-2 pt-2" key={title}>
              <div className="w-12 h-12 inline-flex items-center justify-center text-[#8a6a2c] mb-5" aria-hidden="true">
                <Icon size={32} strokeWidth={1.4} />
              </div>
              <h3 className="text-[18px] font-semibold text-[#1a1816] mb-2.5 leading-[1.3]">{title}</h3>
              <p className="text-[15px] leading-[1.75] text-[#5a5550] max-w-[280px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
