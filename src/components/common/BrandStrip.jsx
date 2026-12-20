const BRANDS = ['AURUM', 'MAISON', 'LUMA', 'VÉRA', 'ATELIER']

function BrandStrip() {
  return (
    <div className="border-t border-b border-[#ddd5c9] py-7 bg-[#f6f1ea]" aria-label="Featured brands">
      <div className="container-width flex items-center justify-between gap-6 flex-wrap">
        <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#5a5550] whitespace-nowrap">
          As Featured In
        </p>
        <ul className="flex items-center justify-end gap-x-10 gap-y-4 flex-wrap flex-1 max-[640px]:justify-start">
          {BRANDS.map((brand) => (
            <li key={brand} className="luxury-font text-[20px] text-[#6f685f] tracking-[0.02em]" aria-label={brand}>
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default BrandStrip
