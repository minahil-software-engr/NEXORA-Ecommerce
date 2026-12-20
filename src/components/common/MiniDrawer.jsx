import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

const getFocusable = (root) => {
  if (!root) return []
  return Array.from(
    root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null)
}

function MiniDrawer({ open, onClose, title, initialFocusRef, children }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return undefined
    const prevActive = document.activeElement
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => (initialFocusRef?.current || closeRef.current)?.focus(), 0)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current?.()
        return
      }

      if (e.key !== 'Tab') return
      const items = getFocusable(panelRef.current)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (!panelRef.current?.contains(document.activeElement)) {
        e.preventDefault()
        const target = e.shiftKey ? last : first
        target.focus()
        return
      }
      if (e.shiftKey && document.activeElement === first) {

        e.preventDefault(); last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKeyDown)
      prevActive?.focus?.()
    }
  }, [open, initialFocusRef])


  return (
    <div
      className={`fixed inset-0 z-[300] transition-opacity duration-200 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-[rgba(26,24,22,0.42)]" onClick={onClose} />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`absolute top-0 right-0 bottom-0 w-[min(92vw,420px)] bg-[#f6f1ea] shadow-[-12px_0_32px_rgba(0,0,0,0.14)] transition-transform duration-[260ms] ease-out flex flex-col ${open ? 'translate-x-0 visible' : 'translate-x-full invisible'}`}

        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#ddd5c9]">
          <h2 className="luxury-font text-[28px] font-semibold text-[#1a1816]">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${title.toLowerCase()}`}
            className="w-11 h-11 inline-flex items-center justify-center text-[#1a1816] hover:text-[#8a6a2c] hover:bg-black/[0.04] transition-colors duration-200"
          >
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-auto px-6 py-5">
          {children}
        </div>
      </aside>
    </div>
  )
}

export default MiniDrawer
