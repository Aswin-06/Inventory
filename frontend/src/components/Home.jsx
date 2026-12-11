import { useNavigate } from "react-router-dom";
import "./css/Home.css"; 

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <div className="home-card">
                <h2>The Inventory</h2>
                <p className="home-lede">Log in or register to browse, order and manage items.</p>

                <div className="button-group">
                    <button onClick={(e) => {
                        e.preventDefault();
                        navigate("/login");
                    }}>Login</button>

                    <button onClick={(e) => {
                        e.preventDefault();
                        navigate("/register");
                    }} className="btn-quiet">Register</button>
                </div>
            </div>
        </div>
    );
}

export default Home;
