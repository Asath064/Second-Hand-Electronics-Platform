import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => setProducts(response.data))
      .catch(() => setError("Backend is not running or the API is unavailable."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">Second-Hand Electronics</span>
      </nav>

      <main className="container py-5">
        <h1>Second-Hand Electronics Platform</h1>
        <p className="text-muted">Week 3 — Product API Integration</p>

        {loading && <p>Loading products...</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && products.length === 0 && (
          <div className="alert alert-info">
            No products found. Add one through the POST API.
          </div>
        )}

        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h4 className="card-title">{product.name}</h4>
                  <p className="card-text">{product.description}</p>
                  <p className="mb-1"><strong>Condition:</strong> {product.condition}</p>
                  <h5>₹{product.price}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
