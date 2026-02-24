import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
    window.location.reload();
  };

  return (
    <>
      <header>
        <h1> 🛍 KL University Shop</h1>

        <nav>
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/products")}>Products</button>
          <button onClick={() => navigate("/cart")}>Cart</button>

          {!user && (
            <>
              <button onClick={() => navigate("/signup")}>Sign Up</button>
              <button onClick={() => navigate("/login")}>Login</button>
            </>
          )}

          {user && <button onClick={handleLogout}>Logout</button>}
        </nav>

        <div>
          {user ? `Welcome, ${user.email}` : ""}
        </div>
      </header>
    </>
  );
}

export default Header;