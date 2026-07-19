// ---------------------------------------------------------------------------
// Mock API layer
// ---------------------------------------------------------------------------
// Every function here returns a Promise, exactly like a real fetch() call
// would, and is named the way a REST endpoint would be (getMenu, createOrder,
// loginUser, etc). Right now they just read/write localStorage with a small
// artificial delay so loading states in the UI behave realistically.
//
// When the Python backend is ready, this is the ONLY file that needs to
// change — swap the body of each function for a fetch() call to your API,
// keep the function names and return shapes the same, and the rest of the
// app (pages, components, admin panel) will keep working unmodified.
//
//   export const getMenu = () =>
//     fetch(`${BASE_URL}/menu`).then((res) => res.json());
//
// ---------------------------------------------------------------------------

import { storage, STORAGE_KEYS } from "./storage";
import { menuData } from "../data/menuData";
import { ordersData } from "../data/ordersData";
import { customersData } from "../data/customersData";
import { reviewsData } from "../data/reviewsData";
import { blogData } from "../data/blogData";

export { orderStatuses } from "../data/ordersData";

export const BASE_URL = "/api"; // placeholder base URL for the future backend

const delay = (data, ms = 300) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

const seed = (key, fallbackData) => {
  const existing = storage.get(key, null);
  if (existing) return existing;
  storage.set(key, fallbackData);
  return fallbackData;
};

/* ------------------------------- Menu ---------------------------------- */

export const getMenu = () => delay(seed(STORAGE_KEYS.MENU, menuData));

export const getMenuItem = async (id) => {
  const menu = await getMenu();
  return menu.find((item) => String(item.id) === String(id)) || null;
};

export const createMenuItem = async (item) => {
  const menu = await getMenu();
  const newItem = { ...item, id: Date.now() };
  const updated = [newItem, ...menu];
  storage.set(STORAGE_KEYS.MENU, updated);
  return delay(newItem);
};

export const updateMenuItem = async (id, changes) => {
  const menu = await getMenu();
  const updated = menu.map((item) =>
    String(item.id) === String(id) ? { ...item, ...changes } : item
  );
  storage.set(STORAGE_KEYS.MENU, updated);
  return delay(updated.find((item) => String(item.id) === String(id)));
};

export const deleteMenuItem = async (id) => {
  const menu = await getMenu();
  const updated = menu.filter((item) => String(item.id) !== String(id));
  storage.set(STORAGE_KEYS.MENU, updated);
  return delay({ success: true });
};

/* ------------------------------ Reviews --------------------------------- */

export const getReviews = () => delay(seed(STORAGE_KEYS.REVIEWS, reviewsData));

export const createReview = async (review) => {
  const reviews = await getReviews();
  const newReview = {
    ...review,
    id: Date.now(),
    date: new Date().toISOString().slice(0, 10),
    status: "pending",
  };
  storage.set(STORAGE_KEYS.REVIEWS, [newReview, ...reviews]);
  return delay(newReview);
};

export const updateReviewStatus = async (id, status) => {
  const reviews = await getReviews();
  const updated = reviews.map((r) =>
    String(r.id) === String(id) ? { ...r, status } : r
  );
  storage.set(STORAGE_KEYS.REVIEWS, updated);
  return delay({ success: true });
};

export const deleteReview = async (id) => {
  const reviews = await getReviews();
  storage.set(
    STORAGE_KEYS.REVIEWS,
    reviews.filter((r) => String(r.id) !== String(id))
  );
  return delay({ success: true });
};

/* -------------------------------- Blog ----------------------------------- */

export const getBlogPosts = () => delay(seed(STORAGE_KEYS.BLOG, blogData));

export const getBlogPost = async (id) => {
  const posts = await getBlogPosts();
  return posts.find((p) => String(p.id) === String(id)) || null;
};

export const createBlogPost = async (post) => {
  const posts = await getBlogPosts();
  const newPost = { ...post, id: Date.now(), date: new Date().toISOString().slice(0, 10) };
  storage.set(STORAGE_KEYS.BLOG, [newPost, ...posts]);
  return delay(newPost);
};

export const updateBlogPost = async (id, changes) => {
  const posts = await getBlogPosts();
  const updated = posts.map((p) =>
    String(p.id) === String(id) ? { ...p, ...changes } : p
  );
  storage.set(STORAGE_KEYS.BLOG, updated);
  return delay(updated.find((p) => String(p.id) === String(id)));
};

