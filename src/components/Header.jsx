import { useState } from 'react'

function Header({ cartCount, onSearch, onShowHome, onShowContact, onShowCart }) {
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
        <button onClick={onShowCart} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0 }}>
  <span style={{ fontSize: '22px', lineHeight: 1 }}>🧺{cartCount > 0 ? ` (${cartCount})` : ''}</span>
  <span style={{ fontSize: '11px', color: '#333' }}>Cart</span>
</button>
        
      </div>
    </header>
  )
}
export default Header
