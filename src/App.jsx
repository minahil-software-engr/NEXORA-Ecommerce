import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import Layout from './components/common/Layout'
import Home from './pages/Home/Home'
import Shop from './pages/Shop/Shop'
import Categories from './pages/Categories/Categories'
import NewArrivalsPage from './pages/NewArrivals/NewArrivalsPage'
import Contact from './pages/Contact/Contact'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Account from './pages/Account/Account'
import Checkout from './pages/Checkout/Checkout'
import NotFound from './pages/NotFound/NotFound'
import Admin from './pages/Admin/Admin'
import AdminRoute from './components/admin/AdminRoute'
import api from './api/axios'
import { AuthProvider } from './context/AuthContext'

const CART_STORAGE_KEY = 'nexora-cart'
const WISHLIST_STORAGE_KEY = 'nexora-wishlist'

const readStorage = (key) => {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const writeStorage = (key, value) => {
  if (typeof window === 'undefined') return false
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

const sanitizeCart = (value) => {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  return value.reduce((items, entry) => {
    if (!entry?.id || seen.has(entry.id)) return items
    seen.add(entry.id)
    items.push({
      id: String(entry.id),
      name: typeof entry.name === 'string' ? entry.name : 'NEXORA piece',
      category: typeof entry.category === 'string' ? entry.category : 'NEXORA',
      price: Number(entry.price) || 0,
      image: typeof entry.image === 'string' ? entry.image : '',
      alt: typeof entry.alt === 'string' ? entry.alt : '',
      qty: Math.min(99, Math.max(1, Number(entry.qty) || 1)),
    })
    return items
  }, [])
}

const sanitizeWishlist = (value) => {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  return value.reduce((items, entry) => {
    if (!entry?.id || seen.has(entry.id)) return items
    seen.add(entry.id)
    items.push({
      id: String(entry.id),
      name: typeof entry.name === 'string' ? entry.name : 'NEXORA piece',
      category: typeof entry.category === 'string' ? entry.category : 'NEXORA',
      price: Number(entry.price) || 0,
      image: typeof entry.image === 'string' ? entry.image : '',
      alt: typeof entry.alt === 'string' ? entry.alt : '',
    })
    return items
  }, [])
}

function App() {
  const [cartItems, setCartItems] = useState(() => sanitizeCart(readStorage(CART_STORAGE_KEY)))
  const [wishlistItems, setWishlistItems] = useState(() =>
    sanitizeWishlist(readStorage(WISHLIST_STORAGE_KEY))
  )
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // Check auth on mount
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api.get('/users/profile').catch(() => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      })
    }
  }, [])

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cartItems)
  }, [cartItems])

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlistItems)
  }, [wishlistItems])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0), [cartItems])
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * item.qty, 0),
    [cartItems]
  )
  const wishlistIds = useMemo(() => wishlistItems.map((item) => item.id), [wishlistItems])
  const wishlistCount = wishlistIds.length

  const openCart = () => {
    setWishlistOpen(false)
    setSearchOpen(false)
    setCartOpen(true)
  }

  const openWishlist = () => {
    setCartOpen(false)
    setSearchOpen(false)
    setWishlistOpen(true)
  }

  const openSearch = () => {
    setCartOpen(false)
    setWishlistOpen(false)
    setSearchOpen(true)
  }

  const handleAddToCart = (product) => {
    if (!product?.id) return

    const cartItem = {
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      alt: product.alt,
      qty: 1,
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: Math.min(99, item.qty + 1),
                image: item.image || cartItem.image,
                alt: item.alt || cartItem.alt,
                category: item.category || cartItem.category,
              }
            : item
        )
      }
      return [...prev, cartItem]
    })
    toast.success(`${product.name} added to your bag`)
  }

  const handleToggleWishlist = (product) => {
    if (!product?.id) return
    const exists = wishlistItems.some((item) => item.id === product.id)

    setWishlistItems((prev) =>
      exists
        ? prev.filter((item) => item.id !== product.id)
        : [
            ...prev,
            {
              id: product.id,
              name: product.name,
              category: product.category,
              price: product.price,
              image: product.image,
              alt: product.alt,
            },
          ]
    )
    toast(exists ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: exists ? '♡' : '♥',
    })
  }

  const handleRemoveFromWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((entry) => entry.id !== id))
  }

  const handleQuantityChange = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.min(99, Math.max(1, Number(item.qty) + change)) }
          : item
      )
    )
  }

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearCart = () => {
    setCartItems([])
    setCartOpen(false)
    setWishlistOpen(false)
    setSearchOpen(false)
  }

  const shoppingProps = {
    onAddToCart: handleAddToCart,
    onToggleWishlist: handleToggleWishlist,
    wishlistIds,
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout
          cartOpen={cartOpen}
          wishlistOpen={wishlistOpen}
          searchOpen={searchOpen}
          cartItems={cartItems}
          cartCount={cartCount}
          cartTotal={cartTotal}
          wishlistItems={wishlistItems}
          wishlistCount={wishlistCount}
          onOpenCart={openCart}
          onOpenWishlist={openWishlist}
          onOpenSearch={openSearch}
          onCloseCart={() => setCartOpen(false)}
          onCloseWishlist={() => setWishlistOpen(false)}
          onCloseSearch={() => setSearchOpen(false)}
          onQuantityChange={handleQuantityChange}
          onRemoveFromCart={handleRemoveFromCart}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onAddToCart={handleAddToCart}
        >
          <Routes>
            <Route path="/" element={<Home {...shoppingProps} />} />
            <Route path="/shop" element={<Shop {...shoppingProps} />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage {...shoppingProps} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/account" element={<Account />} />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <Admin />
                </AdminRoute>
              }
            />
            <Route path="/checkout" element={<Checkout cartItems={cartItems} cartTotal={cartTotal} onClearCart={handleClearCart} />} />
            <Route path="/product/:id" element={<ProductDetail {...shoppingProps} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App