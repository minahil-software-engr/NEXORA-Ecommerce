import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import MiniDrawer from './MiniDrawer'
import { allProducts } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'

function SearchDrawer({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const term = query.trim().toLowerCase()
  const results = useMemo(() => {
    if (!term) return allProducts.slice(0, 4)
    return allProducts.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(term)
    )
  }, [term])

  const close = () => {
    setQuery('')
    onClose?.()
  }

  const handleKeyDown = (event) => {
    if (event.key !== 'Enter' || !results.length) return
    navigate(`/product/${results[0].id}`)
    close()
  }

  return (
    <MiniDrawer open={open} onClose={close} title="Search" initialFocusRef={inputRef}>
      <label htmlFor="site-search" className="sr-only">Search products</label>
      <div className="relative mb-6">
        <Search
          size={19}
          strokeWidth={1.5}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6a655f]"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id="site-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search by product or category"
          className="w-full min-h-[52px] pl-12 pr-4 bg-[#f6f1ea] border border-[#cfc6b8] rounded-none outline-none text-[15px] text-[#1a1816] placeholder:text-[#7a756f] focus:border-[#8a6a2c] focus:ring-[3px] focus:ring-[rgba(138,106,44,0.12)] transition-all duration-200"
        />
      </div>

      <div className="flex items-center justify-between gap-4 mb-4">
        <p className="text-[13px] font-semibold tracking-[0.12em] uppercase text-[#5a5550]" aria-live="polite">
          {term ? `${results.length} results` : 'Popular searches'}
        </p>
        <Link className="text-[12px] text-[#8a6a2c] underline underline-offset-4 hover:text-[#1a1816] transition-colors duration-200" to="/shop" onClick={close}>
          View all
        </Link>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-[16px] leading-[1.7] text-[#5a5550] mb-5">
            No products found for “{query.trim()}”.
          </p>
          <Link className="btn-primary" to="/shop" onClick={close}>
            Browse Collection
            <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {results.map((product) => (
            <li key={product.id}>
              <Link
                to={`/product/${product.id}`}
                onClick={close}
                className="flex gap-4 pb-4 border-b border-[#e6ddd0] last:border-b-0 hover:opacity-80 transition-opacity duration-200"
              >
                <div className="w-[68px] h-[84px] flex-shrink-0 bg-[#e8e0d3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.alt || product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#6a655f] mb-1">
                    {product.category}
                  </p>
                  <p className="text-[15px] font-medium text-[#1a1816] leading-[1.4] mb-1.5">
                    {product.name}
                  </p>
                  <p className="text-[14px] font-semibold text-[#1a1816]">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <ArrowRight size={17} className="text-[#8a6a2c] mt-1 flex-shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </MiniDrawer>
  )
}

export default SearchDrawer
