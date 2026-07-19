import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MdReceiptLong,
  MdAttachMoney,
  MdPeople,
  MdRestaurantMenu,
} from "react-icons/md";
import AdminTopbar from "../layout/AdminTopbar";
import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";
import Badge from "../components/Badge";
import { getDashboardStats } from "../../services/api";

const statusTone = {
  Delivered: "green",
  Preparing: "yellow",
  "Out for Delivery": "blue",
  Pending: "gray",
  Cancelled: "red",
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);

  return (
    <>
      <AdminTopbar title="Dashboard" />
      <div className="admin-page-body">
        {!stats ? (
          <p className="chart-empty">Loading dashboard...</p>
        ) : (
          <>
            <div className="stat-grid">
              <StatCard
                icon={<MdReceiptLong />}
                label="Total Orders"
                value={stats.totalOrders}
                accent="#ffb60a"
              />
              <StatCard
                icon={<MdAttachMoney />}
                label="Total Revenue"
                value={`$${stats.totalRevenue.toFixed(2)}`}
                accent="#2e9e5b"
              />
              <StatCard
                icon={<MdPeople />}
                label="Customers"
                value={stats.totalCustomers}
                accent="#3b82f6"
              />
              <StatCard
                icon={<MdRestaurantMenu />}
                label="Menu Items"
                value={stats.totalMenuItems}
                accent="#e0453e"
              />
            </div>

            <div className="admin-grid-2">
              <div className="admin-card">
                <div className="admin-card-header">
                  <h3>Sales Overview</h3>
                  <span className="admin-card-subtitle">By order date</span>
                </div>
                <BarChart data={stats.salesByDay} />
              </div>

              <div className="admin-card">
                <div className="admin-card-header">
                  <h3>Recent Orders</h3>
                  <Link to="/admin/orders" className="admin-view-all">
                    View all →
                  </Link>
                </div>
                <table className="admin-table compact">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map((o) => (
                      <tr key={o.id}>
                        <td>{o.id}</td>
                        <td>{o.customer}</td>
                        <td>${o.total.toFixed(2)}</td>
                        <td>
                          <Badge tone={statusTone[o.status]}>{o.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {stats.pendingReviews > 0 && (
              <div className="admin-alert-banner">
                <span>
                  You have <strong>{stats.pendingReviews}</strong> review
                  {stats.pendingReviews > 1 ? "s" : ""} waiting for moderation.
                </span>
                <Link to="/admin/reviews">Review now →</Link>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default Dashboard;
