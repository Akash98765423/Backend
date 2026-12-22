
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Login Page</h1>

      <button
        onClick={handleLogin}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Login
      </button>
    </div>
  );
}

export default Login;
