import { useState } from "react";

function App() {

  const [show, setShow] = useState(false);

  const togglePassword = () => {
    setShow(!show);
  };

  return (
    <div>
      <h1>Password</h1>

      <input
        type={show ? "text" : "password"}
        placeholder="Enter Password"
      />

      <button onClick={togglePassword}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default App;
