import { useState } from "react";
import AddItemForm from "./AddItemForm";

function Cart() {
  const [items, setItems] = useState([
    { id: 1, name: "Laptop", price: 10.5 },
    { id: 2, name: "Book", price: 2.0 },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const addItem = (item) => {
    setItems([...items, { id: Date.now(), ...item }]);
    setShowForm(false);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setEditName(item.name);
    setEditPrice(item.price);
  };

  const saveEdit = () => {
    setItems(
      items.map((item) =>
        item.id === editId
          ? { ...item, name: editName, price: parseFloat(editPrice) }
          : item,
      ),
    );
    setEditId(null);
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "20px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>Shopping Cart</h2>

      <button
        onClick={() => setShowForm(!showForm)}
        style={{
          marginBottom: "10px",
          padding: "6px 12px",
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {showForm ? "Cancel" : "Add Item"}
      </button>

      {showForm && <AddItemForm onAdd={addItem} />}

      {items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "8px",
              marginBottom: "6px",
            }}
          >
            {editId === item.id ? (
              <div>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{ marginRight: "6px", padding: "4px" }}
                />
                <input
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  style={{ marginRight: "6px", padding: "4px", width: "70px" }}
                />
                <button
                  onClick={saveEdit}
                  style={{
                    marginRight: "4px",
                    backgroundColor: "#007bff",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditId(null)}
                  style={{
                    backgroundColor: "#6c757d",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>
                  {item.name} — ${item.price.toFixed(2)}
                </span>
                <div>
                  <button
                    onClick={() => startEdit(item)}
                    style={{
                      marginRight: "6px",
                      backgroundColor: "#007bff",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      backgroundColor: "#dc3545",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
