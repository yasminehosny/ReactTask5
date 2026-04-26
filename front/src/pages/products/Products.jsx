import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllProductsAction,
  deleteProductAction,
} from "../../store/productSlice";

export default function Products() {
  const dispatch = useDispatch();
  const { products, isLoading, error } = useSelector(
    (state) => state.product
  );

  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    dispatch(getAllProductsAction());
  }, []);

  const handleDelete = (id) => {
    dispatch(deleteProductAction(id));
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchVal.toLowerCase())
  );

  if (isLoading) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>Products</h2>

      {error && <p className="text-danger">{error}</p>}

      <input
        className="form-control mb-3"
        placeholder="Search by name"
        onChange={(e) => setSearchVal(e.target.value)}
      />

      <Link to="/add" className="btn btn-success mb-3">
        Add Product
      </Link>

      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>

              <td>
                <Link
                  to={`/product/${p.id}`}
                  className="btn btn-info btn-sm me-2"
                >
                  Details
                </Link>

                <Link
                  to={`/edit/${p.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}