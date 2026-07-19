import { useEffect, useState } from "react";
import AdminTopbar from "../layout/AdminTopbar";
import Badge from "../components/Badge";
import { getCustomers } from "../../services/api";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getCustomers().then((data) => {
      setCustomers(data);
      setLoading(false);
    });
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <AdminTopbar title="Customers" />
      <div className="admin-page-body">
        <div className="admin-toolbar">
          <span className="admin-toolbar-count">{customers.length} customers</span>
          <input
            className="admin-search-input"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="admin-card">
          {loading ? (
            <p className="chart-empty">Loading customers...</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Orders</th>
                  <th>Total Spent</th>
                  <th>Joined</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>
                      <div>{c.email}</div>
                      <div className="admin-table-subtext">{c.phone}</div>
                    </td>
                    <td>{c.orders}</td>
                    <td>${c.totalSpent.toFixed(2)}</td>
                    <td>{c.joined}</td>
                    <td>
                      <Badge tone={c.status === "Active" ? "green" : "gray"}>
                        {c.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Customers;
