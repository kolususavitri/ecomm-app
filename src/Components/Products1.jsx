import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Products1() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!user) {
      navigate("/login");
      return;
    }

    if (!user.approved) {
      alert("You are not approved by Admin");
      navigate("/login");
      return;
    }

    // Fetch only approved products
    const approvedProducts =
      JSON.parse(localStorage.getItem("approvedProducts")) || [];

    setProducts(approvedProducts);
  }, []);

  return (
    <div>
      <h2>User Approved Products</h2>

      {products.length === 0 ? (
        <p>No Approved Products Available</p>
      ) : (
        products.map((product) => (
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
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Products1;
