import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";
import "../styles/checkout.css";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/api";

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    paymentMethod: "card",
  });
  const [placing, setPlacing] = useState(false);

  const shipping = items.length > 0 ? 5.0 : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    if (items.length === 0 && !placing) {
      navigate("/menu");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPlacing(true);
    const order = await createOrder({
      customer: form.name,
      email: form.email,
      address: form.address,
      items: items.map((i) => ({ title: i.title, qty: i.quantity, price: i.price })),
      total,
      payment: form.paymentMethod === "cod" ? "Cash on Delivery" : "Paid",
    });
    clearCart();
    navigate("/order-success", { state: { order } });
  };

  return (
    <div className="checkout-page page-container">
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Delivery Details</h3>
          <label>
            Full Name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Phone Number
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 98765 43210"
            />
          </label>
          <label>
            Delivery Address
            <textarea
              rows={3}
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="House no, street, city, pin code"
            />
          </label>

          <h3>Payment Method</h3>
          <div className="payment-options">
            <label className={`payment-option ${form.paymentMethod === "card" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={form.paymentMethod === "card"}
                onChange={() => setForm({ ...form, paymentMethod: "card" })}
              />
              Credit / Debit Card
            </label>
            <label className={`payment-option ${form.paymentMethod === "upi" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={form.paymentMethod === "upi"}
                onChange={() => setForm({ ...form, paymentMethod: "upi" })}
              />
              UPI
            </label>
            <label className={`payment-option ${form.paymentMethod === "cod" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={form.paymentMethod === "cod"}
                onChange={() => setForm({ ...form, paymentMethod: "cod" })}
              />
              Cash on Delivery
            </label>
          </div>

          <button type="submit" className="auth-submit-btn" disabled={placing}>
            {placing ? "Placing order..." : `Place Order · $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          {items.map((item) => (
            <div className="checkout-summary-row" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="checkout-summary-row">
            <span>Delivery</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="checkout-summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/cart" className="back-to-cart-link">← Back to cart</Link>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
