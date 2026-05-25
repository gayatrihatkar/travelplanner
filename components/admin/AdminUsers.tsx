import React, { useEffect, useState } from "react";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  createdAt?: string;
  lastLogin?: string | null;
};

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/users");

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        setUsers(data);
      } catch (err: any) {
        console.error("Users fetch error:", err);
        setError("Unable to load users list");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <p className="text-white">Loading users...</p>;
  }

  if (error) {
    return <p className="text-red-400">{error}</p>;
  }

  return (
    <div className="text-white">
      <h3 className="text-2xl font-bold mb-4">All Users</h3>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-600 text-left">
            <th className="py-2">Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
            <th>Last Login</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="border-b border-gray-700">
              <td className="py-2">{u.name}</td>
              <td>{u.email}</td>
              <td className={u.role === "admin" ? "text-yellow-400" : ""}>
                {u.role}
              </td>
              <td>
                {u.createdAt
                  ? new Date(u.createdAt).toLocaleDateString()
                  : "—"}
              </td>
              <td>
                {u.lastLogin
                  ? new Date(u.lastLogin).toLocaleDateString()
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
