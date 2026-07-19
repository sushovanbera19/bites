import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../public/styles/CartPage.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useCart } from "../context/CartContext";
import { menuData } from "../data/menuData";

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();

  const flatRateShipping = items.length > 0 ? 5.0 : 0;
  const total = subtotal + flatRateShipping;

  const relatedPosts = menuData.slice(0, 3);

  useEffect(() => {
    AOS.init({ duration: 700, easing: "ease-in-out", once: true });
  }, []);

  return (
    <>
      <div
        style={{
          textAlign: "center",
          padding: "50px 0 20px",
          fontSize: "30px",
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#333",
        }}
        data-aos="fade-down"
      >
        Your Cart
      </div>

      <div className="cart-container">
        <div className="cart-main">
          <div className="cart-items" data-aos="fade-up">
            {items.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty.</p>
                <Link to="/menu" className="continue-shopping-link">
                  Browse the menu →
                </Link>
              </div>
            ) : (
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, i) => (
                    <tr key={item.id} data-aos="fade-up" data-aos-delay={i * 150}>
                      <td className="item-info">
                        <img src={item.image} alt={item.title} />
                        <span>{item.title}</span>
                      </td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>
                        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                      </td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {items.length > 0 && (
              <div className="cart-actions" data-aos="fade-up" data-aos-delay="300">
                <input type="text" placeholder="Coupon code" />
                <button className="apply-btn">Apply Now</button>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="cart-summary" data-aos="fade-left" data-aos-delay="400">
              <h3>Cart Total</h3>
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="shipping-options">
                <div className="summary-row" style={{ borderBottom: "none" }}>
                  <span>Delivery:</span>
                  <span>Flat rate: ${flatRateShipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="summary-row total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                className="checkout-btn"
                data-aos="zoom-in"
                data-aos-delay="500"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>

        <div className="related-posts" data-aos="fade-up" data-aos-delay="600">
          <h3>You Might Also Like</h3>
          <div className="related-grid">
            {relatedPosts.map((post, i) => (
              <Link
                to={`/product/${post.id}`}
                key={post.id}
                className="related-card"
                data-aos="zoom-in"
                data-aos-delay={i * 150}
              >
                <div className="card-img">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="card-footer">
                  <div>
                    <span>{post.title}</span>
                    <p style={{ margin: 0, fontSize: "12px", color: "#999" }}>
                      {post.category}
                    </p>
                  </div>
                  <span className="price">${post.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
