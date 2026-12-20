import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { ArrowLeft, ArrowRight, LockKeyhole, ShoppingBag } from 'lucide-react'
import SectionHeader from '../../components/common/SectionHeader'
import { formatPrice } from '../../utils/formatPrice'
import api from '../../api/axios'

const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery', detail: 'Pay when your order arrives' },
  { id: 'card', label: 'Debit / Credit Card', detail: 'Secure payment link — coming soon', disabled: true },
  { id: 'jazzcash', label: 'JazzCash', detail: 'Mobile wallet payment' },
  { id: 'easypaisa', label: 'Easypaisa', detail: 'Mobile wallet payment' },
]

const labelClass = 'block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5a5550] mb-2'

const inputClass =
  'w-full min-h-[50px] px-4 bg-[#f6f1ea] border border-[#cfc6b8] rounded-none outline-none text-[15px] text-[#1a1816] placeholder:text-[#7a756f] focus:border-[#8a6a2c] focus:ring-[3px] focus-ring-[rgba(138,106,44,0.12)] transition-all duration-200'

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  payment: 'cod',
}

function Checkout({ cartItems = [], cartTotal = 0, onClearCart }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [coupon, setCoupon] = useState(null)
  const [couponMsg, setCouponMsg] = useState({ type: 'idle', text: '' })
  const [couponLoading, setCouponLoading] = useState(false)
  const delivery = cartTotal >= 5000 ? 0 : 350
  const discount = coupon?.discount || 0
  const grandTotal = Math.max(0, cartTotal + delivery - discount)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase()
    if (!code) {
      setCouponMsg({ type: 'error', text: 'Please enter a coupon code.' })
      return
    }
    setCouponLoading(true)
    try {
      const { data } = await api.get(`/coupons/${code}/validate`)
      const c = data.coupon
      if (c.minPurchase && cartTotal < c.minPurchase) {
        setCoupon(null)
        setCouponMsg({ type: 'error', text: `Minimum purchase of ${formatPrice(c.minPurchase)} required for this coupon.` })
      } else {
        let d = c.type === 'percentage' ? Math.round((cartTotal * c.value) / 100) : c.value
        if (c.maxDiscount) d = Math.min(d, c.maxDiscount)
        d = Math.min(d, cartTotal)
        setCoupon({ code: c.code, discount: d })
        setCouponMsg({ type: 'success', text: `Coupon ${c.code} applied - you saved ${formatPrice(d)}.` })
      }
    } catch (error) {
      setCoupon(null)
      setCouponMsg({ type: 'error', text: error.response?.data?.message || 'Invalid coupon code.' })
    } finally {
      setCouponLoading(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!cartItems.length) return

    setSaving(true)

    try {
      const orderData = {
        user: localStorage.getItem('user')
          ? JSON.parse(localStorage.getItem('user')).id
          : null,
        items: cartItems.map((item) => ({
          product: item.id,
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.qty,
          color: item.color,
          size: item.size,
          image: item.image,
        })),
        shippingAddress: {
          fullName: form.name,
          phone: form.phone,
          address: form.address,
          city: form.city,
        },
        paymentMethod: form.payment,
        subTotal: cartTotal,
        shippingCharges: delivery,
        couponCode: coupon?.code,
        couponDiscount: discount,
        total: grandTotal,
      }

      const response = await api.post('/orders', orderData)
      setSaving(false)

      toast.success('Order placed successfully!')
      onClearCart?.()
      navigate('/shop')
    } catch (error) {
      setSaving(false)
      toast.error(error.response?.data?.message || 'Failed to place order. Please try again.')
      console.error('Order error:', error)
    }
  }

  if (cartItems.length === 0) {
    return (
      <section className="section" aria-labelledby="checkout-heading">
        <div className="container-width">
          <SectionHeader
            eyebrow="Almost There"
            title="Checkout"
            subtitle="Your bag is currently empty."
            align="left"
            headingId="checkout-heading"
          />
          <div className="bg-[#f1eae0] border border-[#ddd5c9] p-8 sm:p-10 max-w-[620px] text-center">
            <ShoppingBag size={32} strokeWidth={1.3} className="mx-auto text-[#8a6a2c] mb-5" aria-hidden="true" />
            <p className="text-[16px] leading-[1.7] text-[#5a5550] mb-7">
              Add a piece you love, then come back to complete your order.
            </p>
            <Link className="btn-primary" to="/shop">
              Explore the Collection
              <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section" aria-labelledby="checkout-heading">
      <div className="container-width">
        <SectionHeader
          eyebrow="Almost There"
          title="Checkout"
          subtitle="A few details, and your curated pieces are on their way."
          align="left"
          headingId="checkout-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 lg:gap-14">
          <div className="bg-[#f1eae0] border border-[#ddd5c9] p-8 sm:p-10">
            <h2 className="luxury-font text-[26px] font-semibold text-[#1a1816] mb-7">Delivery details</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="checkout-name" className={labelClass}>Full name</label>
                  <input
                    id="checkout-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className={labelClass}>Phone</label>
                  <input
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="03xx xxxxxxx"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-email" className={labelClass}>Email address</label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className={labelClass}>Address</label>
                <input
                  id="checkout-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House number, street, area"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="checkout-city" className={labelClass}>City</label>
                <input
                  id="checkout-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Lahore"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="checkout-coupon" className={labelClass}>Coupon code</label>
                <div className="flex gap-3">
                  <input
                    id="checkout-coupon"
                    name="coupon"
                    type="text"
                    value={couponInput}
                    onChange={(event) => {
                      setCouponInput(event.target.value)
                      if (couponMsg.type !== 'idle') setCouponMsg({ type: 'idle', text: '' })
                    }}
                    placeholder="e.g. WELCOME10"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={couponLoading}
                    className="btn-primary min-w-[110px] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {couponLoading ? 'Checking' : 'Apply'}
                  </button>
                </div>
                {couponMsg.text && (
                  <p
                    className={`mt-2 text-[13px] leading-[1.5] ${
                      couponMsg.type === 'error' ? 'text-[#a13d3d]' : 'text-[#4f6a4a]'
                    }`}
                    role="status"
                  >
                    {couponMsg.text}
                  </p>
                )}
              </div>

              <fieldset className="mt-3">
                <legend className={labelClass}>Payment method</legend>
                <div className="flex flex-col gap-3">
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-start gap-3 border p-4 transition-all duration-200 ${
                        method.disabled
                          ? 'opacity-60 cursor-not-allowed border-[#ddd5c9] bg-transparent'
                          : form.payment === method.id
                            ? 'border-[#8a6a2c] bg-[#f6f1ea] cursor-pointer'
                            : 'border-[#ddd5c9] bg-transparent hover:border-[#8a6a2c] cursor-pointer'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={form.payment === method.id}
                        onChange={handleChange}
                        disabled={method.disabled}
                        className="mt-1 accent-[#8a6a2c] disabled:cursor-not-allowed"
                      />
                      <span>
                        <span className="block text-[14px] font-semibold text-[#1a1816] mb-1">{method.label}</span>
                        <span className="block text-[12px] leading-[1.5] text-[#6a655f]">{method.detail}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <button type="submit" className="btn-primary w-full mt-3" disabled={saving}>
                Place Order
                <ArrowRight size={17} className="btn-arrow" aria-hidden="true" />
              </button>
            </form>

            <p className="flex items-center gap-2 text-[12px] text-[#6a655f] mt-6">
              <LockKeyhole size={15} strokeWidth={1.6} aria-hidden="true" />
              Order being processed...
            </p>
          </div>

          <aside className="bg-[#1a1816] text-[#f7f2eb] p-8 sm:p-10 self-start" aria-label="Order summary">
            <h2 className="luxury-font text-[26px] font-semibold mb-7">Order Summary</h2>
            <ul className="flex flex-col gap-5 mb-7">
              {cartItems.map((item) => (
                <li key={item.id} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                  <div className="w-[60px] h-[75px] flex-shrink-0 bg-[#3a3430] overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.alt || item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="w-full h-full inline-flex items-center justify-center text-[11px] text-[#c8a76a]">
                        NEXORA
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium leading-[1.5] mb-1 break-words">{item.name}</p>
                    <p className="text-[12px] text-[#b8b0a6]">Qty {item.qty}</p>
                  </div>
                  <p className="text-[14px] font-semibold self-start sm:ml-auto sm:whitespace-nowrap">
                    {formatPrice((Number(item.price) || 0) * item.qty)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#3a3430] pt-6 flex flex-col gap-3 text-[14px]">
              <div className="flex items-center justify-between gap-4 text-[#d4cec6]">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-[#d4cec6]">
                <span>Delivery</span>
                <span>{delivery === 0 ? 'Complimentary' : formatPrice(delivery)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between gap-4 text-[#c8a76a]">
                  <span>Discount ({coupon?.code})</span>
                  <span>- {formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 text-[18px] font-semibold pt-4 border-t border-[#3a3430]">
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <Link
              className="min-h-[44px] mt-8 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#c8a76a] hover:text-[#f7f2eb] transition-colors duration-200"
              to="/shop"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Checkout