import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-hot-toast'
import { ArrowRight, Check, LockKeyhole, Mail, UserRound } from 'lucide-react'
import SectionHeader from '../../components/common/SectionHeader'
import api from '../../api/axios'

const EMPTY_FORM = { name: '', email: '', password: '' }

const BENEFITS = [
  'Early access to new collections',
  'Saved wishlist across your visits',
  'Faster checkout and order updates',
]

const labelClass = 'block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5a5550] mb-2'

const inputClass =
  'w-full min-h-[52px] px-4 bg-[#f6f1ea] border border-[#cfc6b8] rounded-none outline-none text-[15px] text-[#1a1816] placeholder:text-[#7a756f] focus:border-[#8a6a2c] focus:ring-[3px] focus:ring-[rgba(138,106,44,0.12)] transition-all duration-200'

function Account() {
  const { user, isAuthenticated, login, logout } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState('login')
  const [values, setValues] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(false)

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setValues(EMPTY_FORM)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)

    try {
      const response = await api.post(`/users/${mode}`, values)
      setLoading(false)

      if (mode === 'login') {
        login(response.data.user, response.data.token)
        toast.success(`Welcome back, ${response.data.user.name}`)
        navigate(response.data.user.role === 'admin' ? '/admin' : '/')
      } else {
        toast.success('Account created successfully')
        setMode('login')
      }
    } catch (error) {
      setLoading(false)
      toast.error(error.response?.data?.message || 'Failed to authenticate')
      console.error('Auth error:', error)
    }
  }

  return (
    <section className="section" aria-labelledby="account-page-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="Membership"
          title="Your NEXORA Account"
          subtitle="Sign in to enjoy a more considered shopping experience."
          align="left"
          headingId="account-page-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-14">
          <div className="bg-[#1a1816] text-[#f7f2eb] p-8 sm:p-10 flex flex-col justify-between min-h-[420px]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#c8a76a] mb-4">
                NEXORA Privilege
              </p>
              <h2 className="luxury-font text-[34px] sm:text-[40px] leading-[1.15] font-semibold mb-5">
                A more personal way to shop.
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#d4cec6] max-w-[420px] mb-8">
                Keep your favourite pieces close, follow new arrivals, and move through checkout with ease.
              </p>
              <ul className="flex flex-col gap-4">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-[15px] text-[#e9e4dc]">
                    <Check size={18} strokeWidth={1.6} className="text-[#c8a76a] mt-0.5 flex-shrink-0" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#f1eae0] border border-[#ddd5c9] p-8 sm:p-10">
            <div className="flex gap-8 border-b border-[#ddd5c9] mb-8" aria-label="Account options">
              <button
                type="button"
                aria-pressed={mode === 'login'}
                onClick={() => changeMode('login')}
                className="pb-4 text-[13px] font-semibold tracking-[0.12em] uppercase border-b-2 transition-colors duration-200 text-[#1a1816] border-[#8a6a2c]"
              >
                Sign In
              </button>
              <button
                type="button"
                aria-pressed={mode === 'register'}
                onClick={() => changeMode('register')}
                className="pb-4 text-[13px] font-semibold tracking-[0.12em] uppercase border-b-2 transition-colors duration-200 text-[#1a1816] border-[#8a6a2c]"
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {mode === 'register' && (
                <div>
                  <label htmlFor="account-name" className={labelClass}>Full name</label>
                  <div className="relative">
                    <UserRound size={18} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6a655f]" aria-hidden="true" />
                    <input
                      id="account-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`${inputClass} pl-12`}
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="account-email" className={labelClass}>Email address</label>
                <div className="relative">
                  <Mail size={18} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6a655f]" aria-hidden="true" />
                  <input
                    id="account-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputClass} pl-12`}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <label htmlFor="account-password" className={`${labelClass} mb-0`}>Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => toast('Password reset will be available with accounts')}
                      className="text-[12px] text-[#8a6a2c] underline underline-offset-4 hover:text-[#1a1816] transition-colors duration-200"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <LockKeyhole size={18} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6a655f]" aria-hidden="true" />
                  <input
                    id="account-password"
                    name="password"
                    type="password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    required
                    minLength={6}
                    value={values.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    className={`${inputClass} pl-12`}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
              </button>
            </form>

            {isAuthenticated && user && (
              <div className="mt-6 p-4 bg-[#f6f1ea] border border-[#ddd5c9] rounded">
                <p className="text-[15px] leading-[1.6] text-[#1a1816]">
                  Welcome, {user.name}! You're logged in.
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {user.role === 'admin' && (
                    <Link to="/admin" className="btn-primary w-full text-[12px] tracking-[0.1em] uppercase">
                      Open Admin Panel
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      toast.success('Logged out successfully')
                      navigate('/')
                    }}
                    className="btn-outline-light w-full text-[12px] tracking-[0.1em] uppercase"
                  >
                    Log Out
                  </button>
                </div>
              </div>
            )}

            <p className="text-[12px] leading-[1.6] text-[#6a655f] mt-6 text-center">
              New here? <Link to="/account" onClick={() => setMode('register')}>Create an account</Link>
              &nbsp;|&nbsp; Already have an account? <Link to="/account" onClick={() => setMode('login')}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Account
