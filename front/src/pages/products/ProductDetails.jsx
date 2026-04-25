import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => navigate("/"));
  }, [id, navigate]);

  console.log(product);

  if (!product) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-5 text-center">
      <h2 className="mb-4">Product Details</h2>

      <div className="card p-4 shadow">
        <p>ID: {product.id}</p>
        <h3>{product.name}</h3>
        <p className="fs-5">Price: {product.price}</p>

        <button
          className="btn btn-secondary mt-3"
          onClick={() => navigate("/")}
        >
          Back
        </button>
      </div>
    </div>
  );
}