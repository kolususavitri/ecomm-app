import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (!isAdmin) {
      navigate("/admin");
      return;
    }

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const approveProduct = (product) => {
    const approvedProducts =
      JSON.parse(localStorage.getItem("approvedProducts")) || [];

    // Avoid duplicate approval
    const alreadyApproved = approvedProducts.find(
      (item) => item.id === product.id
    );

    if (!alreadyApproved) {
      approvedProducts.push(product);
      localStorage.setItem(
        "approvedProducts",
        JSON.stringify(approvedProducts)
      );
      alert("Product Approved!");
    } else {
      alert("Product Already Approved!");
    }
  };

  return (
    <div>
      <h2>Admin Products (From API)</h2>

      {products.map((product) => (
        <div key={product.id} style={{ marginBottom: "20px" }}>
          <img
            src={product.image}
            alt={product.title}
            width="120"
            height="120"
            style={{ objectFit: "contain" }}
          />
          <h4>{product.title}</h4>
          <p>${product.price}</p>

          <button onClick={() => approveProduct(product)}>
            Approve Product
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminProducts;
