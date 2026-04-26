import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductByIdAction,
  updateProductAction,
} from "../../store/productSlice";

export default function EditProduct() {
  const [form, setForm] = useState({ name: "", price: "" });

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { product, isLoading, error } = useSelector(
    (state) => state.product
  );

 
  useEffect(() => {
    dispatch(getProductByIdAction(id));
  }, [dispatch, id]);

 
  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        price: product.price || "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(updateProductAction({ id, product: form }));
    navigate("/");
  };

  if (isLoading) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>Edit Product</h2>

      {error && <p className="text-danger">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          className="form-control mb-2"
          onChange={handleChange}
          placeholder="Product Name"
        />

        <input
          type="number"
          name="price"
          value={form.price}
          className="form-control mb-2"
          onChange={handleChange}
          placeholder="Product Price"
        />

        <button className="btn btn-warning">Update</button>
      </form>
    </div>
  );
}