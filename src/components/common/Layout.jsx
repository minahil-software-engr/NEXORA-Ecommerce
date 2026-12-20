import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ArrowRight } from 'lucide-react'
import AnnouncementBar from './AnnouncementBar'
import Navbar from '../navbar/Navbar'
import Footer from '../footer/Footer'
import MiniDrawer from './MiniDrawer'
import SearchDrawer from './SearchDrawer'
import { formatPrice } from '../../utils/formatPrice'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function Layout({
  cartOpen,
  wishlistOpen,
  searchOpen,
  cartItems,
  cartCount,
  cartTotal,
  wishlistItems,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onCloseCart,
  onCloseWishlist,
  onCloseSearch,
  onQuantityChange,
  onRemoveFromCart,
  onRemoveFromWishlist,
  onAddToCart,
  children,
}) {
  return (
    <div className="bg-[#f6f1ea] min-h-screen overflow-x-clip">
      <ScrollToTop />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <AnnouncementBar />
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        onOpenCart={onOpenCart}
        onOpenWishlist={onOpenWishlist}
        onOpenSearch={onOpenSearch}
      />

      <main id="main-content" tabIndex={-1}>{children}</main>

      <Footer />

      <MiniDrawer open={cartOpen} onClose={onCloseCart} title="Your Bag">
        {cartItems.length === 0 ? (
          <p className="text-[16px] text-[#5a5550] leading-[1.7]">Your bag is empty. Discover something you love.</p>
        ) : (
          <div className="flex flex-col gap-5">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 pb-5 border-b border-[#e6ddd0]">
                <div className="w-[76px] h-[95px] flex-shrink-0 bg-[#e8e0d3] overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.alt || item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full inline-flex items-center justify-center text-[13px] text-[#8a6a2c]">
                      NEXORA
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#6a655f] mb-1">
                        {item.category || 'NEXORA'}
                      </p>
                      <p className="text-[15px] font-medium text-[#1a1816] leading-[1.5]">{item.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-[12px] text-[#8a6a2c] underline underline-offset-4 hover:text-[#1a1816] transition-colors duration-200 shrink-0"
                      aria-label={`Remove ${item.name} from bag`}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-3">
                    <div className="inline-flex items-center border border-[#ddd5c9]">
                      <button
                        type="button"
                        onClick={() => onQuantityChange(item.id, -1)}
                        disabled={Number(item.qty) <= 1}
                        className="w-8 h-8 inline-flex items-center justify-center text-[17px] text-[#1a1816] hover:bg-black/[0.04] disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-200"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        &minus;
                      </button>
                      <span className="w-8 text-center text-[14px] font-semibold text-[#1a1816] tabular-nums" aria-label={`Quantity ${item.qty}`}>
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuantityChange(item.id, 1)}
                        disabled={Number(item.qty) >= 99}
                        className="w-8 h-8 inline-flex items-center justify-center text-[17px] text-[#1a1816] hover:bg-black/[0.04] disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-200"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <p className="text-[15px] font-semibold text-[#1a1816] sm:whitespace-nowrap">
                      {formatPrice((Number(item.price) || 0) * item.qty)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2">
              <span className="text-[14px] font-medium text-[#1a1816]">Subtotal</span>
              <span className="text-[18px] font-semibold text-[#1a1816]">{formatPrice(cartTotal)}</span>
            </div>
            <p className="text-[13px] text-[#66605a] leading-[1.7]">Shipping and taxes calculated at checkout.</p>
            <Link className="btn-primary w-full mt-1" to="/checkout" onClick={onCloseCart}>
              Proceed to Checkout
              <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        )}
      </MiniDrawer>

      <MiniDrawer open={wishlistOpen} onClose={onCloseWishlist} title="Wishlist">
        {wishlistItems.length === 0 ? (
          <p className="text-[16px] text-[#5a5550] leading-[1.7]">Your wishlist is empty. Save the pieces you love.</p>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-[14px] text-[#5a5550] leading-[1.7]">
              {wishlistCount} saved {wishlistCount === 1 ? 'item' : 'items'}
            </p>
            <ul className="flex flex-col">
              {wishlistItems.map((item) => (
                <li key={item.id} className="flex gap-4 py-4 border-b border-[#e6ddd0]">
                  <div className="w-[76px] h-[95px] flex-shrink-0 bg-[#e8e0d3] overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.alt || item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="w-full h-full inline-flex items-center justify-center text-[13px] text-[#8a6a2c]">
                        NEXORA
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#6a655f] mb-1">
                          {item.category || 'NEXORA'}
                        </p>
                        <p className="text-[15px] font-medium text-[#1a1816] leading-[1.5]">{item.name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveFromWishlist(item.id)}
                        className="text-[12px] text-[#8a6a2c] underline underline-offset-4 hover:text-[#1a1816] transition-colors duration-200 shrink-0"
                        aria-label={`Remove ${item.name} from wishlist`}
                      >
                        Remove
                      </button>
                    </div>

                    <p className="text-[14px] text-[#6a655f] mt-1">{formatPrice(item.price)}</p>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="mt-3 inline-flex items-center gap-2 min-h-[44px] px-3.5 border border-[#1a1816] text-[11px] font-bold tracking-[0.1em] uppercase text-[#1a1816] transition-all duration-200 hover:bg-[#1a1816] hover:text-[#f7f2eb]"
                      aria-label={`Add ${item.name} to bag`}
                    >
                      Add to Bag
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </MiniDrawer>

      <SearchDrawer open={searchOpen} onClose={onCloseSearch} />

      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 2200,
          style: {
            background: '#1a1816',
            color: '#f7f2eb',
            fontSize: '14px',
            borderRadius: '2px',
          },
          success: {
            iconTheme: { primary: '#c8a76a', secondary: '#1a1816' },
          },
        }}
      />
    </div>
  )
}

export default Layout
