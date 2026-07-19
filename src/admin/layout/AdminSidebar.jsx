import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdReceiptLong,
  MdRestaurantMenu,
  MdPeople,
  MdStarRate,
  MdArticle,
  MdSettings,
  MdRestaurant,
} from "react-icons/md";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <MdDashboard /> },
  { to: "/admin/orders", label: "Orders", icon: <MdReceiptLong /> },
  { to: "/admin/menu", label: "Menu Management", icon: <MdRestaurantMenu /> },
  { to: "/admin/customers", label: "Customers", icon: <MdPeople /> },
  { to: "/admin/reviews", label: "Reviews", icon: <MdStarRate /> },
  { to: "/admin/blog", label: "Blog Posts", icon: <MdArticle /> },
  { to: "/admin/settings", label: "Settings", icon: <MdSettings /> },
];

const AdminSidebar = () => {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <MdRestaurant className="admin-brand-icon" />
        <span>
          Bites <b>Admin</b>
        </span>
      </div>

      <nav className="admin-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `admin-nav-link ${isActive ? "active" : ""}`}
          >
            <span className="admin-nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <NavLink to="/" className="admin-nav-link">
          ← Back to Website
        </NavLink>
      </div>
    </aside>
  );
};

export default AdminSidebar;
