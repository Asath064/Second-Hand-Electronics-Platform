import ProductCard from "../components/ProductCard";

function Home({ products, onEdit, onDelete }) {
  return (
    <section>
      <div className="hero mb-4">
        <h1>Second-Hand Electronics</h1>
        <p className="mb-0">Find, list and manage pre-owned electronics in one place.</p>
      </div>

      <div className="row">
        {products.length === 0 ? (
          <div className="alert alert-info">No products found.</div>
        ) : (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default Home;
