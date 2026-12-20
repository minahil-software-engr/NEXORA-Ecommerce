import { Link } from 'react-router-dom'
import { ArrowRight, Clock3, Mail, MapPin } from 'lucide-react'
import SectionHeader from '../../components/common/SectionHeader'

const DETAILS = [
  { icon: Mail, title: 'Email', text: 'hello@nexora.pk' },
  { icon: Clock3, title: 'Support hours', text: 'Monday–Saturday, 9am–6pm' },
  { icon: MapPin, title: 'Studio', text: 'Lahore, Pakistan' },
]

function Contact() {
  return (
    <section className="section" aria-labelledby="contact-page-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="We Are Here"
          title="Contact NEXORA"
          subtitle="Questions about an order, a product, or a collaboration? We would love to hear from you."
          align="left"
          headingId="contact-page-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 lg:gap-14">
          <div className="bg-[#efe8dd] p-8 sm:p-10">
            <h2 className="luxury-font text-[30px] font-semibold text-[#1a1816] mb-4">
              A considered experience, always.
            </h2>
            <p className="text-[16px] leading-[1.8] text-[#5a5550] max-w-[520px] mb-7">
              Our team is available during business hours to help with product guidance,
              delivery questions, and returns.
            </p>
            <Link className="btn-primary" to="/shop">
              Explore the Collection
              <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>

          <ul className="flex flex-col gap-4">
            {DETAILS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4 bg-[#f1eae0] border border-[#ddd5c9] p-6">
                <span className="w-11 h-11 inline-flex items-center justify-center text-[#8a6a2c] flex-shrink-0" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.4} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6a655f] mb-1.5">
                    {title}
                  </p>
                  <p className="text-[16px] leading-[1.6] text-[#1a1816]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Contact
