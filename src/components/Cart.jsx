function Cart({ cartItems, onRemove, onUpdate }) {
  let total = 0
  for (let item of cartItems) {
    total = total + item.price * (item.quantity || 1)
  }
  return (
    <section className="cart" id="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 && <p>Your cart is empty</p>}
      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />
          <span>{item.name}</span>
          <span>${item.price}.00</span>
          <button onClick={() => onUpdate(item.id, (item.quantity || 1) - 1)}>-</button>
          <span>{item.quantity || 1}</span>
          <button onClick={() => onUpdate(item.id, (item.quantity || 1) + 1)}>+</button>
          <button onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${total}.00</h3>
    </section>
  )
}
export default Cart
