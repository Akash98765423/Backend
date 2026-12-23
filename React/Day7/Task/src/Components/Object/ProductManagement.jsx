
import React, { useState } from "react";

function ProductManagement() {
  const [product, setProduct] = useState({
    name: "Laptop",
    price: 45000,
    stock: 10
  });

  const addBrand = () => {
    setProduct({ ...product, brand: "HP" });
  };

  const updatePrice = () => {
    setProduct({ ...product, price: 50000 });
  };

  const increaseStock = () => {
    setProduct(prev => ({
      ...prev,
      stock: prev.stock + 1
    }));
  };

  const decreaseStock = () => {
    setProduct(prev => ({
      ...prev,
      stock: Math.max(0, prev.stock - 1)
    }));
  };

  const discount = () => {
    setProduct(prev => ({
      ...prev,
      price: prev.price * 0.9
    }));
  };

  const deleteBrand = () => {
    const { brand, ...updatedProduct } = product;
    setProduct(updatedProduct);
  };

  return (
    <div>
      <h2>Product Management</h2>

      <button onClick={addBrand}>Add Brand</button>
      <button onClick={updatePrice}>Update Price</button>
      <button onClick={increaseStock}>Increase Stock</button>
      <button onClick={decreaseStock}>Decrease Stock</button>
      <button onClick={discount}>10% Discount</button>
      <button onClick={deleteBrand}>Delete Brand</button>

      <pre>{JSON.stringify(product, null, 2)}</pre>
    </div>
  );
}

export default ProductManagement;
