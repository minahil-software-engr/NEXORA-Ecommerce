import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'


function PromoBanner() {
  return (
    <section className="relative min-h-[520px] flex items-center overflow-hidden bg-[#2a2520] my-16 md:my-24 isolate" aria-labelledby="editorial-heading">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&h=1000&q=80"
          alt=""
          loading="lazy"
          decoding="async"
          width="1800"
          height="1000"
          className="w-full h-full object-cover object-center saturate-[0.55] brightness-[0.72]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,15,0.62)_0%,rgba(20,17,15,0.38)_40%,rgba(20,17,15,0.20)_100%)]" />
      </div>

      <div className="container-width relative z-10 py-[72px]">
        <div className="max-w-[640px]">
          <p className="eyebrow text-[#eadfce] mb-[18px]">The NEXORA Edit</p>
          <h2
            id="editorial-heading"
            className="luxury-font text-[clamp(36px,5vw,64px)] leading-[1.08] font-semibold text-[#f7f2eb] mb-5 [text-wrap:balance]"
          >
            Designed for the
            <br />
            Life You Lead
          </h2>
          <p className="text-[17px] leading-[1.75] text-[#e6ddd1] max-w-[520px] mb-8">
            A curated expression of modern luxury&mdash;where timeless design meets everyday ease.
          </p>
          <Link to="/categories" className="btn-outline-light">
            Explore the Edit
            <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
          </Link>

        </div>
      </div>
    </section>
  )
}

export default PromoBanner
