
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold border-b-2 border-blue-600"
      : "text-gray-700 hover:text-blue-600";

  return (
    <nav className="flex gap-6 bg-gray-100 p-4">
      <NavLink to="/" className={linkStyle}>
        Home
      </NavLink>

      <NavLink to="/students" className={linkStyle}>
        Students
      </NavLink>

      <NavLink to="/about" className={linkStyle}>
        About
      </NavLink>

      <NavLink to="/contact" className={linkStyle}>
        Contact
      </NavLink>
    </nav>
  );
}

export default Navbar;
