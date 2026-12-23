
import React, { useState } from "react";

function ShoppingCart() {
  const initialCart = [
    { id: 1, name: "Laptop", price: 45000, qty: 1 },
    { id: 2, name: "Mouse", price: 500, qty: 2 }
  ];

  const [cart, setCart] = useState(initialCart);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Add product
  const addProduct = () => {
    if (!name.trim() || price === "" || Number(price) < 0) return;

    const newProduct = {
      id: Date.now(),
      name: name,
      price: Number(price),
      qty: 1
    };

    setCart([...cart, newProduct]);

    setName("");
    setPrice("");
  };

  // Increase quantity
  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    ));
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, qty: Math.max(1, item.qty - 1) }
        : item
    ));
  };

  // Update price
  const updatePrice = (id) => {
    const newPrice = prompt("Enter new price");

    if (newPrice === null || newPrice.trim() === "" ||
        Number(newPrice) < 0) return;

    setCart(cart.map(item =>
      item.id === id
        ? { ...item, price: Number(newPrice) }
        : item
    ));
  };

  // Remove product
  const removeProduct = (id) => {
    setCart(cart.filter(item =>
      item.id !== id
    ));
  };

  // Apply 10% discount
  const applyDiscount = () => {
    setCart(cart.map(item => ({
      ...item,
      price: item.price * 0.9
    })));
  };

  // Calculate total cart amount
  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <div>
      <h2>E-commerce Shopping Cart</h2>

      <input
        placeholder="Product Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Product Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button onClick={addProduct}>Add Product</button>

      <button onClick={applyDiscount}>
        Apply 10% Discount
      </button>

      <button onClick={clearCart}>Clear Cart</button>

      <h3>Shopping Cart</h3>

      {cart.map(item => (
        <div key={item.id}>
          <p>
            {item.name} |
            Price: ₹{item.price.toFixed(2)} |
            Quantity: {item.qty} |
            Total: ₹{(item.price * item.qty).toFixed(2)}
          </p>

          <button onClick={() => increaseQty(item.id)}>
            +
          </button>

          <button onClick={() => decreaseQty(item.id)}>
            -
          </button>

          <button onClick={() => updatePrice(item.id)}>
            Update Price
          </button>

          <button onClick={() => removeProduct(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h2>
        Grand Total: ₹{totalAmount.toFixed(2)}
      </h2>
    </div>
  );
}

export default ShoppingCart;
