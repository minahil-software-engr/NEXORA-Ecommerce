import ProductCard from './ProductCard'
import SectionHeader from '../common/SectionHeader'
import { featuredProducts } from '../../data/products'

function FeaturedProducts({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  return (
    <section id="featured" className="section" aria-labelledby="featured-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="The Collection"
          title="Featured Products"
          subtitle="Signature pieces chosen for their craft, character, and enduring appeal."
          align="left"
          actionLabel="View All"
          actionHref="/shop"
          headingId="featured-heading"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wished={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
