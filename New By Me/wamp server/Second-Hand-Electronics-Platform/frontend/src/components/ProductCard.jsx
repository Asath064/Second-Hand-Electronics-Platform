function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="col-md-6 col-xl-4 mb-4">
      <div className="card h-100 shadow-sm product-card">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            className="card-img-top product-image"
            alt={product.name}
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        ) : (
          <div className="image-placeholder">No Image</div>
        )}

        <div className="card-body">
          <div className="d-flex justify-content-between gap-2">
            <h5 className="card-title">{product.name}</h5>
            <span className="badge text-bg-secondary">{product.condition}</span>
          </div>
          <p className="small text-muted mb-1">
            {product.brand || "No brand"} · {product.category}
          </p>
          <h4 className="text-success">₹{Number(product.price).toLocaleString("en-IN")}</h4>
          <p className="card-text">{product.description || "No description"}</p>
          <p className="small mb-1"><b>Seller:</b> {product.sellerName}</p>
          <p className="small text-muted"><b>Location:</b> {product.location || "Not specified"}</p>
        </div>

        <div className="card-footer bg-white border-0 d-flex gap-2">
          <button className="btn btn-outline-primary btn-sm" onClick={() => onEdit(product)}>
            Edit
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
