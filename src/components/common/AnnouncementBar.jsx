import { useState } from 'react'
import { X } from 'lucide-react'

const STORAGE_KEY = 'nexora_announcement_dismissed'

function getInitialVisible() {
  if (typeof window === 'undefined') return true
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== 'true'
  } catch {
    return true
  }
}

function AnnouncementBar() {
  const [visible, setVisible] = useState(getInitialVisible)

  const dismiss = () => {
    setVisible(false)
    try {
      window.sessionStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      /* ignore */
    }
  }

  if (!visible) return null

  return (
    <div
      className="relative z-[60] bg-[#1a1816] text-[#f3ede6] min-h-[38px] flex items-center justify-center px-10 py-2"
    >
      <p className="text-[12px] leading-[1.4] tracking-[0.08em] text-center uppercase" role="status" aria-label="Store announcement">

        Complimentary shipping on orders above Rs. 5,000 &nbsp;|&nbsp; Easy 14-day returns
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-[#d6d1ca] hover:text-white hover:bg-white/10 transition-colors duration-200"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}

export default AnnouncementBar
