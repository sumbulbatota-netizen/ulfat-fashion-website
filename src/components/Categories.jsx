 function Categories({ onSelect, addToCart, onOrder  }) {
 const products = [
    {
      id: 101,
      name: "Matte Foundation",
      category: "Face",
      price: 16,
      image: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=500",
    },
    {
      id: 102,
      name: "Full Cover Concealer",
      category: "Face",
      price: 12,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    },
    {
      id: 103,
      name: "Lip & Cheek Tint",
      category: "Lips",
      price: 10,
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
    },
    {
      id: 104,
      name: "Pink Blush On",
      category: "Face",
      price: 11,
      image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500",
    },
    {
      id: 105,
      name: "Compact Face Powder",
      category: "Face",
      price: 14,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500",
    },
    {
      id: 106,
      name: "Tint",
      category: "Lips",
      price: 9,
    image: "https://keepingbeautiful.com/img/products/mirror-glaze-lip-tint/editorial-hero.webp"
    },
    {
      id: 107,
      name: "Black Eyeliner",
      category: "Eyes",
      price: 500,
      image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600",
    },
    {
      id: 108,
      name: "Eyeshadow Palette",
      category: "Eyes",
      price: 18,
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500",
    },
    {
      id: 109,
      name: "Glow Highlighter",
      category: "Face",
      price: 13,
      image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500",
    },
    {
      id: 110,
      name: "Makeup Primer",
      category: "Face",
      price: 15,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    },
    {
      id: 111,
      name: "Makeup Brush Set",
      category: "Face",
      price: 18,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    },
    {
      id: 112,
      name: "Complete Makeup Box",
      category: "Face",
      price: 28,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    },
  ]
    return (
    <section id="categories" className="categories-section">
      <p className="section-small">NEW COLLECTION</p>
      <h2 className="section-title">Shop by Category</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => onSelect(product.category)}
          >
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p className="price">${product.price}.00</p>
           <button className="add-cart-btn" onClick={(e) => { e.stopPropagation(); addToCart(product); }}>
  Add to Cart
</button>
<button className="order-btn" onClick={(e) => { e.stopPropagation(); onOrder(product); }}>
  Order Now
</button>
          </div>
        ))}
      </div>
    </section>
  ) 
}


export default Categories
