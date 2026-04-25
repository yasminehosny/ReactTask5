import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Add() {
  const [form, setForm] = useState({ name: "", price: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!form.name || !form.price) {
      alert("Please fill all fields");
      return;
    }

    const newProduct = {
      name: form.name,
      price: Number(form.price)
    };

    await axios.post("http://localhost:3000/products", newProduct);

    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          type="number"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <button className="btn btn-success">Add</button>
      </form>
    </div>
  );
}