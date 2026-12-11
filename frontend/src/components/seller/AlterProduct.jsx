import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AddProduct.css"

function AlterProduct()
{
    const {id}=useParams();
    const [item,alteritem]=useState({});
    const navigate=useNavigate();

    useEffect(()=>
    {
        const fetch=async () => {
            try {
                const response= await axios.get(`https://inventory-rnwg.onrender.com/api/item/${id}`);
                alteritem(response.data);
            } catch (error) {
                console.log(error);
            }
        }
        fetch();
    },[])

    const changeitem=(e)=>
    {
        const {name,value}=e.target;
        alteritem({...item,[name]:value})
    }

    const additem=async (e) => {
        e.preventDefault();
        if(item.name==="" || item.descrip==="" || item.category==="" || item.quantity===0 || item.price===0 || item.quantity<0 || item.price<0)
            alert("Enter all the details");
        else
        {
            try {
                const response=await axios.put("https://inventory-rnwg.onrender.com/api/item",item);
                navigate(`/seller`);
            } catch (error) {
                alert(error.response.data);
                console.log(error);
            }
        }
    }

    return(
        <form className="addproduct-form frame">
            <h2>Edit product</h2>
            <label>Name</label>
            <input type="text" name="name" value={item.name || ""} onChange={changeitem}/>
            <label>Description</label>
            <input type="text" name="descrip" value={item.descrip || ""} onChange={changeitem} />
            <label>Category</label>
            <select name="category" value={item.category || ""} onChange={changeitem}>
                <option value="">Select</option>
                <option value="food">Food</option>
                <option value="electronics">Electronics</option>
                <option value="stationary">Stationary</option>
            </select>
            <label>Quantity</label>
            <input type="number" value={item.quantity || ""} name="quantity" onChange={changeitem} />
            <label>Price (₹)</label>
            <input type="number" name="price" value={item.price || ""} onChange={changeitem}/>
            <button onClick={additem}>Save changes</button>
        </form>
    )
}

export default AlterProduct;