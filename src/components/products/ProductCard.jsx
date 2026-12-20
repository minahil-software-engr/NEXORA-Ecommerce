import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { formatPrice } from '../../utils/formatPrice'

const BADGE_STYLES = {
  New: 'bg-[#1a1816] text-[#f7f2eb]',
  Bestseller: 'bg-[#1a1816] text-[#f7f2eb]',
  Sale: 'bg-[#c8a76a] text-[#1a1816]',
}

const normalizeBadge = (badge) => {
  if (!badge) return null
  const value = String(badge).trim().toLowerCase()
  if (value === 'new' || value === 'new arrival' || value === 'just in') return 'New'
  if (value === 'bestseller' || value === 'best seller') return 'Bestseller'
  if (value === 'sale') return 'Sale'
  // "Popular", "Trending", "Featured" are intentionally removed per design system.
  return null
}

function RatingStars({ rating }) {
  const rounded = Math.round(Number(rating) || 0)
  return (
    <div className="inline-flex items-center gap-0.5 text-[#9a7a43]" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={14}
          fill={index < rounded ? 'currentColor' : 'none'}
          stroke="currentColor"
        />
      ))}
    </div>
  )
}

function ProductCard({ product, wished, onToggleWishlist, onAddToCart }) {
  const [localWished, setLocalWished] = useState(false)
  const isWished = typeof wished === 'boolean' ? wished : localWished

  const {
    name,
    category,
    price,
    oldPrice,
    rating,
    reviews,
    badge,
    label,
    image,
    hoverImage,
    alt,
    href,
  } = product

  const productHref = href || (product.id ? `/product/${product.id}` : '/shop')
  const hasDiscount = Number(oldPrice) > Number(price)

  const discountPercent = hasDiscount
    ? Math.round(((Number(oldPrice) - Number(price)) / Number(oldPrice)) * 100)
    : 0
  const safeBadge = normalizeBadge(badge || label)

  const handleWishlist = () => {
    if (onToggleWishlist) {
      onToggleWishlist(product)
    } else {
      setLocalWished((v) => !v)
    }
  }

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product)
    }
  }

  return (
    <article className="group min-w-0">
      <div className="relative mb-4 bg-[#efe9df] overflow-hidden">
        {safeBadge && (
          <span
            className={`absolute top-3.5 left-3.5 z-20 inline-flex items-center min-h-[28px] px-2.5 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase leading-none ${BADGE_STYLES[safeBadge]}`}
          >
            {safeBadge}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWished ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          aria-pressed={isWished}
          className={`absolute top-3.5 right-3.5 z-30 w-10 h-10 rounded-full bg-[rgba(255,255,255,0.96)] inline-flex items-center justify-center shadow-[0_4px_12px_rgba(26,24,22,0.12)] transition-all duration-200 hover:scale-[1.04] ${
            isWished ? 'text-[#b04a4a]' : 'text-[#1a1816] hover:text-[#b04a4a]'
          }`}
        >
          <Heart size={18} aria-hidden="true" fill={isWished ? 'currentColor' : 'none'} />
        </button>

        <Link className="block relative aspect-[4/5] overflow-hidden bg-[#efe9df]" to={productHref} aria-label={`View ${name}`}>

          <img
            src={image}
            alt={alt || name}
            loading="lazy"
            decoding="async"
            width="900"
            height="1125"
            className={`w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
              hoverImage ? 'group-hover:opacity-0' : ''
            }`}
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width="900"
              height="1125"
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.02]"
            />
          )}
        </Link>

        <div className="p-4 pt-0 sm:p-0 sm:absolute sm:left-4 sm:right-4 sm:bottom-4 sm:z-30">

          <button
            type="button"
            aria-label={`Add ${name} to bag`}
            onClick={handleAddToCart}
            className="w-full min-h-[44px] px-4 bg-[rgba(246,241,234,0.96)] text-[#1a1816] border border-[rgba(26,24,22,0.12)] text-[12px] font-bold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 transition-all duration-200 hover:bg-[#1a1816] hover:text-[#f7f2eb] sm:opacity-0 sm:translate-y-2 sm:pointer-events-none sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:pointer-events-auto sm:focus-visible:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:pointer-events-auto [@media(hover:none)]:!opacity-100 [@media(hover:none)]:!translate-y-0 [@media(hover:none)]:!pointer-events-auto [@media(hover:none)]:!static [@media(hover:none)]:!w-[calc(100%-32px)] [@media(hover:none)]:!mx-4 [@media(hover:none)]:!mb-4"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            Add to Bag
          </button>
        </div>
      </div>

      <div className="px-0.5">
        <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#6a655f] mb-2">
          {category}
        </p>
        <h3 className="text-[16px] leading-[1.45] font-medium text-[#1a1816] mb-2.5 min-h-[2.9em] [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">
          <Link to={productHref} className="hover:text-black transition-colors duration-200">
            {name}
          </Link>

        </h3>

        <div className="flex items-center gap-2 mb-2.5" aria-label={`Rated ${Number(rating).toFixed(1)} out of 5, ${reviews} reviews`}>
          <RatingStars rating={rating} />
          <span className="text-[13px] text-[#66605a] leading-[1.4]">
            {Number(rating).toFixed(1)} ({reviews})
          </span>
        </div>

        <div className="flex items-baseline gap-2.5 flex-wrap">
          <span className="text-[17px] font-semibold text-[#1a1816] tracking-[0.01em]">
            {formatPrice(price)}
          </span>
          {hasDiscount && (
            <span className="text-[14px] text-[#767676] line-through decoration-1">
              {formatPrice(oldPrice)}
            </span>
          )}
          {hasDiscount && (
            <span className="text-[12px] font-semibold text-[#8a6a2c] tracking-[0.02em]">
              -{discountPercent}%
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
