import { useEffect, useState } from "react";

const emptyProduct = {
  name: "",
  category: "Mobile",
  brand: "",
  condition: "Good",
  price: "",
  description: "",
  sellerName: "",
  location: "",
  imageUrl: ""
};

function ProductForm({ selected, onSave, onCancel }) {
  const [form, setForm] = useState(emptyProduct);

  useEffect(() => {
    setForm(selected ? { ...selected } : emptyProduct);
  }, [selected]);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSave({ ...form, price: Number(form.price) });
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header fw-bold">
        {selected ? "Update Product" : "Add Product"}
      </div>
      <div className="card-body">
        <form onSubmit={submit}>
          <div className="row g-3">
            <Field label="Product Name" name="name" value={form.name} onChange={change} required />
            <Field label="Brand" name="brand" value={form.brand} onChange={change} />

            <div className="col-md-4">
              <label className="form-label">Category</label>
              <select className="form-select" name="category" value={form.category} onChange={change}>
                <option>Mobile</option>
                <option>Laptop</option>
                <option>Tablet</option>
                <option>Audio</option>
                <option>Camera</option>
                <option>Gaming</option>
                <option>Accessories</option>
                <option>Other</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Condition</label>
              <select className="form-select" name="condition" value={form.condition} onChange={change}>
                <option>Like New</option>
                <option>Very Good</option>
                <option>Good</option>
                <option>Fair</option>
              </select>
            </div>

            <Field label="Price" name="price" type="number" min="0" value={form.price} onChange={change} required />
            <Field label="Seller Name" name="sellerName" value={form.sellerName} onChange={change} required />
            <Field label="Location" name="location" value={form.location} onChange={change} />
            <Field label="Image URL" name="imageUrl" value={form.imageUrl} onChange={change} />

            <div className="col-12">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows="3" name="description" value={form.description} onChange={change} />
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-primary" type="submit">
              {selected ? "Update" : "Save Product"}
            </button>
            {selected && (
              <button className="btn btn-secondary" type="button" onClick={onCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text", ...rest }) {
  return (
    <div className="col-md-4">
      <label className="form-label">{label}</label>
      <input
        className="form-control"
        name={name}
        value={value ?? ""}
        onChange={onChange}
        type={type}
        {...rest}
      />
    </div>
  );
}

export default ProductForm;
