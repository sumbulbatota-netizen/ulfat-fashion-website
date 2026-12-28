function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-small">NEW COLLECTION • VEGAN & CRUELTY-FREE</p>
        <h2>Glow Like a Bloom</h2>
        <p>Discover clean, luxurious makeup essentials made to enhance your natural radiance.</p>
        <a href="#shop" className="shop-btn">Shop Now</a>
        <div className="hero-badges">
          <span>🌿 100% Vegan</span>
          <span>🐰 Cruelty-Free</span>
          <span>✓ Dermatologist Tested</span>
        </div>
      </div>
      <img
        className="hero-image"
        src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900"
        alt="Makeup products"
      />
    </section>
  )
}
export default Hero