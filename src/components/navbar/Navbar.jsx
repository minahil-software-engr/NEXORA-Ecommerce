import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, LayoutDashboard, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Contact', to: '/contact' },
]

const getFocusable = (root) => {
  if (!root) return []
  return Array.from(
    root.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null)
}

function Navbar({ cartCount = 0, wishlistCount = 0, onOpenSearch, onOpenCart, onOpenWishlist }) {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const drawerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('drawer-open')

    const focusables = getFocusable(drawerRef.current)
    if (focusables.length) focusables[0].focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const items = getFocusable(drawerRef.current)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.body.classList.remove('drawer-open')
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }

  const iconBtn =
    'relative w-11 h-11 inline-flex items-center justify-center text-[#1a1816] hover:text-[#8a6a2c] hover:bg-black/[0.04] transition-colors duration-200 rounded-[2px] flex-shrink-0'

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[rgba(246,241,234,0.98)] border-b border-[#ddd5c9] shadow-[0_4px_20px_rgba(26,24,22,0.06)]'
          : 'bg-[rgba(246,241,234,0.92)] border-b border-transparent'
      } backdrop-blur-[10px]`}
    >
      <div
        className={`container-width flex items-center justify-between gap-2 sm:gap-6 transition-[min-height] duration-200 ${
          scrolled ? 'min-h-[64px]' : 'min-h-[72px]'
        }`}
      >
        <button
          ref={toggleRef}
          type="button"
          className={`md:hidden ${iconBtn}`}
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
        </button>

        <Link className="flex flex-col items-start leading-none shrink-0" to="/" aria-label="NEXORA home">
          <span className="luxury-font text-[26px] sm:text-[30px] font-semibold tracking-[0.08em] text-[#1a1816]">
            NEXORA
          </span>
          <span className="hidden min-[400px]:block mt-[5px] text-[10px] font-medium tracking-[0.28em] uppercase text-[#5a5550]">
            Luxury Lifestyle
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[14px] font-medium tracking-[0.04em] text-[#1a1816] transition-colors duration-200 hover:text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-[#c8a76a] after:origin-left after:transition-transform after:duration-200 ${
                  isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          {isAdmin && (
            <Link
              to="/admin"
              className="hidden md:inline-flex items-center gap-2 min-h-[44px] px-3.5 border border-[#1a1816] text-[11px] font-bold tracking-[0.1em] uppercase text-[#1a1816] transition-all duration-200 hover:bg-[#1a1816] hover:text-[#f7f2eb]"
            >
              <LayoutDashboard size={15} strokeWidth={1.6} aria-hidden="true" />
              Admin
            </Link>
          )}

          <button
            type="button"
            className={iconBtn}
            aria-label="Search products"
            onClick={onOpenSearch}
          >
            <Search size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <Link
            className={`hidden sm:inline-flex ${iconBtn}`}
            to="/account"
            aria-label="Account"
          >
            <UserRound size={22} strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className={`hidden sm:inline-flex ${iconBtn}`}
            aria-label={`Wishlist, ${wishlistCount} items`}
            onClick={onOpenWishlist}
          >
            <Heart size={22} strokeWidth={1.5} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#c8a76a] text-[#1a1816] text-[10px] font-bold leading-[18px] text-center pointer-events-none">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className={iconBtn}
            aria-label={`Open cart, ${cartCount} items`}
            onClick={onOpenCart}
          >
            <ShoppingBag size={22} strokeWidth={1.5} aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#c8a76a] text-[#1a1816] text-[10px] font-bold leading-[18px] text-center pointer-events-none">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-[rgba(26,24,22,0.4)] z-[200] transition-opacity duration-200 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      >
        <aside
          id="mobile-navigation"
          ref={drawerRef}
          className={`fixed top-0 right-0 bottom-0 w-[min(86vw,360px)] bg-[#f6f1ea] z-[210] flex flex-col p-6 shadow-[-12px_0_32px_rgba(0,0,0,0.12)] transition-transform duration-[260ms] ease-out ${
            menuOpen ? 'translate-x-0 visible' : 'translate-x-full invisible'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between pb-6 border-b border-[#ddd5c9] mb-6">
            <Link className="luxury-font text-[26px] font-semibold tracking-[0.08em] text-[#1a1816]" to="/" onClick={() => setMenuOpen(false)}>
              NEXORA
            </Link>
            <button type="button" className={iconBtn} aria-label="Close menu" onClick={closeMenu}>
              <X size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav className="flex flex-col" aria-label="Mobile main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[16px] font-medium py-3.5 text-[#1a1816] border-b border-[#e8e1d7] hover:text-[#8a6a2c] transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="text-[16px] font-medium py-3.5 text-[#8a6a2c] border-b border-[#e8e1d7] hover:text-[#1a1816] transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                Admin Panel
              </Link>
            )}
          </nav>
          <div className="mt-8 flex items-center gap-3">
            <Link
              className="w-11 h-11 inline-flex items-center justify-center border border-[#ddd5c9] text-[#1a1816] hover:text-[#8a6a2c]"
              to="/account"
              aria-label="Account"
              onClick={() => setMenuOpen(false)}
            >
              <UserRound size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#ddd5c9] text-[#1a1816] hover:text-[#8a6a2c] relative"
              aria-label={`Wishlist, ${wishlistCount} items`}
              onClick={() => {
                onOpenWishlist?.()
                setMenuOpen(false)
              }}
            >
              <Heart size={20} strokeWidth={1.5} aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#c8a76a] text-[#1a1816] text-[10px] font-bold leading-[18px] text-center">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>
        </aside>
      </div>
    </header>
  )
}

export default Navbar
