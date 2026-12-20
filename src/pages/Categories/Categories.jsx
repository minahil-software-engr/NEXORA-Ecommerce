import { CATEGORIES } from '../../data/categories'
import CategoryCard from '../../components/common/CategoryCard'
import SectionHeader from '../../components/common/SectionHeader'

function Categories() {
  return (
    <section className="section" aria-labelledby="categories-page-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="Curated For You"
          title="Shop by Category"
          subtitle="Four worlds of considered design, brought together for a life well lived."
          align="left"
          headingId="categories-page-heading"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
