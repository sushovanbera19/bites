import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/account.css";
import { useAuth } from "../context/AuthContext";
import { getOrders } from "../services/api";

const statusColor = {
  Delivered: "status-delivered",
  Preparing: "status-preparing",
  "Out for Delivery": "status-transit",
  Pending: "status-pending",
  Cancelled: "status-cancelled",
};

const Account = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate("/login", { state: { from: "/account" } });
    }
  }, [user, navigate]);

  useEffect(() => {
    if (!user) return;
    getOrders().then((all) => {
      setOrders(all.filter((o) => o.email === user.email));
    });
  }, [user]);

  if (!user) return null;

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="account-page page-container">
      <div className="account-header">
        <div className="account-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Log Out
        </button>
      </div>

      <h3 className="account-section-title">My Orders</h3>

      {orders.length === 0 ? (
        <div className="account-empty">
          <p>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="account-orders">
          {orders.map((order) => (
            <div className="account-order-card" key={order.id}>
              <div className="account-order-top">
                <div>
                  <h4>{order.id}</h4>
                  <span>{order.date}</span>
                </div>
                <span className={`status-badge ${statusColor[order.status] || ""}`}>
                  {order.status}
                </span>
              </div>
              <div className="account-order-items">
                {order.items.map((item, i) => (
                  <span key={i}>
                    {item.title} × {item.qty}
                    {i < order.items.length - 1 ? ", " : ""}
                  </span>
                ))}
              </div>
              <div className="account-order-bottom">
                <span>Total</span>
                <strong>${order.total.toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Account;
