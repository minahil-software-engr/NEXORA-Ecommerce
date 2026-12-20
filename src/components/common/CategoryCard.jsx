import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'


function CategoryCard({ category }) {
  return (
    <Link
      to={category.href || '/shop'}

      className="group block relative overflow-hidden bg-[#d8d1c7] aspect-[3/4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a76a]"
      aria-label={category.label}
    >
      <img
        src={category.image}
        alt={category.alt}
        loading="lazy"
        decoding="async"
        width="900"
        height="1200"
        className="w-full h-full object-cover saturate-[0.76] brightness-[0.96] sepia-[0.10] transition-transform duration-[600ms] ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,17,15,0.68)_0%,rgba(20,17,15,0.28)_28%,rgba(20,17,15,0.06)_58%,rgba(20,17,15,0.02)_100%)] pointer-events-none" />
      <div className="absolute left-6 right-6 bottom-6 z-10 text-[#f7f2eb] max-[640px]:left-4 max-[640px]:right-4 max-[640px]:bottom-4">
        <h3 className="luxury-font text-[28px] leading-[1.15] font-medium mb-2.5 max-[1200px]:text-[24px] max-[640px]:text-[22px]">
          {category.name}
        </h3>
        <span className="inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#efe6d8]">
          Explore
          <ArrowRight size={20} className="transition-transform duration-200 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )

}

export default CategoryCard
