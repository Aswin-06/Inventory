import { useNavigate } from "react-router-dom";
import Product from "../Products";
import "./Buyer.css"; // Ensure the CSS file is created in the same folder

function Buyer() {
    const navigate = useNavigate();

    return (
        <div className="buyer-container">
            <header className="masthead">
                <div className="masthead-inner">
                    <span className="masthead-title">Shop</span>
                    <div className="masthead-actions">
                        <button onClick={(e) => {
                            e.preventDefault();
                            navigate("/cart");
                        }}>Cart</button>

                        <button className="btn-quiet" onClick={(e) => {
                            e.preventDefault();
                            navigate("/");
                        }}>Log out</button>
                    </div>
                </div>
            </header>
            <Product />
        </div>
    );
}

export default Buyer;
