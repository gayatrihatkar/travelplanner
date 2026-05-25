import React, { useEffect, useState } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

const AdminSignups: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSignups = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/admin/signups-today"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch signups");
        }

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load today’s signups");
      } finally {
        setLoading(false);
      }
    };

    fetchSignups();
  }, []);

  if (loading) return <p className="text-center">Loading signups...</p>;
  if (error) return <p className="text-red-400 text-center">{error}</p>;

  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Today's Signups</h3>

      {users.length === 0 ? (
        <p className="text-gray-400">No new signups today.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Signup Time</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-gray-700 hover:bg-white/5"
                >
                  <td className="py-2">{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    {new Date(user.createdAt).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminSignups;
