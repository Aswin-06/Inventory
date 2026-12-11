import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AboutPro from "../AboutPro";
import "./About.css";

function About() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [orders, alterorders] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            try {
                const response = await axios.get(`https://inventory-rnwg.onrender.com/api/item/trans/${id}`);
                alterorders(response.data);
            } catch (error) {
                console.log(error);
            }
        };
        fetch();
    }, [id]);

    const tags = orders.map((order) => (
        <div className="order-card frame" key={order.id}>
            <h3>{order.name}</h3>
            <p className="order-email">{order.email}</p>
            <div className="ledger-row">
                <span className="term">Quantity</span>
                <span className="leader" aria-hidden="true"></span>
                <span className="value">{order.quantity}</span>
            </div>
            <button
                className="btn-delivered"
                onClick={async (e) => {
                    e.preventDefault();
                    try {
                        await axios.delete(`https://inventory-rnwg.onrender.com/api/trans/${order.id}`);
                        navigate(0); // refresh page
                    } catch (error) {
                        console.log(error);
                    }
                }}
            >
                Delivered
            </button>
        </div>
    ));

    return (
        <>
            <AboutPro />
            <div className="action-buttons">
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        navigate(`/alter/${id}`);
                    }}
                    className="btn-action btn-quiet"
                >
                    Edit details
                </button>
                <button
                    onClick={async (e) => {
                        e.preventDefault();
                        try {
                            await axios.delete(`https://inventory-rnwg.onrender.com/api/item/${id}`);
                            alert("Product Deleted successfully");
                            navigate("/seller");
                        } catch (error) {
                            console.log(error);
                        }
                    }}
                    className="btn-action btn-danger"
                >
                    Delete product
                </button>
            </div>
            <section className="orders-container">
                <h3 className="orders-heading">Open orders</h3>
                {tags.length === 0 ? <p className="orders-empty">No orders yet. New orders appear here.</p> : <div className="orders-list">{tags}</div>}
            </section>
        </>
    );
}

export default About;
