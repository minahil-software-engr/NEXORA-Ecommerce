import Hero from '../../components/common/Hero'
import SectionHeader from '../../components/common/SectionHeader'
import CategoryCard from '../../components/common/CategoryCard'
import { CATEGORIES } from '../../data/categories'
import WhyChooseUs from '../../components/common/WhyChooseUs'
import Testimonials from '../../components/common/Testimonials'
import BrandStrip from '../../components/common/BrandStrip'
import DealOfDay from '../../components/common/DealOfDay'
import TrustStrip from '../../components/common/TrustStrip'
import FeaturedProducts from '../../components/products/FeaturedProducts'
import NewArrivals from '../../components/products/NewArrivals'
import PromoBanner from '../../components/common/PromoBanner'
import Newsletter from '../../components/common/Newsletter'

function Home({ onAddToCart, onToggleWishlist, wishlistIds = [] }) {
  return (
    <div className="bg-[#f6f1ea] min-h-screen overflow-x-clip">
      <Hero />

      <section className="section" aria-labelledby="intro-heading">
        <div className="container-width max-w-[860px] mx-auto text-center">
          <p className="eyebrow mb-[18px]">Welcome to NEXORA</p>
          <h2
            id="intro-heading"
            className="luxury-font text-[clamp(36px,4.5vw,56px)] leading-[1.12] font-semibold text-[#1a1816] mb-[22px] [text-wrap:balance]"
          >
            Luxury, Curated for Modern Living
          </h2>
          <p className="text-[18px] leading-[1.8] text-[#4f4a45] max-w-[680px] mx-auto">
            NEXORA brings together refined fashion, thoughtful technology, and everyday essentials.
            Each piece is chosen for quality, beauty, and the quiet confidence it brings to your life.
          </p>
        </div>
      </section>

      <section id="categories" className="section pt-0" aria-labelledby="categories-heading">
        <div className="container-width">
          <SectionHeader
            eyebrow="Curated For You"
            title="Shop by Category"
            subtitle="Four worlds of considered design, brought together for a life well lived."
            align="center"
            headingId="categories-heading"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        wishlistIds={wishlistIds}
      />

      <PromoBanner />

      <WhyChooseUs />

      <NewArrivals
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        wishlistIds={wishlistIds}
      />

      <DealOfDay onAddToCart={onAddToCart} />
      <Testimonials />
      <BrandStrip />
      <Newsletter />
      <TrustStrip />
    </div>
  )
}

export default Home
