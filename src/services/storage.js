// Small wrapper around localStorage so the rest of the app never touches
// window.localStorage directly. This keeps every read/write in one place,
// which makes it trivial to delete this file later and replace it with
// real HTTP calls to the Python backend.

export const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full / disabled — fail silently, app still works in-memory
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* noop */
    }
  },
};

export const STORAGE_KEYS = {
  CART: "bites_cart",
  USER: "bites_user",
  ADMIN: "bites_admin",
  ORDERS: "bites_orders",
  MENU: "bites_menu",
  CUSTOMERS: "bites_customers",
  REVIEWS: "bites_reviews",
  BLOG: "bites_blog",
};
