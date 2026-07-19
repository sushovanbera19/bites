import { useEffect, useState } from "react";
import { MdAdd, MdEdit, MdDelete } from "react-icons/md";
import AdminTopbar from "../layout/AdminTopbar";
import Modal from "../components/Modal";
import {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from "../../services/api";

const emptyForm = {
  title: "",
  excerpt: "",
  category: "",
  author: "Bites & Bean Team",
  image: "",
  readTime: "4 min read",
};

const BlogAdmin = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadPosts = () => {
    getBlogPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  };

  useEffect(loadPosts, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      author: post.author,
      image: post.image,
      readTime: post.readTime,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      image: form.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    };
    if (editingId) {
      await updateBlogPost(editingId, payload);
    } else {
      await createBlogPost(payload);
    }
    setModalOpen(false);
    loadPosts();
  };

  const confirmDelete = async () => {
    await deleteBlogPost(deleteTarget.id);
    setDeleteTarget(null);
    loadPosts();
  };

  return (
    <>
      <AdminTopbar title="Blog Posts" />
      <div className="admin-page-body">
        <div className="admin-toolbar">
          <span className="admin-toolbar-count">{posts.length} posts</span>
          <button className="primary-btn" onClick={openAddModal}>
            <MdAdd /> New Post
          </button>
        </div>

        <div className="admin-card">
          {loading ? (
            <p className="chart-empty">Loading posts...</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Post</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className="menu-table-item">
                      <img src={post.image} alt={post.title} />
                      <span>{post.title}</span>
                    </td>
                    <td>{post.category}</td>
                    <td>{post.author}</td>
                    <td>{post.date}</td>
                    <td className="table-actions">
                      <button className="icon-btn" onClick={() => openEditModal(post)}>
                        <MdEdit />
                      </button>
                      <button
                        className="icon-btn danger"
                        onClick={() => setDeleteTarget(post)}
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
        <Modal title={editingId ? "Edit Post" : "New Blog Post"} onClose={() => setModalOpen(false)}>
          <form className="admin-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </label>
            <label>
              Excerpt
              <textarea
                rows={3}
                required
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              />
            </label>
            <div className="admin-form-row">
              <label>
                Category
                <input
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                />
              </label>
              <label>
                Read Time
                <input
                  value={form.readTime}
                  onChange={(e) => setForm({ ...form, readTime: e.target.value })}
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
              Author
              <input
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
              />
            </label>
            <button type="submit" className="primary-btn full-width">
              {editingId ? "Save Changes" : "Publish Post"}
            </button>
          </form>
        </Modal>
      )}

      {deleteTarget && (
        <Modal title="Delete Post" onClose={() => setDeleteTarget(null)} width={400}>
          <p>
            Are you sure you want to delete <strong>{deleteTarget.title}</strong>?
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

export default BlogAdmin;
