
import { Link, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      <nav className="flex gap-5 my-4">
        <Link to="profile" className="text-blue-600">
          Profile
        </Link>

        <Link to="settings" className="text-blue-600">
          Settings
        </Link>
      </nav>

      <div className="border rounded-lg p-4">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
