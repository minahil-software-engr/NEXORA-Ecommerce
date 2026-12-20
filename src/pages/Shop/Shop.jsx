import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/products/ProductCard'
import SectionHeader from '../../components/common/SectionHeader'
import { allProducts } from '../../data/products'

const products = allProducts
const CATEGORY_NAMES = ['All', ...new Set(products.map((product) => product.category))]

function Shop({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedCategory = searchParams.get('category')
  const activeCategory = CATEGORY_NAMES.includes(requestedCategory) ? requestedCategory : 'All'
  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product.category === activeCategory)

  const selectCategory = (category) => {
    if (category === 'All') {
      setSearchParams({})
      return
    }
    setSearchParams({ category })
  }

  return (
    <section className="section" aria-labelledby="shop-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="The NEXORA Collection"
          title={activeCategory === 'All' ? 'Shop All' : activeCategory}
          subtitle={
            activeCategory === 'All'
              ? 'Every curated piece, from fashion and technology to beauty and living.'
              : `Explore our considered ${activeCategory.toLowerCase()} selection.`
          }
          align="left"
          headingId="shop-heading"
        />

        <div className="flex flex-wrap items-center gap-2 mb-5" role="group" aria-label="Filter products by category">
          {CATEGORY_NAMES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              aria-pressed={activeCategory === category}
              className={`min-h-[44px] px-5 border text-[12px] font-semibold tracking-[0.12em] uppercase transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-[#1a1816] border-[#1a1816] text-[#f7f2eb]'
                  : 'bg-transparent border-[#cfc6b8] text-[#5a5550] hover:border-[#1a1816] hover:text-[#1a1816]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-[#6a655f] mb-8">
          {visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}
        </p>

        {visibleProducts.length === 0 ? (
          <p className="text-[16px] leading-[1.7] text-[#5a5550]">
            No pieces in this category yet.{' '}
            <button
              type="button"
              onClick={() => selectCategory('All')}
              className="text-[#8a6a2c] underline underline-offset-4 hover:text-[#1a1816] transition-colors duration-200"
            >
              View all products
            </button>
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wished={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Shop
