import { useEffect, useState } from "react";
import Home from "./pages/Home";
import ProductForm from "./components/ProductForm";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct
} from "./services/productService";

function App() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const loadProducts = async (search = keyword) => {
    try {
      setLoading(true);
      const response = await getProducts(search);
      setProducts(response.data);
    } catch (error) {
      setMessage(error.response?.data?.error || "Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts("");
  }, []);

  const save = async (product) => {
    try {
      if (selected) {
        await updateProduct(selected.id, product);
        setMessage("Product updated successfully.");
      } else {
        await createProduct(product);
        setMessage("Product added successfully.");
      }
      setSelected(null);
      await loadProducts(keyword);
    } catch (error) {
      const data = error.response?.data;
      setMessage(typeof data === "object" ? Object.values(data).join(", ") : "Save failed.");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      setMessage("Product deleted successfully.");
      await loadProducts(keyword);
    } catch {
      setMessage("Delete failed.");
    }
  };

  const search = async (e) => {
    e.preventDefault();
    await loadProducts(keyword);
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand fw-bold">Second-Hand Electronics</span>
        </div>
      </nav>

      <main className="container py-4">
        {message && (
          <div className="alert alert-info alert-dismissible">
            {message}
            <button className="btn-close" onClick={() => setMessage("")}></button>
          </div>
        )}

        <ProductForm
          selected={selected}
          onSave={save}
          onCancel={() => setSelected(null)}
        />

        <div className="d-flex flex-column flex-md-row justify-content-between gap-3 mb-4">
          <h2 className="mb-0">Available Products</h2>
          <form className="d-flex gap-2" onSubmit={search}>
            <input
              className="form-control"
              placeholder="Search products..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button className="btn btn-dark">Search</button>
          </form>
        </div>

        {loading ? (
          <div className="text-center py-5">Loading products...</div>
        ) : (
          <Home products={products} onEdit={setSelected} onDelete={remove} />
        )}
      </main>
    </>
  );
}

export default App;
