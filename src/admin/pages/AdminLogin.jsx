import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdRestaurant } from "react-icons/md";
import { useAdminAuth } from "../../context/AdminAuthContext";
import "../../styles/admin.css";

const AdminLogin = () => {
  const { login } = useAdminAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-brand">
          <MdRestaurant />
          <span>Bites &amp; Bean</span>
        </div>
        <h2>Admin Panel Login</h2>
        <p className="admin-login-subtitle">
          Restricted access — restaurant staff only.
        </p>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <label>
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@bitesnbean.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="admin-login-hint">
          Demo credentials: <code>admin@bitesnbean.com</code> /{" "}
          <code>admin123</code>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
