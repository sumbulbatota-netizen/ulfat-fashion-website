import { useState } from 'react'

function Cart({ cartItems, onRemove, onUpdate, onClear }) {
  const [showForm, setShowForm] = useState(false)
  const [placed, setPlaced] = useState(false)

  let total = 0
  for (let item of cartItems) {
    total = total + item.price * (item.quantity || 1)
  }

  function placeOrder(e) {
    e.preventDefault()
    setPlaced(true)
    setShowForm(false)
    if (onClear) onClear()
  }

  if (placed) {
    return (
      <section className="cart" id="cart">
        <h2>Order Placed</h2>
        <p>Thank you! Your order has been placed successfully.</p>
      </section>
    )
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

      {cartItems.length > 0 && !showForm && (
        <button className="checkout-btn" onClick={() => setShowForm(true)}>
          Checkout
        </button>
      )}

      {showForm && (
        <form className="checkout-form" onSubmit={placeOrder}>
          <h3>Checkout</h3>
          <input type="text" placeholder="Full Name" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="text" placeholder="Address" required />
          <button type="submit">Place Order</button>
        </form>
      )}
    </section>
  )
}
export default Cart
