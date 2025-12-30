import { useEffect, useState } from "react";
import api from "../api/axios";
import Pagination from "../components/Pagination";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/users?page=${page}`);

      // ❗ Remove admins from list
      const filteredUsers = res.data.users.filter(
        (u) => u.role !== "admin"
      );

      setUsers(filteredUsers);
      setTotal(res.data.total);
    } catch (err) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (user) => {
    const action =
      user.status === "active" ? "deactivate" : "activate";

    if (
      !window.confirm(
        `Are you sure you want to ${action} this user?`
      )
    )
      return;

    try {
      await api.put(`/users/${user._id}/status`);
      toast.success(`User ${action}d successfully`);
      fetchUsers();
    } catch (err) {
      toast.error("Action failed");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        User Management
      </h1>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b text-gray-600 dark:text-gray-300">
            <tr>
              <th className="text-left py-3">Email</th>
              <th className="text-left">Name</th>
              <th className="text-left">Role</th>
              <th className="text-left">Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-500"
                >
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-500"
                >
                  No users found
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr
                  key={u._id}
                  className="border-b transition
                             hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="py-3">{u.email}</td>
                  <td>{u.fullName}</td>
                  <td className="capitalize">{u.role}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium
                        ${
                          u.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                    >
                      {u.status}
                    </span>
                  </td>

                  <td className="text-right">
                    <button
                      onClick={() => toggleStatus(u)}
                      className={`px-3 py-1 rounded text-xs font-medium transition
                        ${
                          u.status === "active"
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                    >
                      {u.status === "active"
                        ? "Deactivate"
                        : "Activate"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <Pagination
          page={page}
          total={total}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
