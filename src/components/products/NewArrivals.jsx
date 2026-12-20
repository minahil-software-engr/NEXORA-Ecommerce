import ProductCard from './ProductCard'
import SectionHeader from '../common/SectionHeader'
import { newArrivals } from '../../data/products'

function NewArrivals({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  return (
    <section id="new-arrivals" className="section" aria-labelledby="new-arrivals-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="Just Arrived"
          title="New Arrivals"
          subtitle="Fresh additions to the NEXORA collection, selected for the season ahead."
          align="left"
          actionLabel="Explore All"
          actionHref="/new-arrivals"
          headingId="new-arrivals-heading"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
          {newArrivals.map((product) => (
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

export default NewArrivals
