import React, { useState } from "react";

function FruitManagement() {
  const [fruits, setFruits] = useState([
    "Apple", "Mango", "Banana"
  ]);

  const [fruit, setFruit] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addFruit = () => {
    if (fruit.trim() === "") return;

    setFruits([...fruits, fruit]);
    setFruit("");
  };

  const updateFruit = (index) => {
    if (fruit.trim() === "") return;

    setFruits(fruits.map((item, i) =>
      i === index ? fruit : item
    ));

    setFruit("");
    setEditIndex(null);
  };

  const deleteFruit = (index) => {
    setFruits(fruits.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>Fruit Management</h2>

      <input
        value={fruit}
        onChange={(e) => setFruit(e.target.value)}
        placeholder="Enter fruit"
      />

      <button onClick={addFruit}>Add Fruit</button>

      <h3>Total Fruits: {fruits.length}</h3>

      {fruits.map((item, index) => (
        <div key={index}>
          {item}

          <button onClick={() => {
            setFruit(item);
            setEditIndex(index);
          }}>
            Edit
          </button>

          {editIndex === index && (
            <button onClick={() => updateFruit(index)}>
              Update
            </button>
          )}

          <button onClick={() => deleteFruit(index)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default FruitManagement;
