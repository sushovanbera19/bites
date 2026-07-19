# Bites & Bean — Restaurant Ordering Platform (Frontend)

A complete React + Vite frontend for a restaurant ordering website, including
both the **customer-facing site** and a separate **admin panel** for managing
the restaurant. No backend is wired up yet — all data currently lives in
`localStorage` behind a mock API layer that's designed to be swapped for a
real Python backend with minimal changes.

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
```

## Customer-Facing Site

| Route              | Page                                |
|---------------------|--------------------------------------|
| `/`                 | Home                                  |
| `/about`            | About Us                              |
| `/menu`             | Full menu with category filter/search |
| `/product/:id`      | Dish details + add to cart            |
| `/cart`             | Shopping cart                         |
| `/checkout`         | Delivery details + place order        |
| `/order-success`    | Order confirmation                    |
| `/reviews`          | Customer reviews + submit a review    |
| `/blog`, `/blog/:id`| Blog listing & article page           |
| `/login`, `/signup` | Customer authentication               |
| `/account`          | Customer profile + order history      |
| `/contact`          | Contact page                          |

## Admin Panel

Everything under `/admin` is a separate, protected section with its own
layout (dark sidebar + light content), unrelated to the public site nav.

| Route                | Page                                   |
|------------------------|------------------------------------------|
| `/admin/login`         | Admin sign-in                            |
| `/admin/dashboard`     | Stats overview, sales chart, recent orders |
| `/admin/orders`        | Order list, status updates, order detail |
| `/admin/menu`          | Menu CRUD (add / edit / delete dishes)   |
| `/admin/customers`     | Customer directory                       |
| `/admin/reviews`       | Review moderation (approve / delete)     |
| `/admin/blog`          | Blog post CRUD                           |
| `/admin/settings`      | Restaurant profile settings              |

**Demo admin login:** `admin@bitesnbean.com` / `admin123`

## Architecture Notes (for connecting the Python backend later)

- **`src/services/api.js`** is the single source of truth for all data
  operations (`getMenu`, `createOrder`, `loginUser`, `getDashboardStats`,
  etc). Every page/component calls these functions — never `localStorage`
  or seed data directly. To go live, replace the body of each function with
  a real `fetch(...)` call to your Python API; keep the function names and
  return shapes the same and nothing else needs to change.
- **`src/data/*.js`** holds the current seed/mock data (menu, orders,
  customers, reviews, blog posts). This can be deleted once the backend is
  live.
- **`src/services/storage.js`** is a thin `localStorage` wrapper used only by
  the mock API layer — also safe to delete once real persistence exists.
- **`src/context/`** holds `CartContext`, `AuthContext` (customer) and
  `AdminAuthContext` (admin), all backed by the API layer above.
- **`src/admin/`** contains the entire admin panel (layout, pages,
  reusable components) kept separate from the public site components.

## Design System

- Accent color: `rgb(255, 182, 10)`
- Background: `#fffaf4`
- Heading font: `Varela Round`
- Shared CSS variables live in `src/index.css` (`:root`), reused across all
  new pages for consistency.
