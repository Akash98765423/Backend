import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Home Page</h1>

      <Link to="/login" className="text-blue-600 underline">
        Go to Login
      </Link>
    </div>
  );
}

export default Home;
