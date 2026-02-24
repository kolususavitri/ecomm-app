import { Link, useNavigate } from "react-router-dom"
import img1 from "../images/image.png"
import Header from "./Header"
import Footer from "./Footer"

function Product(){
            const navigate=useNavigate();
            const handleAddToCart=()=>{
                const isLoggedIn=localStorage.getItem("isLoggedIn");
                if(isLoggedIn=="true"){
                    navigate("/cart");
            } else{
                alert("Please login first");
                navigate("/login");
            }
                
            };

    return(
        <>
            <div className="products">
                <div className="product">
                    <img src={img1} alt="product1"/>
                    <h3>Product 1</h3>
                    <p>1,00,000</p>
                <button onClick={handleAddToCart}>AddtoCart</button>
                </div>
                 <div className="product">
                    <img src={img1} alt="product2"/>
                    <h3>Product 2</h3>
                    <p>50,000</p>
                 <button onClick={handleAddToCart}>AddtoCart</button>
                </div> 
                <div className="product">
                    <img src={img1} alt="product3" />
                    <h3>Product 3</h3>
                    <p>80,000</p>
               <button onClick={handleAddToCart}>AddtoCart</button>
                </div>
                <div className="product">
                    <img src={img1} alt="product3" />
                    <h3>Product 3</h3>
                    <p>80,000</p>
                    <button onClick={handleAddToCart}>AddtoCart</button>
                </div>
                
            </div>

            <Header/>
         <Footer/>
        <Logout/>
        </>
    )
}
export default Product