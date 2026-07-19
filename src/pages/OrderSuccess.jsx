import { Link, useLocation, Navigate } from "react-router-dom";
import "../styles/checkout.css";

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) return <Navigate to="/" replace />;

  return (
    <div className="order-success-page page-container">
      <div className="order-success-icon">✓</div>
      <h2>Order Placed Successfully!</h2>
      <p>
        Thank you, <strong>{order.customer}</strong>. Your order{" "}
        <strong>{order.id}</strong> has been received and is being prepared.
      </p>

      <div className="order-success-card">
        <div className="checkout-summary-row">
          <span>Order ID</span>
          <span>{order.id}</span>
        </div>
        <div className="checkout-summary-row">
          <span>Payment</span>
          <span>{order.payment}</span>
        </div>
        <div className="checkout-summary-row">
          <span>Delivery Address</span>
          <span>{order.address}</span>
        </div>
        <hr />
        {order.items.map((item, i) => (
          <div className="checkout-summary-row" key={i}>
            <span>
              {item.title} × {item.qty}
            </span>
            <span>${(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}
        <hr />
        <div className="checkout-summary-row total">
          <span>Total</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="order-success-actions">
        <Link to="/menu" className="auth-submit-btn" style={{ display: "inline-block" }}>
          Order More
        </Link>
        <Link to="/account" className="back-to-cart-link">
          View my orders →
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
