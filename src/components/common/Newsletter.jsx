import { useState } from 'react'
import api from '../../api/axios'

function getFeedbackClass(statusType) {
  if (statusType === 'error') return 'text-[#a13d3d]'
  if (statusType === 'success') return 'text-[#4f6a4a]'
  return 'text-[#5a5550]'
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const value = email.trim()

    if (!value) {
      setStatus({ type: 'error', message: 'Please enter your email address.' })
      return
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    setLoading(true)
    setStatus({ type: 'idle', message: '' })

    try {
      await api.post('/subscribers', { email })
      setLoading(false)
      setEmail('')
      setStatus({ type: 'success', message: 'Thank you for subscribing. Welcome to NEXORA.' })
    } catch (error) {
      setLoading(false)
      setStatus({ type: 'error', message: 'Failed to subscribe. Please try again.' })
      console.error('Subscribe error:', error)
    }
  }

  const feedbackClass = getFeedbackClass(status.type)

  return (
    <section className="bg-[#efe8dd] py-[88px] max-[768px]:py-16" aria-labelledby="newsletter-heading">
      <div className="container-width grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-end">
        <div>
          <p className="eyebrow mb-4">Join the World of NEXORA</p>
          <h2
            id="newsletter-heading"
            className="luxury-font text-[clamp(36px,4.5vw,56px)] leading-[1.1] font-semibold text-[#1a1816] mb-[18px] [text-wrap:balance]"
          >
            Be the First to Know
          </h2>
          <p className="text-[17px] leading-[1.75] text-[#5a5550] max-w-[480px]">
            Receive early access to new arrivals, exclusive offers, and stories from the world of NEXORA.
          </p>
        </div>

        <div className="w-full">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-3 items-start">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
                }}
                placeholder="Enter your email address"
                autoComplete="email"
                inputMode="email"
                disabled={loading}
                aria-invalid={status.type === 'error'}
                aria-describedby="newsletter-feedback newsletter-disclaimer"
                className={`w-full min-h-[52px] px-[18px] text-[15px] text-[#1a1816] bg-[#f6f1ea] border rounded-none outline-none transition-all duration-200 placeholder:text-[#7a756f] hover:border-[#9a9388] focus:border-[#8a6a2c] focus:ring-[3px] focus-ring-[rgba(138,106,44,0.12)] disabled:opacity-70 ${feedbackClass}`}
                required
              />
              <button
                type="submit"
                className="btn-primary min-w-[160px] w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? 'Subscribing…' : 'Subscribe'}
              </button>
            </div>

            <p
              id="newsletter-feedback"
              className={`min-h-[1.5em] mt-3 text-[14px] leading-[1.5] ${feedbackClass}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
            <p id="newsletter-disclaimer" className="mt-3.5 text-[13px] leading-[1.7] text-[#66605a] max-w-[520px]">
              By subscribing, you agree to receive NEXORA emails. You can unsubscribe at any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Newsletter