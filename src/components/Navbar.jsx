import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { dark, setDark } = useTheme();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-sm px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-xl font-bold text-blue-600">
        UserMS
      </h1>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* User info */}
        <span className="text-sm text-gray-600 dark:text-gray-300">
          {user.fullName} • {user.role}
        </span>

        {/* Admin link */}
        {user.role === "admin" && (
          <Link
            to="/admin"
            className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400"
          >
            Admin
          </Link>
        )}

        {/* Profile link */}
        <Link
          to="/profile"
          className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400"
        >
          Profile
        </Link>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="text-sm px-3 py-1 rounded border
                     border-gray-300 dark:border-gray-600
                     hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="btn-danger text-sm"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
