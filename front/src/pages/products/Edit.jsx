import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const [form, setForm] = useState({ name: "", price: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/products/${id}`)
      .then((res) => setForm(res.data));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:3000/products/${id}`, form);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          value={form.price}
          className="form-control mb-2"
          onChange={handleChange}
        />

        <button className="btn btn-warning">Update</button>
      </form>
    </div>
  );
}