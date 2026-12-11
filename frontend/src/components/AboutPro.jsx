import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./css/AboutPro.css"; 

function AboutPro() {
    const { id } = useParams();
    const [item, alteritem] = useState({});

    useEffect(() => {
        const fetch = async () => {
            try {
                const response = await axios.get(`https://inventory-rnwg.onrender.com/api/item/${id}`);
                alteritem(response.data);
            } catch (error) {
                console.log(error);
            }
        };
        fetch();
    }, [id]);

    return (
        <div className="aboutpro-container frame">
            <h3 className="product-title">{item.name}</h3>
            <p className="product-description">{item.descrip}</p>
            <dl className="aboutpro-facts">
                {[
                    ["Category", item.category],
                    ["In stock", item.quantity],
                    ["Price", item.price !== undefined ? `₹${item.price}` : ""],
                ].map(([term, value]) => (
                    <div className="ledger-row" key={term}>
                        <dt className="term">{term}</dt>
                        <span className="leader" aria-hidden="true"></span>
                        <dd className="value">{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

export default AboutPro;
