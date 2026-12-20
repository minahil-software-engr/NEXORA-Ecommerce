import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import SectionHeader from './SectionHeader'

const TESTIMONIALS = [
  {
    quote: 'The quality feels genuinely premium. From the packaging to the fabric, every detail was considered.',
    author: 'Ayesha K.',
    meta: 'Lahore, Pakistan',
  },
  {
    quote: 'NEXORA has become my go-to for gifts. The selection is refined and the delivery experience is seamless.',
    author: 'Mariam R.',
    meta: 'Karachi, Pakistan',
  },
  {
    quote: 'Beautiful products, honest descriptions, and a checkout I can trust. It feels like a luxury brand should.',
    author: 'Sara N.',
    meta: 'Islamabad, Pakistan',
  },
]

function Testimonials() {
  const [index, setIndex] = useState(0)
  const total = TESTIMONIALS.length
  const goPrev = () => setIndex((i) => (i - 1 + total) % total)
  const goNext = () => setIndex((i) => (i + 1) % total)
  const current = TESTIMONIALS[index]

  return (
    <section className="section bg-[#efe8dd]" aria-labelledby="testimonials-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="Voices of NEXORA"
          title="Loved by Our Community"
          subtitle="Trusted by customers who value quality, care, and timeless design."
          align="center"
          headingId="testimonials-heading"
        />

        <div className="max-w-[920px] mx-auto text-center" role="region" aria-roledescription="carousel" aria-label="Customer testimonials">

          <div className="px-6 pt-4" aria-live="polite">
            <div className="inline-flex gap-1 text-[#9a7a43] mb-7" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" stroke="currentColor" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="luxury-font text-[clamp(24px,3.2vw,38px)] leading-[1.45] text-[#1a1816] mb-7 [text-wrap:balance]">
              “{current.quote}”
            </blockquote>
            <p className="text-[14px] font-semibold tracking-[0.08em] uppercase text-[#1a1816] mb-1.5">{current.author}</p>
            <p className="text-[14px] text-[#5a5550]">{current.meta}</p>
          </div>

          <div className="mt-9 flex items-center justify-center gap-4">
            <button
              type="button"
              className="w-12 h-12 border border-[#ddd5c9] inline-flex items-center justify-center text-[#1a1816] bg-transparent hover:bg-[#1a1816] hover:text-white hover:border-[#1a1816] transition-all duration-200"
              aria-label="Previous testimonial"
              onClick={goPrev}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="inline-flex items-center gap-2.5" aria-label="Testimonial position">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className="min-w-6 min-h-6 inline-flex items-center justify-center"
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      i === index ? 'bg-[#8a6a2c] scale-125' : 'bg-[#cfc6b8] hover:bg-[#9a9388]'
                    }`}
                  />
                </button>

              ))}
            </div>
            <button
              type="button"
              className="w-12 h-12 border border-[#ddd5c9] inline-flex items-center justify-center text-[#1a1816] bg-transparent hover:bg-[#1a1816] hover:text-white hover:border-[#1a1816] transition-all duration-200"
              aria-label="Next testimonial"
              onClick={goNext}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
