import { useNavigate } from "react-router-dom";
import Product from "../Products";
import "./Seller.css";

function Seller() {
    const navigate = useNavigate();
    return (
        <div className="seller-container">
            <header className="masthead">
                <div className="masthead-inner">
                    <span className="masthead-title">Seller desk</span>
                    <div className="masthead-actions">
                        <button onClick={(e) => {
                            e.preventDefault();
                            navigate("/addproduct");
                        }}>Add product</button>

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

export default Seller;
