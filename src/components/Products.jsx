function Products({ addToCart,onOrder }) {
  const products = [
    {
      id: 1,
      name: "Velvet Matte Lipstick",
      category: "Lips",
      price: 12,
      image:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
    },
    {
      id: 2,
      name: "Rose Lip Gloss",
      category: "Lips",
      price: 9,
      image:
        "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500",
    },
    {
      id: 3,
      name: "Red Lipstick",
      category: "Lips",
      price: 13,
      image:
        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500",
    },
    {
      id: 4,
      name: "Eye Shadow Palette",
      category: "Eyes",
      price: 22,
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    },
    {
      id: 5,
      name: "Makeup Brush Set",
      category: "Face",
      price: 18,
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    },
    {
      id: 6,
      name: "Glow Makeup Kit",
      category: "Face",
      price: 25,
      image:
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500",
    },
    {
      id: 7,
      name: "Pink Nail Polish",
      category: "Nails",
      price: 8,
      image:
        "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500",
    },
    {
      id: 8,
      name: "Nail Care Kit",
      category: "Nails",
      price: 11,
      image:
        "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=500",
    },
    {
      id: 9,
      name: "Beauty Essentials",
      category: "Face",
      price: 20,
      image:
        "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=500",
    },
    {
      id: 10,
      name: "Lip Care Set",
      category: "Lips",
      price: 10,
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500",
    },
    {
      id: 11,
      name: "Face Glow Serum",
      category: "Face",
      price: 19,
      image:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500",
    },
    {
      id: 12,
      name: "Powder Puff Set",
      category: "Face",
      price: 28,
      image:
        "https://img4.sellvia.com/uploads/2025/10/28/9832973008a2acbe6006e60b752a804b.webp?1000",
    },
  ];

  return (
    <section className="products-page" id="shop">
      <p className="products-small-title">SHOP NOW</p>

      <h2 className="products-title">
        Our <span>Products</span>
      </h2>

      <p className="products-text">Loved by you, made to bloom.</p>

      <a href="#" className="back-home-btn">
        ← Back to Home
      </a>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <p className="product-category">{product.category}</p>

              <h3>{product.name}</h3>

              <p className="product-price">${product.price}.00</p>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

              <button
                className="order-btn"
                onClick={() =>
                  onOrder (product)
                }
              >
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;