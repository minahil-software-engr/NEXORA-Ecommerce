import { Truck, RotateCcw, CreditCard, Headphones } from 'lucide-react'

const ITEMS = [
  { icon: Truck, title: 'Free Shipping', text: 'On orders over Rs. 5,000' },
  { icon: RotateCcw, title: 'Easy Returns', text: '14-day hassle-free returns' },
  { icon: CreditCard, title: 'Secure Payment', text: 'Trusted, encrypted checkout' },
  { icon: Headphones, title: '24/7 Support', text: 'Here when you need us' },
]

function TrustStrip() {
  return (
    <div className="bg-[#f2ebe1] border-t border-[#ddd5c9] border-b border-[#2a2622] py-7" aria-label="Store benefits">
      <div className="container-width grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div className="flex items-start gap-3.5" key={title}>
            <div className="text-[#8a6a2c] shrink-0 mt-0.5" aria-hidden="true">
              <Icon size={24} strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#1a1816] mb-1 leading-[1.3]">{title}</p>
              <p className="text-[13px] text-[#5a5550] leading-[1.6]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrustStrip
