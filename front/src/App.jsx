import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from './pages/products/Products'
import NotFound from './pages/NotFound'
// import Counter from './components/Counter'
import AddProduct from './pages/products/Add'
import EditProduct from './pages/products/Edit'
import ProductDetails from "./pages/products/ProductDetails";

function App() {
  return (
    <>
    {/* <Counter/> */}
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/edit/:id" element={<EditProduct />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;