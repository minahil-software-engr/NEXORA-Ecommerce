import { useEffect, useState } from 'react'
import { dealProduct } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'


const getTimeLeft = (target) => {
  const diff = Math.max(0, target - Date.now())
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / (24 * 3600))
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds, done: diff === 0 }
}

function getDealTarget() {
  const d = new Date()
  d.setDate(d.getDate() + 2)
  d.setHours(23, 59, 59, 0)
  return d.getTime()
}

function DealOfDay({ onAddToCart }) {
  const [target] = useState(getDealTarget)
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target))

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(target))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [target])


  const blocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <section className="section bg-[#f2ebe1]" aria-labelledby="deal-heading">
      <div className="container-width grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="bg-[#e8e0d3] aspect-[5/4] overflow-hidden">
          <img
            src={dealProduct.image}
            alt={dealProduct.alt}

            className="w-full h-full object-cover saturate-[0.78] brightness-[0.97]"
            loading="lazy"
            decoding="async"
            width="1200"
            height="960"
          />
        </div>
        <div>
          <p className="eyebrow mb-4">Deal of the Day</p>
          <h2 className="luxury-font text-[clamp(36px,4.5vw,56px)] leading-[1.1] font-semibold text-[#1a1816] mb-[18px] [text-wrap:balance]" id="deal-heading">
            The Signature Leather Tote
          </h2>
          <p className="text-[17px] leading-[1.75] text-[#5a5550] max-w-[480px] mb-7">
            A timeless silhouette in supple leather, designed to carry the day with quiet confidence.
            Available for a limited time.
          </p>
          <div className="flex items-baseline gap-3 mb-7">
            <span className="text-[28px] font-semibold text-[#1a1816]">{formatPrice(dealProduct.price)}</span>
            <span className="text-[16px] text-[#767676] line-through">{formatPrice(dealProduct.oldPrice)}</span>

          </div>
          <div className="flex gap-4 mb-8 flex-wrap" role="timer" aria-label="Offer countdown">

            {blocks.map((block) => (
              <div className="min-w-[72px] px-3 py-3.5 bg-[#f6f1ea] border border-[#ddd5c9] text-center" key={block.label}>
                <span className="block text-[24px] font-semibold leading-[1.1] text-[#1a1816] tabular-nums">
                  {String(block.value).padStart(2, '0')}
                </span>
                <span className="block mt-1.5 text-[11px] tracking-[0.12em] uppercase text-[#5a5550]">
                  {block.label}
                </span>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={() => onAddToCart?.(dealProduct)}
            disabled={timeLeft.done}
            aria-label={timeLeft.done ? 'Deal has ended' : 'Add Signature Leather Tote to bag'}
          >
            {timeLeft.done ? 'Offer Ended' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default DealOfDay
