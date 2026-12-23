
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home Page</h1>

      <button onClick={() => navigate("/about")}>
        Next
      </button>

      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <button onClick={() => navigate(1)}>
        Forward
      </button>
    </div>
  );
}

function About() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>About Page</h1>

      <button onClick={() => navigate("/contact")}>
        Next
      </button>

      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <button onClick={() => navigate(1)}>
        Forward
      </button>
    </div>
  );
}

function Contact() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Contact Page</h1>

      <button onClick={() => navigate("/")}>
        Next
      </button>

      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <button onClick={() => navigate(1)}>
        Forward
      </button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
