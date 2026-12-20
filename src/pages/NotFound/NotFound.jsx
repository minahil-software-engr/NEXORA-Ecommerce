import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function NotFound() {
  return (
    <section className="section min-h-[60vh] flex items-center" aria-labelledby="not-found-heading">
      <div className="container-width text-center">
        <p className="eyebrow mb-5">Page Not Found</p>
        <h1 id="not-found-heading" className="luxury-font text-[clamp(40px,5vw,64px)] leading-[1.1] font-semibold text-[#1a1816] mb-5">
          This page has moved on.
        </h1>
        <p className="text-[17px] leading-[1.7] text-[#5a5550] max-w-[520px] mx-auto mb-8">
          The page you are looking for is not available. Continue exploring the NEXORA collection.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link className="btn-primary" to="/shop">
            Shop Collection
            <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
          </Link>
          <Link className="min-h-[52px] px-7 inline-flex items-center justify-center border border-[#1a1816] text-[13px] font-semibold tracking-[0.12em] uppercase text-[#1a1816] hover:bg-[#1a1816] hover:text-[#f7f2eb] transition-all duration-200" to="/">
            Go Home
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
