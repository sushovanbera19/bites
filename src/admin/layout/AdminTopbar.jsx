import { useAdminAuth } from "../../context/AdminAuthContext";
import { MdLogout } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const AdminTopbar = ({ title }) => {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <header className="admin-topbar">
      <h1>{title}</h1>
      <div className="admin-topbar-right">
        <div className="admin-profile">
          <div className="admin-avatar">{admin?.name?.charAt(0) || "A"}</div>
          <span>{admin?.name || "Admin"}</span>
        </div>
        <button className="admin-logout-btn" onClick={handleLogout}>
          <MdLogout /> Logout
        </button>
      </div>
    </header>
  );
};

export default AdminTopbar;
