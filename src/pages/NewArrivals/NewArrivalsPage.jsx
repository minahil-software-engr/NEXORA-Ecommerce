import ProductCard from '../../components/products/ProductCard'
import SectionHeader from '../../components/common/SectionHeader'
import { newArrivals } from '../../data/products'

function NewArrivalsPage({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  return (
    <section className="section" aria-labelledby="new-arrivals-page-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="Just Arrived"
          title="New Arrivals"
          subtitle="Fresh additions to the NEXORA collection, selected for the season ahead."
          align="left"
          headingId="new-arrivals-page-heading"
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

export default NewArrivalsPage
