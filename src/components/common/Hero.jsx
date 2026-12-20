import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'


function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[clamp(560px,85vh,820px)] flex items-end overflow-hidden bg-[#2a2520]"
      aria-label="Featured collection"
    >
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&h=1200&q=80"
          />
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&h=1100&q=80"
            alt=""
            className="w-full h-full object-cover object-[60%_18%] saturate-[0.72] brightness-[0.88] sepia-[0.08]"
            fetchPriority="high"
            decoding="async"
            width="1800"
            height="1100"
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,15,0.72)_0%,rgba(20,17,15,0.42)_38%,rgba(20,17,15,0.10)_72%,rgba(20,17,15,0.05)_100%),linear-gradient(180deg,rgba(20,17,15,0.10)_0%,rgba(20,17,15,0.05)_35%,rgba(20,17,15,0.35)_100%)]" />
      </div>

      <div className="container-width relative z-10 py-24 md:py-20 max-[768px]:py-[88px] max-[768px]:pb-14">
        <div className="max-w-[620px] max-[768px]:mx-auto max-[768px]:text-center hero-content">
          <p className="eyebrow text-[#eadfce] mb-5 hero-reveal" style={{ animationDelay: '80ms' }}>
            The Summer 2026 Collection
          </p>
          <h1
            className="luxury-font text-[clamp(44px,6vw,84px)] leading-[1.05] font-semibold tracking-[-0.01em] text-[#f7f2eb] mb-6 [text-wrap:balance] hero-reveal"
            style={{ animationDelay: '180ms' }}
          >
            Elegance in
            <br />
            Every Detail
          </h1>
          <p
            className="text-[18px] leading-[1.7] text-[#e6ddd1] max-w-[520px] mb-9 max-[768px]:mx-auto max-[480px]:text-[16px] hero-reveal"
            style={{ animationDelay: '300ms' }}
          >
            Discover considered essentials across fashion, beauty, and modern living&mdash;crafted
            for a life well lived.
          </p>
          <div className="hero-reveal" style={{ animationDelay: '420ms' }}>
            <Link className="btn-primary min-w-[200px]" to="/shop">
              Shop Collection
              <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />
            </Link>

          </div>
        </div>
      </div>

      <style>{`
        .hero-reveal {
          opacity: 0;
          transform: translateY(16px);
          animation: heroReveal 600ms ease forwards;
        }
        @keyframes heroReveal {
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-reveal {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
        @media (max-width: 768px) {
          .hero-content { margin-left: auto; margin-right: auto; text-align: center; }
        }
      `}</style>
    </section>
  )
}

export default Hero
