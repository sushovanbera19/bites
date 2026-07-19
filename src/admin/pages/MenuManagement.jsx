import { useEffect, useState } from "react";
import { MdAdd, MdEdit, MdDelete } from "react-icons/md";
import AdminTopbar from "../layout/AdminTopbar";
import Modal from "../components/Modal";
import {
  getMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../../services/api";
import { categories } from "../../data/menuData";

const emptyForm = {
  title: "",
  category: categories[1] || "Main Course",
  price: "",
  image: "",
  description: "",
  rating: 4,
};

const MenuManagement = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadMenu = () => {
    getMenu().then((data) => {
      setMenu(data);
      setLoading(false);
    });
  };

  useEffect(loadMenu, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      price: item.price,
      image: item.image,
      description: item.description,
      rating: item.rating,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      rating: Number(form.rating),
      image: form.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    };

    if (editingId) {
      await updateMenuItem(editingId, payload);
    } else {
      await createMenuItem(payload);
    }
    setModalOpen(false);
    loadMenu();
  };

  const confirmDelete = async () => {
    await deleteMenuItem(deleteTarget.id);
    setDeleteTarget(null);
    loadMenu();
  };

  return (
    <>
      <AdminTopbar title="Menu Management" />
      <div className="admin-page-body">
        <div className="admin-toolbar">
          <span className="admin-toolbar-count">{menu.length} dishes</span>
          <button className="primary-btn" onClick={openAddModal}>
            <MdAdd /> Add Dish
          </button>
        </div>

        <div className="admin-card">
          {loading ? (
            <p className="chart-empty">Loading menu...</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {menu.map((item) => (
                  <tr key={item.id}>
                    <td className="menu-table-item">
                      <img src={item.image} alt={item.title} />
                      <span>{item.title}</span>
                    </td>
                    <td>{item.category}</td>
                    <td>${Number(item.price).toFixed(2)}</td>
                    <td>{"★".repeat(item.rating)}</td>
                    <td className="table-actions">
                      <button className="icon-btn" onClick={() => openEditModal(item)}>
                        <MdEdit />
                      </button>
                      <button
                        className="icon-btn danger"
                        onClick={() => setDeleteTarget(item)}
                      >
                        <MdDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modalOpen && (
        <Modal
          title={editingId ? "Edit Dish" : "Add New Dish"}
          onClose={() => setModalOpen(false)}
        >
          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Dish Name
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </label>
            <div className="admin-form-row">
              <label>
                Category
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {categories
                    .filter((c) => c !== "All")
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                Price ($)
                <input
                  type="number"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>
            </div>
            <label>
              Image URL
              <input
                placeholder="https://..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </label>
            <label>
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </label>
            <label>
              Rating
              <select
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Star{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="primary-btn full-width">
              {editingId ? "Save Changes" : "Add Dish"}
            </button>
          </form>
        </Modal>
      )}

      {deleteTarget && (
        <Modal title="Delete Dish" onClose={() => setDeleteTarget(null)} width={400}>
          <p>
            Are you sure you want to delete <strong>{deleteTarget.title}</strong>?
            This cannot be undone.
          </p>
          <div className="admin-form-row" style={{ marginTop: 20 }}>
            <button className="secondary-btn full-width" onClick={() => setDeleteTarget(null)}>
              Cancel
            </button>
            <button className="danger-btn full-width" onClick={confirmDelete}>
              Delete
            </button>
          </div>
        </Modal>
      )}
    </>
  );
};

export default MenuManagement;
