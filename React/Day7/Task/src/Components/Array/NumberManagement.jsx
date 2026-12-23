
import React, { useState } from "react";

function NumberManagement() {
  const initialNumbers = [10, 20, 30, 40, 50];

  const [numbers, setNumbers] = useState(initialNumbers);
  const [num, setNum] = useState("");

  const addNumber = () => {
    if (num === "") return;

    setNumbers([...numbers, Number(num)]);
    setNum("");
  };

  const increaseAll = () => {
    setNumbers(numbers.map(n => n + 10));
  };

  const updateNumber = (index) => {
    if (num === "") return;

    setNumbers(numbers.map((n, i) =>
      i === index ? Number(num) : n
    ));

    setNum("");
  };

  const deleteEven = () => {
    setNumbers(numbers.filter(n => n % 2 !== 0));
  };

  const reset = () => {
    setNumbers(initialNumbers);
  };

  const total = numbers.reduce((sum, n) => sum + n, 0);

  return (
    <div>
      <h2>Number Management</h2>

      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        placeholder="Enter number"
      />

      <button onClick={addNumber}>Add</button>
      <button onClick={increaseAll}>Increase All (+10)</button>
      <button onClick={deleteEven}>Delete Even</button>
      <button onClick={reset}>Reset</button>

      {numbers.map((n, index) => (
        <div key={index}>
          {n}
          <button onClick={() => updateNumber(index)}>
            Update
          </button>
        </div>
      ))}

      <h3>Total Sum: {total}</h3>
    </div>
  );
}

export default NumberManagement;
