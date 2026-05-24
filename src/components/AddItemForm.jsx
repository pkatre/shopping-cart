import { useState } from "react";

function AddItemForm({ onAdd }) {
const [formData, setFormData] = useState({ name: "", price: "" });

  const handleSubmit = () => {
    if (!formData.name || !formData.price) return alert("Please fill in both fields");
    onAdd({ name: formData.name, price: parseFloat(formData.price) });
    setFormData({ name: "", price: "" });
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h3>Add New Item</h3>
      <input
        placeholder="Item name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        style={{ marginRight: "8px", padding: "6px" }}
      />
      <input
        placeholder="Price"
        type="number"
        value={formData.price}
        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        style={{ marginRight: "8px", padding: "6px", width: "80px" }}
      />
      <button style={{backgroundColor: "#007bff", color: "#fff", border: "none", padding: "6px 12px", cursor: "pointer"}} onClick={handleSubmit}>Add Item</button>
    </div>
  );
}

export default AddItemForm;