
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useNavigate
} from "react-router-dom";

function Student() {

  const { id } = useParams();
  const navigate = useNavigate();

  const studentId = Number(id);

  return (
    <div>
      <h1>Student Details</h1>

      <h2>Student ID: {id}</h2>

      <button
        onClick={() => navigate(`/student/${studentId + 1}`)}
        disabled={studentId === 103}
      >
        Next
      </button>

      <button
        onClick={() => navigate(`/student/${studentId - 1}`)}
        disabled={studentId === 101}
      >
        Back
      </button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/student/:id"
          element={<Student />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
