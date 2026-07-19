import { useState } from "react";
import AdminTopbar from "../layout/AdminTopbar";
import { storage } from "../../services/storage";

const SETTINGS_KEY = "bites_restaurant_settings";

const defaultSettings = {
  name: "Bites & Bean",
  email: "hello@bitesnbean.com",
  phone: "+91 90000 00000",
  address: "12 Culinary Lane, Kolkata, West Bengal",
  openTime: "10:00",
  closeTime: "23:00",
  deliveryRadius: "10",
};

const Settings = () => {
  const [form, setForm] = useState(() => storage.get(SETTINGS_KEY, defaultSettings));
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    storage.set(SETTINGS_KEY, form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <AdminTopbar title="Settings" />
      <div className="admin-page-body">
        <div className="admin-card" style={{ maxWidth: 640 }}>
          <div className="admin-card-header">
            <h3>Restaurant Profile</h3>
            <span className="admin-card-subtitle">
              This information will power the customer-facing site once connected to the backend.
            </span>
          </div>

          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Restaurant Name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <div className="admin-form-row">
              <label>
                Contact Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label>
                Contact Phone
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </label>
            </div>
            <label>
              Address
              <textarea
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </label>
            <div className="admin-form-row">
              <label>
                Opening Time
                <input
                  type="time"
                  value={form.openTime}
                  onChange={(e) => setForm({ ...form, openTime: e.target.value })}
                />
              </label>
              <label>
                Closing Time
                <input
                  type="time"
                  value={form.closeTime}
                  onChange={(e) => setForm({ ...form, closeTime: e.target.value })}
                />
              </label>
            </div>
            <label>
              Delivery Radius (km)
              <input
                type="number"
                value={form.deliveryRadius}
                onChange={(e) => setForm({ ...form, deliveryRadius: e.target.value })}
              />
            </label>

            <button type="submit" className="primary-btn full-width">
              Save Settings
            </button>
            {saved && <p className="review-success-msg">Settings saved.</p>}
          </form>
        </div>
      </div>
    </>
  );
};

export default Settings;
