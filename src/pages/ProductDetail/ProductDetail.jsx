import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Heart, ShoppingBag, Star } from 'lucide-react'
import { allProducts } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'
import NotFound from '../NotFound/NotFound'

function ProductDetail({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  const { id } = useParams()
  const product = allProducts.find((item) => item.id === id)

  if (!product) return <NotFound />

  const wished = wishlistIds.includes(product.id)

  const hasDiscount = Number(product.oldPrice) > Number(product.price)
  const discountPercent = hasDiscount
    ? Math.round(((Number(product.oldPrice) - Number(product.price)) / Number(product.oldPrice)) * 100)
    : 0

  return (
    <section className="section" aria-labelledby="product-detail-heading">
      <div className="container-width">
        <Link className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.1em] uppercase text-[#8a6a2c] hover:text-[#1a1816] transition-colors duration-200 mb-8" to="/shop">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="bg-[#efe9df] overflow-hidden">
            <img
              src={product.image}
              alt={product.alt || product.name}
              className="w-full aspect-[4/5] object-cover"
              decoding="async"
            />
          </div>

          <div>
            <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#6a655f] mb-3">
              {product.category}
            </p>
            <h1 id="product-detail-heading" className="luxury-font text-[clamp(36px,4.5vw,56px)] leading-[1.1] font-semibold text-[#1a1816] mb-5 [text-wrap:balance]">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-6" aria-label={`Rated ${Number(product.rating).toFixed(1)} out of 5, ${product.reviews} reviews`}>
              <div className="inline-flex gap-0.5 text-[#9a7a43]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill={index < Math.round(Number(product.rating) || 0) ? 'currentColor' : 'none'}
                    stroke="currentColor"
                  />
                ))}
              </div>
              <span className="text-[14px] text-[#66605a]">
                {Number(product.rating).toFixed(1)} ({product.reviews})
              </span>
            </div>

            <div className="flex items-baseline gap-3 flex-wrap mb-7">
              <span className="text-[26px] font-semibold text-[#1a1816]">{formatPrice(product.price)}</span>
              {hasDiscount && (
                <>
                  <span className="text-[16px] text-[#767676] line-through">{formatPrice(product.oldPrice)}</span>
                  <span className="text-[13px] font-semibold text-[#8a6a2c]">-{discountPercent}%</span>
                </>
              )}
            </div>

            <p className="text-[16px] leading-[1.8] text-[#5a5550] max-w-[520px] mb-8">
              A curated NEXORA piece selected for quality, quiet elegance, and everyday ease.
              Thoughtfully chosen to bring lasting value to your collection.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onAddToCart?.(product)}
                className="btn-primary"
                aria-label={`Add ${product.name} to bag`}
              >
                <ShoppingBag size={17} aria-hidden="true" />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => onToggleWishlist?.(product)}
                className="min-h-[52px] px-6 inline-flex items-center gap-2 border border-[#1a1816] text-[#1a1816] text-[13px] font-semibold tracking-[0.12em] uppercase transition-all duration-200 hover:bg-[#1a1816] hover:text-[#f7f2eb]"
                aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                aria-pressed={wished}
              >
                <Heart size={17} fill={wished ? 'currentColor' : 'none'} aria-hidden="true" />
                {wished ? 'Saved' : 'Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
