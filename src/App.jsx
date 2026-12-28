import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Cart from './components/Cart'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useState([])
  const [searchText, setSearchText] = useState('')
  const [page, setPage] = useState('home')

  function addToCart(item) {
    const alreadyAdded = cartItems.find((cartItem) => cartItem.id === item.id)
    if (alreadyAdded) {
      setCartItems(cartItems.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
          : cartItem
      ))
      return
    }
    setCartItems([...cartItems, { ...item, quantity: 1 }])
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) {
      removeFromCart(id)
      return
    }
    setCartItems(cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    ))
  }

  function orderNow(item) {
    addToCart(item)
    alert('Order placed for ' + item.name)
    setPage('cart')
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  return (
    <div>
      <Header
        cartCount={cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)}
        onSearch={(text) => { setSearchText(text); setPage('home')}}
        onShowHome={() => setPage('home')}
        onShowContact={() => setPage('contact')}
        onShowCart={() => setPage('cart')}
      />
      {page === 'contact' && (
        <Contact onShowHome={() => setPage('home')} />
      )}
      {page === 'home' && (
        <div>
          <Hero />
          <Categories addToCart={addToCart} onOrder={orderNow} onSelect={setSelectedCategory} />
          <Products
            selectedCategory={selectedCategory}
            searchText={searchText}
            addToCart={addToCart}
            onOrder={orderNow}
          />
          
        </div>
      )}
      {page === 'cart' && (
        <Cart
          cartItems={cartItems}
          onRemove={removeFromCart}
          onUpdate={updateQuantity}
          onClear={() => setCartItems([])}
          onShowHome={() => setPage('home')}
        />
      )}
      <Footer />
    </div>
  )
}
export default App
