import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SHOP_LINKS = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Fashion', to: '/shop?category=Fashion' },
  { label: 'Electronics', to: '/shop?category=Electronics' },
  { label: 'Beauty', to: '/shop?category=Beauty' },
  { label: 'Lifestyle', to: '/shop?category=Lifestyle' },
]

const COMPANY_LINKS = [
  { label: 'My Account', to: '/account' },
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/' },
  { label: 'Contact', to: '/contact' },
  { label: 'Work With Us', to: '/contact' },
]

const SUPPORT_LINKS = [
  { label: 'Contact Support', to: '/contact' },
  { label: 'Shipping Help', to: '/contact' },
  { label: 'Returns Help', to: '/contact' },
  { label: 'Privacy Enquiry', to: '/contact' },
]

const PAYMENT_METHODS = ['Visa', 'Mastercard', 'COD', 'JazzCash', 'Easypaisa']

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
    </svg>
  )
}

function YouTubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .61 5.8 3 3 0 0 0 2.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  )
}

function Footer() {
  const [year] = useState(() => new Date().getFullYear())
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="bg-[#14110f] text-[#d6d1ca] pt-20" id="contact" aria-labelledby="footer-brand">
      <div className="container-width">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_repeat(3,minmax(0,0.55fr))] gap-10 lg:gap-14 pb-12 border-b border-white/[0.12]">
          <div>
            <p className="luxury-font text-[32px] font-semibold tracking-[0.06em] text-[#f5f0e8] mb-1.5" id="footer-brand">
              NEXORA
            </p>
            <span className="block text-[11px] tracking-[0.24em] uppercase text-[#b9b1a5] mb-6">
              Luxury Lifestyle
            </span>
            <p className="text-[15px] leading-[1.8] text-[#cfc8bc] max-w-[340px] mb-7">
              A curated destination for modern luxury&mdash;where fashion, beauty, technology, and living
              meet with intention.
            </p>
            <div className="flex items-center gap-3" aria-label="Social media">
              <a className="w-10 h-10 rounded-full border border-white/[0.18] inline-flex items-center justify-center text-[#e6dfd4] hover:bg-[#c8a76a] hover:text-[#1a1816] hover:border-[#c8a76a] transition-all duration-200" href="https://www.instagram.com" target="_blank" rel="noreferrer noopener" aria-label="Instagram">
                <InstagramIcon width="18" height="18" />
              </a>
              <a className="w-10 h-10 rounded-full border border-white/[0.18] inline-flex items-center justify-center text-[#e6dfd4] hover:bg-[#c8a76a] hover:text-[#1a1816] hover:border-[#c8a76a] transition-all duration-200" href="https://www.facebook.com" target="_blank" rel="noreferrer noopener" aria-label="Facebook">
                <FacebookIcon width="18" height="18" />
              </a>
              <a className="w-10 h-10 rounded-full border border-white/[0.18] inline-flex items-center justify-center text-[#e6dfd4] hover:bg-[#c8a76a] hover:text-[#1a1816] hover:border-[#c8a76a] transition-all duration-200" href="https://www.youtube.com" target="_blank" rel="noreferrer noopener" aria-label="YouTube">
                <YouTubeIcon width="18" height="18" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#f0eae1] mb-[22px]">Shop</h3>
            <ul className="flex flex-col gap-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link className="text-[15px] leading-[1.6] text-[#c9c9c9] hover:text-[#c8a76a] transition-colors duration-200" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#f0eae1] mb-[22px]">Company</h3>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link className="text-[15px] leading-[1.6] text-[#c9c9c9] hover:text-[#c8a76a] transition-colors duration-200" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#f0eae1] mb-[22px]">Support</h3>
            <ul className="flex flex-col gap-3">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link className="text-[15px] leading-[1.6] text-[#c9c9c9] hover:text-[#c8a76a] transition-colors duration-200" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="min-h-[72px] py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <p className="text-[13px] leading-[1.7] text-[#b8b2a9]">
            &copy; {year} NEXORA. All rights reserved.
            <span className="block sm:inline sm:before:content-['\00a0\00b7\00a0'] text-[#c8a76a]">
              Designed &amp; developed by Minahil Rani
            </span>
          </p>
          <div className="flex items-center gap-2.5 flex-wrap" aria-label="Accepted payment methods">
            {PAYMENT_METHODS.map((method) => (
              <span key={method} className="inline-flex items-center justify-center min-h-[28px] px-2.5 border border-white/[0.18] text-[#d8d2c9] text-[10px] font-semibold tracking-[0.06em] uppercase bg-white/[0.02]" aria-label={method}>
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 w-12 h-12 rounded-full bg-[#1a1816] text-[#f7f2eb] inline-flex items-center justify-center shadow-[0_10px_24px_rgba(0,0,0,0.18)] border border-white/[0.12] z-[80] hover:bg-[#c8a76a] hover:text-[#1a1816] transition-all duration-200 ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
        aria-label="Back to top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </footer>
  )
}

export default Footer
