
import React, { useState } from "react";

function ShoppingList() {
  const [products, setProducts] = useState([
    "Milk", "Rice", "Bread"
  ]);

  const [product, setProduct] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addProduct = () => {
    const value = product.trim();

    if (!value || products.includes(value)) return;

    setProducts([...products, value]);
    setProduct("");
  };

  const editProduct = (index) => {
    if (!product.trim()) return;

    setProducts(products.map((item, i) =>
      i === index ? product.trim() : item
    ));

    setProduct("");
    setEditIndex(null);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  const sortProducts = () => {
    setProducts([...products].sort());
  };

  return (
    <div>
      <h2>Shopping List</h2>

      <input
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        placeholder="Enter product"
      />

      <button onClick={addProduct}>Add</button>
      <button onClick={sortProducts}>Sort</button>
      <button onClick={() => setProducts([])}>Clear All</button>

      {products.map((item, index) => (
        <div key={index}>
          {item}

          <button onClick={() => {
            setProduct(item);
            setEditIndex(index);
          }}>
            Edit
          </button>

          {editIndex === index && (
            <button onClick={() => editProduct(index)}>
              Update
            </button>
          )}

          <button onClick={() => deleteProduct(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ShoppingList;
