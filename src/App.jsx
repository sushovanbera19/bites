import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

import Topnav from "./components/topnav";
import Footer from "./components/Footer";

// Context providers
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

// Public (user-facing) pages
import Home from "./components/Home";
import About from "./components/About_Us";
import ProductMenu from "./components/Menu";
import CartPage from "./components/Add_to_cart";
import Contact from "./components/Contact_Us";
import ProductPage from "./components/ProductDetails";
import Reviews from "./pages/Reviews";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Account from "./pages/Account";
import NotFound from "./pages/NotFound";

// Admin panel
import ProtectedAdminRoute from "./admin/ProtectedAdminRoute";
import AdminLayout from "./admin/layout/AdminLayout";
import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
import Orders from "./admin/pages/Orders";
import MenuManagement from "./admin/pages/MenuManagement";
import Customers from "./admin/pages/Customers";
import ReviewsAdmin from "./admin/pages/ReviewsAdmin";
import BlogAdmin from "./admin/pages/BlogAdmin";
import Settings from "./admin/pages/Settings";

// Layout wrapper for every customer-facing page: shared nav + footer.
const SiteLayout = () => (
  <>
    <Topnav />
    <Outlet />
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AdminAuthProvider>
            <Routes>
              {/* ---------------- Public / customer site ---------------- */}
              <Route element={<SiteLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<ProductMenu />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/account" element={<Account />} />
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* ------------------------ Admin panel -------------------- */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<ProtectedAdminRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="menu" element={<MenuManagement />} />
                  <Route path="customers" element={<Customers />} />
                  <Route path="reviews" element={<ReviewsAdmin />} />
                  <Route path="blog" element={<BlogAdmin />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Route>
            </Routes>
          </AdminAuthProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
