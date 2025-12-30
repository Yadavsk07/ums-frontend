import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card text-center max-w-lg">
        <h1 className="text-3xl font-bold mb-4">
          Mini User Management System
        </h1>

        <p className="text-gray-500 mb-6">
          Secure authentication, role-based access control,
          and admin management.
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/login" className="btn-primary">
            Login
          </Link>

          <Link to="/signup" className="btn-secondary">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
