import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import "./Components/styles.css";

import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Products1 from "./Components/Products1";
import Cart from "./Components/Cart";

import AdminLogin from "./Components/AdminLogin";
import AdminDashboard from "./Components/AdminDashboard";
import AdminProducts from "./Components/AdminProducts";

function App() {
  return (
    <>
      <HashRouter>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* User Routes */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products1 />} />
          <Route path="/cart" element={<Cart />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-products" element={<AdminProducts />} />
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;