export const deleteBlogPost = async (id) => {
  const posts = await getBlogPosts();
  storage.set(
    STORAGE_KEYS.BLOG,
    posts.filter((p) => String(p.id) !== String(id))
  );
  return delay({ success: true });
};

/* ------------------------------- Orders ---------------------------------- */

export const getOrders = () => delay(seed(STORAGE_KEYS.ORDERS, ordersData));

export const getOrder = async (id) => {
  const orders = await getOrders();
  return orders.find((o) => o.id === id) || null;
};

export const createOrder = async (order) => {
  const orders = await getOrders();
  const newOrder = {
    ...order,
    id: `ORD-${1000 + orders.length + 1}`,
    status: "Pending",
    payment: order.payment || "Paid",
    date: new Date().toISOString().slice(0, 10),
  };
  storage.set(STORAGE_KEYS.ORDERS, [newOrder, ...orders]);
  return delay(newOrder);
};

export const updateOrderStatus = async (id, status) => {
  const orders = await getOrders();
  const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
  storage.set(STORAGE_KEYS.ORDERS, updated);
  return delay(updated.find((o) => o.id === id));
};

/* ------------------------------ Customers --------------------------------- */

export const getCustomers = () =>
  delay(seed(STORAGE_KEYS.CUSTOMERS, customersData));

/* -------------------------------- Auth ------------------------------------ */
// Mock authentication. Replace with real JWT / session calls to the Python
// backend later (e.g. POST /api/auth/login, POST /api/auth/register).

export const registerUser = async ({ name, email, password }) => {
  const users = storage.get("bites_users_db", []);
  if (users.some((u) => u.email === email)) {
    throw new Error("An account with this email already exists.");
  }
  const newUser = { id: Date.now(), name, email, password };
  storage.set("bites_users_db", [...users, newUser]);
  const session = { id: newUser.id, name, email };
  storage.set(STORAGE_KEYS.USER, session);
  return delay(session);
};

export const loginUser = async ({ email, password }) => {
  const users = storage.get("bites_users_db", []);
  const found = users.find((u) => u.email === email && u.password === password);
  if (!found) {
    throw new Error("Invalid email or password.");
  }
  const session = { id: found.id, name: found.name, email: found.email };
  storage.set(STORAGE_KEYS.USER, session);
  return delay(session);
};

export const logoutUser = () => {
  storage.remove(STORAGE_KEYS.USER);
  return delay({ success: true });
};

export const getCurrentUser = () => storage.get(STORAGE_KEYS.USER, null);

// Admin login — mock credentials, replace with real backend auth later.
const ADMIN_CREDENTIALS = { email: "admin@bitesnbean.com", password: "admin123" };

export const loginAdmin = async ({ email, password }) => {
  if (email !== ADMIN_CREDENTIALS.email || password !== ADMIN_CREDENTIALS.password) {
    throw new Error("Invalid admin credentials.");
  }
  const session = { email, name: "Restaurant Admin", role: "admin" };
  storage.set(STORAGE_KEYS.ADMIN, session);
  return delay(session);
};

export const logoutAdmin = () => {
  storage.remove(STORAGE_KEYS.ADMIN);
  return delay({ success: true });
};

export const getCurrentAdmin = () => storage.get(STORAGE_KEYS.ADMIN, null);

/* ------------------------------ Dashboard ---------------------------------- */

export const getDashboardStats = async () => {
  const [orders, customers, menu, reviews] = await Promise.all([
    getOrders(),
    getCustomers(),
    getMenu(),
    getReviews(),
  ]);

  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const salesByDay = orders.reduce((acc, o) => {
    acc[o.date] = (acc[o.date] || 0) + o.total;
    return acc;
  }, {});

  return delay({
    totalOrders: orders.length,
    totalRevenue: revenue,
    totalCustomers: customers.length,
    totalMenuItems: menu.length,
    pendingReviews: reviews.filter((r) => r.status === "pending").length,
    recentOrders: orders.slice(0, 5),
    salesByDay: Object.entries(salesByDay).map(([date, total]) => ({
      date,
      total: Number(total.toFixed(2)),
    })),
  });
};
