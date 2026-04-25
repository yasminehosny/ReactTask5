import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [searchVal, setSearchVal] = useState("");

 

  useEffect(() => {
     (async () => {
    const res = await axios.get("http://localhost:3000/products");
    setProducts(res.data);
  })();
  }, []);

  const filtered = products.filter((p) =>
    p.id.toString().includes(searchVal) ||
    p.name.toLowerCase().includes(searchVal.toLowerCase()) ||
    p.price.toString().includes(searchVal)
  );


  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="container mt-4">

      <h2>Products</h2>

      
      <input
        className="form-control mb-3"
        placeholder="Search by id, name, price"
        onChange={(e) => setSearchVal(e.target.value)}
      />

      <Link to="/add" className="btn btn-success mb-3">
        Add Product
      </Link>

      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>

                <Link to={`/product/${p.id}`} className="btn btn-info btn-sm me-2">
                  Details
                </Link>

                <Link to={`/edit/${p.id}`} className="btn btn-warning btn-sm me-2">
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