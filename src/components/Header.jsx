import { useState } from 'react'

function Header({ cartCount, onSearch, onShowHome, onShowContact }) {
  const [word, setWord] = useState('')

  function doSearch() {
    onSearch(word)
    window.location.hash = 'shop'
  }

  return (
    <header className="header" id="home">
      <div className="logo">
        <h1>🌸 Blush Bloom</h1>
        <p>BEAUTY & COSMETICS</p>
      </div>
      <nav>
      <a href="#" onClick={(e) => { e.preventDefault(); onShowHome() }}>Home</a>  
        <a href="#shop">Shop</a>
        <a href="#categories">Categories</a>
      <a href="#" onClick={(e) => { e.preventDefault(); onShowContact() }}>Contact</a>  
      </nav>
      <div className="search-area">
        <input
          className="search-box"
          type="text"
          placeholder="Search products..."
          onChange={(e) => setWord(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              doSearch()
            }
          }}
        />
        <button className="search-btn" onClick={doSearch}>
          🔍 Search
        </button>
      </div>
      <div className="header-icons">
        <span>👤</span>
        <span>♡</span>
        <a href="#cart">🛍️ ({cartCount})</a>
      </div>
    </header>
  )
}
export default Header