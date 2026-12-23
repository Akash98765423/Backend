function App() {

  const showMessage = () => {
    alert("Welcome to React!");
  };

  return (
    <div>
      <h1>onClick Event</h1>

      <button onClick={showMessage}>
        Show Message
      </button>
    </div>
  );
}

export default App;
