import React, { useState, useEffect } from "react";
import axios from "axios";

function Display_Inventory({ refresh }) {
  const [res, setRes] = useState([]);

  useEffect(() => {
    const fetchInventory = async () => {
      const response = await axios.get("http://localhost:8000");
      setRes(response.data);
    };
    fetchInventory();
  }, [refresh]);

  return (
    <div>
      <h2>Inventory Management</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {res.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.prodname}</td>
              <td>{item.qty}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AddInventory({ onAdded }) {
  const [id, setId] = useState("");
  const [prodname, setProdname] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8000/add", {
      id,
      prodname,
      qty,
      price
    });
    setId("");
    setProdname("");
    setQty("");
    setPrice("");
    onAdded();
  };

  return (
    <div>
      <h2>Add Inventory</h2>
      <form onSubmit={handleSubmit}>
        <input type="number" placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} required />{" "}
        <input type="text" placeholder="Product Name" value={prodname} onChange={(e) => setProdname(e.target.value)} required />{" "}
        <input type="number" placeholder="Quantity" value={qty} onChange={(e) => setQty(e.target.value)} required />{" "}
        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />{" "}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export { Display_Inventory, AddInventory };
