import { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import {
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Loader2,
  Mail,
  Package,
  RefreshCw,
  Search,
  ShoppingBag,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'
import { formatPrice } from '../../utils/formatPrice'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
  { id: 'coupons', label: 'Coupons', icon: BadgePercent },
  { id: 'subscribers', label: 'Subscribers', icon: Mail },
]

const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'out_for_delivery',
  'delivered',
  'cancelled',
]

const STATUS_BADGES = {
  pending: 'bg-[#f3e8d3] text-[#8a6a2c] border-[#e0d2b5]',
  confirmed: 'bg-[#e3ecf3] text-[#2c5a8a] border-[#c4d6e4]',
  processing: 'bg-[#e9e3f3] text-[#5a3d8a] border-[#d3c8e6]',
  shipped: 'bg-[#e3f3ec] text-[#2c7a56] border-[#c4e4d4]',
  out_for_delivery: 'bg-[#f3f0e3] text-[#7a6a2c] border-[#e4ddc4]',
  delivered: 'bg-[#e3f3e3] text-[#2c7a2c] border-[#c4e4c4]',
  cancelled: 'bg-[#f3e3e3] text-[#8a2c2c] border-[#e6c4c4]',
}

const PAYMENT_BADGES = {
  paid: 'text-[#2c7a2c]',
  pending: 'text-[#8a6a2c]',
  failed: 'text-[#8a2c2c]',
  refunded: 'text-[#5a5550]',
}

const labelClass = 'block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5a5550] mb-2'

const inputClass =
  'w-full min-h-[48px] px-4 bg-[#f6f1ea] border border-[#cfc6b8] rounded-none outline-none text-[14px] text-[#1a1816] placeholder:text-[#7a756f] focus:border-[#8a6a2c] focus:ring-[3px] focus:ring-[rgba(138,106,44,0.12)] transition-all duration-200'

const formatDate = (value) => {
  if (!value) return '\u2014'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '\u2014'
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

const formatLabel = (value = '') =>
  value
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

function StatusBadge({ status }) {
  const badge = STATUS_BADGES[status] || 'bg-[#f1eae0] text-[#5a5550] border-[#ddd5c9]'
  return (
    <span className={`inline-flex items-center px-2.5 py-1 border text-[10px] font-semibold tracking-[0.08em] uppercase ${badge}`}>
      {formatLabel(status)}
    </span>
  )
}

function SectionState({ loading, error, empty, emptyText, onRetry, children }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-16 text-[#6a655f]">
        <Loader2 size={20} className="animate-spin" aria-hidden="true" />
        <span className="text-[14px]">Loading&hellip;</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="border border-[#e6c4c4] bg-[#f3e3e3] p-6 text-center">
        <p className="text-[14px] text-[#8a2c2c] mb-4">{error}</p>
        <button type="button" onClick={onRetry} className="inline-flex items-center gap-2 min-h-[44px] px-4 border border-[#8a2c2c] text-[11px] font-bold tracking-[0.1em] uppercase text-[#8a2c2c] hover:bg-[#8a2c2c] hover:text-[#f7f2eb] transition-all duration-200">
          <RefreshCw size={14} aria-hidden="true" />
          Try again
        </button>
      </div>
    )
  }

  if (empty) {
    return <p className="py-16 text-center text-[15px] text-[#5a5550]">{emptyText}</p>
  }

  return children
}

function KpiCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-[#f1eae0] border border-[#ddd5c9] p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#6a655f]">{label}</span>
        <Icon size={18} strokeWidth={1.5} className="text-[#8a6a2c] flex-shrink-0" aria-hidden="true" />
      </div>
      <p className="text-[26px] font-semibold text-[#1a1816] leading-none">{value}</p>
    </div>
  )
}

