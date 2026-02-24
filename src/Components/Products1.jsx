import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Products1() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!user || !user.approved) {
      navigate("/login");
      return;
    }

    const approvedProducts =
      JSON.parse(localStorage.getItem("approvedProducts")) || [];

    setProducts(approvedProducts);
  }, [navigate]);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart");
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* 🔥 Navigation Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => navigate("/")}>Home</button>
        <button
          onClick={() => navigate("/cart")}
          style={{ marginLeft: "10px" }}
        >
          Cart
        </button>
      </div>

      <h2>Approved Products</h2>

      {products.length === 0 ? (
        <p>No Approved Products Available</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                width: "220px",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "contain",
                }}
              />

              <h4>{product.title}</h4>
              <p>Price: ${product.price}</p>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products1;