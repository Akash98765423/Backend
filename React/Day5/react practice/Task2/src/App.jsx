function App() {

  const handleChange = (event) => {
    console.log(event.target.value);
  };

  return (
    <div>
      <h1>onChange Event</h1>

      <input
        type="text"
        placeholder="Enter your name"
        onChange={handleChange}
      />
    </div>
  );
}

export default App;
