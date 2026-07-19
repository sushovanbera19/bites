import { useEffect, useState } from "react";
import { MdVisibility } from "react-icons/md";
import AdminTopbar from "../layout/AdminTopbar";
import Badge from "../components/Badge";
import Modal from "../components/Modal";
import { getOrders, updateOrderStatus, orderStatuses } from "../../services/api";

const statusTone = {
  Delivered: "green",
  Preparing: "yellow",
  "Out for Delivery": "blue",
  Pending: "gray",
  Cancelled: "red",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const loadOrders = () => {
    getOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    });
  };

  useEffect(loadOrders, []);

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, status);
    loadOrders();
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
  };

  const filteredOrders =
    filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <>
      <AdminTopbar title="Orders" />
      <div className="admin-page-body">
        <div className="admin-toolbar">
          <div className="admin-filter-chips">
            {["All", ...orderStatuses].map((s) => (
              <button
                key={s}
                className={`filter-chip ${filter === s ? "active" : ""}`}
                onClick={() => setFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-card">
          {loading ? (
            <p className="chart-empty">Loading orders...</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>{order.payment}</td>
                    <td>
                      <select
                        className="status-select"
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      >
                        {orderStatuses.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button className="icon-btn" onClick={() => setSelected(order)}>
                        <MdVisibility />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {selected && (
        <Modal title={`Order ${selected.id}`} onClose={() => setSelected(null)}>
          <div className="order-detail-grid">
            <div>
              <span className="detail-label">Customer</span>
              <p>{selected.customer}</p>
            </div>
            <div>
              <span className="detail-label">Email</span>
              <p>{selected.email}</p>
            </div>
            <div>
              <span className="detail-label">Delivery Address</span>
              <p>{selected.address}</p>
            </div>
            <div>
              <span className="detail-label">Status</span>
              <p>
                <Badge tone={statusTone[selected.status]}>{selected.status}</Badge>
              </p>
            </div>
          </div>

          <h4 className="order-detail-subtitle">Items</h4>
          <table className="admin-table compact">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {selected.items.map((item, i) => (
                <tr key={i}>
                  <td>{item.title}</td>
                  <td>{item.qty}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>${(item.price * item.qty).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="order-detail-total">
            <span>Grand Total</span>
            <strong>${selected.total.toFixed(2)}</strong>
          </div>
        </Modal>
      )}
    </>
  );
};

export default Orders;
