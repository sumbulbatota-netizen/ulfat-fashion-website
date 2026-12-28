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
      return
    }
    setCartItems([...cartItems, item])
  }

  function orderNow(item) {
    addToCart(item)
    alert('Order placed for ' + item.name)
    window.location.hash = 'cart'
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  return (
    <div>
      <Header
        cartCount={cartItems.length}
        onSearch={(text) => { setSearchText(text); setPage('home')}}
        onShowHome={() => setPage('home')}
        onShowContact={() => setPage('contact')}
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
          <Cart cartItems={cartItems} onRemove={removeFromCart} />
        </div>
      )}
      <Footer />
    </div>
  )
}
export default App