function OverviewPanel() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    api
      .get('/admin/dashboard/stats')
      .then(({ data }) => {
        if (!active) return
        setStats(data.stats)
        setError('')
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Failed to load dashboard stats')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const retry = () => {
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  const statusRows = stats?.orderStatusStats?.filter((row) => row._id) || []

  return (
    <SectionState
      loading={loading}
      error={error}
      empty={!stats}
      emptyText="No dashboard data available yet."
      onRetry={retry}
    >
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <KpiCard icon={Wallet} label="Total Revenue" value={formatPrice(stats?.totalRevenue)} />
          <KpiCard icon={ShoppingBag} label="Total Orders" value={stats?.totalOrders ?? 0} />
          <KpiCard icon={Users} label="Customers" value={stats?.totalCustomers ?? 0} />
          <KpiCard icon={Package} label="Active Products" value={stats?.totalProducts ?? 0} />
          <KpiCard icon={Mail} label="Subscribers" value={stats?.totalSubscribers ?? 0} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#f1eae0] border border-[#ddd5c9] p-6">
            <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#1a1816] mb-5 flex items-center gap-2">
              <TrendingUp size={16} strokeWidth={1.5} className="text-[#8a6a2c]" aria-hidden="true" />
              Orders by status
            </h3>
            {statusRows.length === 0 ? (
              <p className="text-[14px] text-[#5a5550]">No orders yet.</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {statusRows.map((row) => (
                  <li key={row._id} className="flex items-center justify-between gap-3 text-[14px]">
                    <StatusBadge status={row._id} />
                    <span className="text-[#1a1816] font-semibold tabular-nums">{row.count}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-[#f1eae0] border border-[#ddd5c9] p-6">
            <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#1a1816] mb-5 flex items-center gap-2">
              <ClipboardList size={16} strokeWidth={1.5} className="text-[#8a6a2c]" aria-hidden="true" />
              Recent orders
            </h3>
            {!stats?.recentOrders?.length ? (
              <p className="text-[14px] text-[#5a5550]">No orders yet.</p>
            ) : (
              <ul className="flex flex-col divide-y divide-[#ddd5c9]">
                {stats.recentOrders.map((order) => (
                  <li key={order._id} className="flex items-center justify-between gap-3 py-3 text-[14px]">
                    <div className="min-w-0">
                      <p className="text-[#1a1816] font-medium truncate">
                        #{order._id.slice(-6).toUpperCase()} &middot; {order.shippingAddress?.fullName || 'Guest'}
                      </p>
                      <p className="text-[12px] text-[#6a655f]">{formatDate(order.createdAt)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[#1a1816] font-semibold">{formatPrice(order.total)}</p>
                      <StatusBadge status={order.orderStatus} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </SectionState>
  )
}

function OrdersPanel() {
  const [orders, setOrders] = useState([])
  const [meta, setMeta] = useState({ total: 0, totalPages: 1, currentPage: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [updatingId, setUpdatingId] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = searchInput.trim()
      if (next === search) return
      setSearch(next)
      setPage(1)
      setLoading(true)
    }, 350)
    return () => clearTimeout(timer)
  }, [searchInput, search])

  useEffect(() => {
    let active = true
    const params = { page, limit: 10 }
    if (search) params.search = search
    if (statusFilter) params.orderStatus = statusFilter
    api
      .get('/orders/admin/all', { params })
      .then(({ data }) => {
        if (!active) return
        setOrders(data.orders || [])
        setMeta({
          total: data.total || 0,
          totalPages: data.totalPages || 1,
          currentPage: data.currentPage || 1,
        })
        setError('')
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Failed to load orders')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [page, search, statusFilter, reloadKey])

  const retry = () => {
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  const handleStatusChange = async (order, nextStatus) => {
    if (!nextStatus || nextStatus === order.orderStatus) return
    setUpdatingId(order._id)
    try {
      await api.put(`/orders/${order._id}/status`, { orderStatus: nextStatus })
      setOrders((prev) =>
        prev.map((entry) => (entry._id === order._id ? { ...entry, orderStatus: nextStatus } : entry))
      )
      toast.success(`Order #${order._id.slice(-6).toUpperCase()} updated to ${formatLabel(nextStatus)}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update order status')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6a655f]" aria-hidden="true" />
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search by customer or product"
            aria-label="Search orders"
            className={`${inputClass} pl-11`}
          />
        </div>
        <select
          value={statusFilter}
          onChange={(event) => {
            const next = event.target.value
            if (next === statusFilter) return
            setStatusFilter(next)
            setPage(1)
            setLoading(true)
          }}
          aria-label="Filter orders by status"
          className={`${inputClass} sm:max-w-[220px]`}
        >
          <option value="">All statuses</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {formatLabel(status)}
            </option>
          ))}
        </select>
      </div>

      <SectionState
        loading={loading}
        error={error}
        empty={orders.length === 0}
        emptyText="No orders found."
        onRetry={retry}
      >
        <div className="border border-[#ddd5c9] bg-[#f1eae0] divide-y divide-[#ddd5c9]">
          {orders.map((order) => (
            <div
              key={order._id}
              className="p-5 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr_0.9fr_1fr] gap-4 items-start lg:items-center"
            >
              <div>
                <p className="text-[15px] font-semibold text-[#1a1816]">
                  #{order._id.slice(-6).toUpperCase()}
                </p>
                <p className="text-[12px] text-[#6a655f] mt-1">
                  {formatDate(order.createdAt)} &middot; {order.items?.length || 0} item
                  {(order.items?.length || 0) === 1 ? '' : 's'}
                </p>
              </div>

              <div className="text-[14px]">
                <p className="text-[#1a1816] font-medium">{order.shippingAddress?.fullName || 'Guest'}</p>
                <p className="text-[12px] text-[#6a655f]">
                  {order.shippingAddress?.city} &middot; {order.shippingAddress?.phone}
                </p>
              </div>

              <div className="text-[14px]">
                <p className="text-[#1a1816] font-semibold">{formatPrice(order.total)}</p>
                <p className="text-[12px] text-[#6a655f]">
                  {formatLabel(order.paymentMethod)} &middot;{' '}
                  <span className={PAYMENT_BADGES[order.paymentStatus] || ''}>{formatLabel(order.paymentStatus)}</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-2">
                <StatusBadge status={order.orderStatus} />
                <div className="flex items-center gap-2">
                  <select
                    value=""
                    onChange={(event) => handleStatusChange(order, event.target.value)}
                    disabled={updatingId === order._id}
                    aria-label={`Update status for order ${order._id.slice(-6).toUpperCase()}`}
                    className="min-h-[40px] px-3 bg-[#f6f1ea] border border-[#cfc6b8] text-[12px] text-[#1a1816] outline-none focus:border-[#8a6a2c] disabled:opacity-50"
                  >
                    <option value="">
                      {updatingId === order._id ? 'Updating\u2026' : 'Change status'}
                    </option>
                    {ORDER_STATUSES.filter((status) => status !== order.orderStatus).map((status) => (
                      <option key={status} value={status}>
                        {formatLabel(status)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <p className="text-[13px] text-[#5a5550]">
            Page {meta.currentPage} of {meta.totalPages} &middot; {meta.total} orders
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setLoading(true)
                setPage((prev) => Math.max(1, prev - 1))
              }}
              disabled={meta.currentPage <= 1 || loading}
              className="inline-flex items-center gap-1 min-h-[40px] px-3 border border-[#cfc6b8] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1a1816] hover:bg-[#1a1816] hover:text-[#f7f2eb] disabled:opacity-40 disabled:pointer-events-none transition-all duration-200"
            >
              <ChevronLeft size={15} aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setLoading(true)
                setPage((prev) => Math.min(meta.totalPages, prev + 1))
              }}
              disabled={meta.currentPage >= meta.totalPages || loading}
              className="inline-flex items-center gap-1 min-h-[40px] px-3 border border-[#cfc6b8] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1a1816] hover:bg-[#1a1816] hover:text-[#f7f2eb] disabled:opacity-40 disabled:pointer-events-none transition-all duration-200"
            >
              Next
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </SectionState>
    </div>
  )
}

const EMPTY_COUPON = {
  code: '',
  title: '',
  type: 'percentage',
  value: '',
  minPurchase: '',
  maxDiscount: '',
  expiryDate: '',
  usageLimit: '',
}

function CouponsPanel() {
  const [coupons, setCoupons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState(EMPTY_COUPON)
  const [saving, setSaving] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    api
      .get('/coupons')
      .then(({ data }) => {
        if (!active) return
        setCoupons(data.coupons || [])
        setError('')
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Failed to load coupons')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const retry = () => {
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      await api.post('/coupons', {
        code: form.code,
        title: form.title,
        type: form.type,
        value: Number(form.value),
        minPurchase: form.minPurchase ? Number(form.minPurchase) : undefined,
        maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : undefined,
        expiryDate: form.expiryDate,
        usageLimit: form.usageLimit ? Number(form.usageLimit) : undefined,
      })
      toast.success('Coupon created')
      setForm(EMPTY_COUPON)
      setReloadKey((key) => key + 1)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create coupon')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 items-start">
      <form onSubmit={handleSubmit} className="bg-[#f1eae0] border border-[#ddd5c9] p-6 flex flex-col gap-4">
        <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#1a1816]">
          Create coupon
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="coupon-code" className={labelClass}>Code</label>
            <input id="coupon-code" name="code" value={form.code} onChange={handleChange} required placeholder="EID20" className={inputClass} />
          </div>
          <div>
            <label htmlFor="coupon-title" className={labelClass}>Title</label>
            <input id="coupon-title" name="title" value={form.title} onChange={handleChange} required placeholder="Eid Sale" className={inputClass} />
          </div>
          <div>
            <label htmlFor="coupon-type" className={labelClass}>Type</label>
            <select id="coupon-type" name="type" value={form.type} onChange={handleChange} className={inputClass}>
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed amount</option>
            </select>
          </div>
          <div>
            <label htmlFor="coupon-value" className={labelClass}>
              Value {form.type === 'percentage' ? '(%)' : '(Rs.)'}
            </label>
            <input id="coupon-value" name="value" type="number" min="0" value={form.value} onChange={handleChange} required placeholder="20" className={inputClass} />
          </div>
          <div>
            <label htmlFor="coupon-min" className={labelClass}>Min purchase</label>
            <input id="coupon-min" name="minPurchase" type="number" min="0" value={form.minPurchase} onChange={handleChange} placeholder="Optional" className={inputClass} />
          </div>
          <div>
            <label htmlFor="coupon-max" className={labelClass}>Max discount</label>
            <input id="coupon-max" name="maxDiscount" type="number" min="0" value={form.maxDiscount} onChange={handleChange} placeholder="Optional" className={inputClass} />
          </div>
          <div>
            <label htmlFor="coupon-expiry" className={labelClass}>Expiry date</label>
            <input id="coupon-expiry" name="expiryDate" type="date" value={form.expiryDate} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label htmlFor="coupon-limit" className={labelClass}>Usage limit</label>
            <input id="coupon-limit" name="usageLimit" type="number" min="1" value={form.usageLimit} onChange={handleChange} placeholder="Unlimited" className={inputClass} />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-2" disabled={saving}>
          {saving ? 'Creating\u2026' : 'Create Coupon'}
        </button>
      </form>

      <div className="flex flex-col gap-4">
        <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#1a1816]">
          All coupons
        </h3>
        <SectionState
          loading={loading}
          error={error}
          empty={coupons.length === 0}
          emptyText="No coupons yet. Create your first one."
          onRetry={retry}
        >
          <ul className="flex flex-col gap-3">
            {coupons.map((coupon) => {
              const expired = coupon.expiryDate && new Date(coupon.expiryDate) < new Date()
              return (
                <li key={coupon._id} className="bg-[#f1eae0] border border-[#ddd5c9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-[#1a1816] tracking-[0.04em]">
                      {coupon.code}
                      <span className="ml-2 text-[12px] font-normal text-[#6a655f]">{coupon.title}</span>
                    </p>
                    <p className="text-[12px] text-[#6a655f] mt-1">
                      {coupon.type === 'percentage' ? `${coupon.value}% off` : `${formatPrice(coupon.value)} off`}
                      {coupon.minPurchase ? ` \u00b7 min ${formatPrice(coupon.minPurchase)}` : ''}
                      {' \u00b7 '}used {coupon.usedCount || 0}
                      {coupon.usageLimit ? `/${coupon.usageLimit}` : ''}
                    </p>
                    <p className="text-[12px] text-[#6a655f]">Expires {formatDate(coupon.expiryDate)}</p>
                  </div>
                  <span
                    className={`inline-flex items-center self-start px-2.5 py-1 border text-[10px] font-semibold tracking-[0.08em] uppercase ${
                      !coupon.isActive || expired
                        ? 'bg-[#f3e3e3] text-[#8a2c2c] border-[#e6c4c4]'
                        : 'bg-[#e3f3e3] text-[#2c7a2c] border-[#c4e4c4]'
                    }`}
                  >
                    {!coupon.isActive ? 'Inactive' : expired ? 'Expired' : 'Active'}
                  </span>
                </li>
              )
            })}
          </ul>
        </SectionState>
      </div>
    </div>
  )
}

function SubscribersPanel() {
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true
    api
      .get('/subscribers')
      .then(({ data }) => {
        if (!active) return
        setSubscribers(data.subscribers || [])
        setError('')
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Failed to load subscribers')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const retry = () => {
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  return (
    <SectionState
      loading={loading}
      error={error}
      empty={subscribers.length === 0}
      emptyText="No newsletter subscribers yet."
      onRetry={retry}
    >
      <div className="border border-[#ddd5c9] bg-[#f1eae0] divide-y divide-[#ddd5c9]">
        {subscribers.map((subscriber) => (
          <div key={subscriber._id || subscriber.email} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-[14px] text-[#1a1816]">{subscriber.email}</p>
            <p className="text-[12px] text-[#6a655f]">
              Joined {formatDate(subscriber.subscribedAt || subscriber.createdAt)}
              {subscriber.isActive === false ? ' \u00b7 Inactive' : ''}
            </p>
          </div>
        ))}
      </div>
    </SectionState>
  )
}

function Admin() {
  const { user } = useAuth()
  const [tab, setTab] = useState('overview')

  return (
    <section className="section" aria-labelledby="admin-page-heading">
      <div className="container-width">
        <div className="mb-8">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8a6a2c] mb-3">
            Admin Panel
          </p>
          <h1 id="admin-page-heading" className="luxury-font text-[34px] sm:text-[42px] leading-[1.15] font-semibold text-[#1a1816]">
            Store Dashboard
          </h1>
          <p className="text-[15px] text-[#5a5550] mt-2">
            Welcome back, {user?.name}. Manage orders, coupons and subscribers from one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-[#ddd5c9] mb-8" role="tablist" aria-label="Admin sections">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-[12px] font-semibold tracking-[0.1em] uppercase border-b-2 transition-colors duration-200 ${
                tab === id
                  ? 'border-[#8a6a2c] text-[#1a1816]'
                  : 'border-transparent text-[#6a655f] hover:text-[#1a1816]'
              }`}
            >
              <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel">
          {tab === 'overview' && <OverviewPanel />}
          {tab === 'orders' && <OrdersPanel />}
          {tab === 'coupons' && <CouponsPanel />}
          {tab === 'subscribers' && <SubscribersPanel />}
        </div>
      </div>
    </section>
  )
}

export default Admin
