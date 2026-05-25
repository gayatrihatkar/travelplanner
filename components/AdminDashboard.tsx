import React, { useEffect, useState } from "react";
import AdminUsers from "./admin/AdminUsers";
import AdminDestinations from "./admin/AdminDestinations";

type AdminView =
  | "users"
  | "destinations"
  | "plans"
  | "logins"
  | "signups";

type UserType = {
  _id: string;
  name: string;
  email: string;
  lastLogin?: string;
};

type PlanType = {
  _id: string;
  destination: string;
  userId?: {
    email?: string;
    name?: string;
  };
};

type Stats = {
  totalUsers: number;
  totalDestinations: number;
  generatedPlans: number;
  loginsToday: number;
  newSignups: number;

  loginUsers?: UserType[];
  signupUsers?: UserType[];
};

const StatCard: React.FC<{
  icon: string;
  title: string;
  value: string;
  color: string;
  onClick: () => void;
}> = ({ icon, title, value, color, onClick }) => (
  <button
    onClick={onClick}
    className="bg-black bg-opacity-60 p-6 rounded-2xl flex items-center gap-4 text-left w-full
               hover:bg-opacity-80 hover:scale-[1.03] transition-all duration-300 shadow-lg"
  >
    <div className={`text-3xl p-4 rounded-full text-white ${color}`}>
      <i className={`fa-solid ${icon}`} />
    </div>
    <div>
      <p className="text-gray-300 text-xs font-semibold uppercase tracking-wider">
        {title}
      </p>
      <p className="text-white text-3xl font-bold">{value}</p>
    </div>
  </button>
);

const AdminDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState<AdminView | null>(null);
  const [plans, setPlans] = useState<PlanType[]>([]);

  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalDestinations: 0,
    generatedPlans: 0,
    loginsToday: 0,
    newSignups: 0,
    loginUsers: [],
    signupUsers: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        // ✅ FETCH STATS
        const statsRes = await fetch("http://localhost:5000/api/admin/stats");
        const statsData = await statsRes.json();

        // ✅ FETCH SIGNUPS
        const signupRes = await fetch(
          "http://localhost:5000/api/admin/signups"
        );
        const signupData = signupRes.ok ? await signupRes.json() : [];

        // ✅ FETCH ALL USERS (INCLUDING ADMIN)
        const usersRes = await fetch("http://localhost:5000/api/admin/users");
        const usersData = usersRes.ok ? await usersRes.json() : [];

        // ✅ SAFE TODAY DATE (NO TIMEZONE ISSUE)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // ✅ FILTER TODAY LOGINS (INCLUDES ADMIN)
        const loginUsers = usersData.filter((u: UserType) => {
          if (!u.lastLogin) return false;

          const loginDate = new Date(u.lastLogin);

          return (
            loginDate.getDate() === today.getDate() &&
            loginDate.getMonth() === today.getMonth() &&
            loginDate.getFullYear() === today.getFullYear()
          );
        });

        setStats({
          ...statsData,
          signupUsers: signupData,
          loginUsers: loginUsers,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load admin dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // ✅ HANDLE CARD CLICK
  const handleViewChange = async (view: AdminView) => {
    setActiveView(view);

    // ✅ FETCH ALL PLANS
    if (view === "plans") {
      try {
        const res = await fetch("http://localhost:5000/api/admin/plans");
        const data = await res.json();
        setPlans(data);
      } catch (err) {
        console.error("Failed to fetch plans");
      }
    }
  };

  if (loading)
    return (
      <div className="text-white text-center mt-20">
        Loading dashboard...
      </div>
    );

  if (error)
    return (
      <div className="text-red-400 text-center mt-20">{error}</div>
    );

  return (
    <div className="w-full max-w-6xl mx-auto px-4 text-white animate-fade-in">
      <h2 className="text-4xl font-bold text-center mb-10">
        Admin Dashboard
      </h2>

      {/* ===== STAT GRID ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon="fa-users"
          title="Total Users"
          value={stats.totalUsers.toString()}
          color="bg-blue-500"
          onClick={() => handleViewChange("users")}
        />

        <StatCard
          icon="fa-map-location-dot"
          title="Total Destinations"
          value={stats.totalDestinations.toString()}
          color="bg-green-500"
          onClick={() => handleViewChange("destinations")}
        />

        <StatCard
          icon="fa-file-alt"
          title="Generated Plans"
          value={stats.generatedPlans.toString()}
          color="bg-purple-500"
          onClick={() => handleViewChange("plans")}
        />

        <StatCard
          icon="fa-right-to-bracket"
          title="Logins Today"
          value={stats.loginsToday.toString()}
          color="bg-yellow-500"
          onClick={() => handleViewChange("logins")}
        />

        <StatCard
          icon="fa-user-plus"
          title="New Signups"
          value={stats.newSignups.toString()}
          color="bg-indigo-500"
          onClick={() => handleViewChange("signups")}
        />
      </div>

      {/* ===== DYNAMIC CONTENT ===== */}
      {activeView && (
        <div className="mt-12 bg-black bg-opacity-60 rounded-2xl p-8 shadow-xl">

          {activeView === "users" && <AdminUsers />}
          {activeView === "destinations" && <AdminDestinations />}

          {/* ✅ GENERATED PLANS */}
          {activeView === "plans" && (
            <>
              <h3 className="text-2xl font-bold mb-4">
                Generated Plans (All Users)
              </h3>

              {plans.length > 0 ? (
                <ul className="space-y-3">
                  {plans.map((plan) => (
                    <li
                      key={plan._id}
                      className="bg-gray-800 p-3 rounded-lg text-gray-300"
                    >
                      🌍 {plan.destination} → 👤{" "}
                      {plan.userId?.email || "Unknown User"}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No plans found</p>
              )}
            </>
          )}

          {/* ✅ LOGIN USERS */}
          {activeView === "logins" && (
            <>
              <h3 className="text-2xl font-bold mb-4">Today’s Logins</h3>

              {stats.loginUsers && stats.loginUsers.length > 0 ? (
                <ul className="space-y-2">
                  {stats.loginUsers.map((u) => (
                    <li key={u._id} className="text-gray-300">
                      {u.name} — {u.email}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No logins today</p>
              )}
            </>
          )}

          {/* ✅ SIGNUPS */}
          {activeView === "signups" && (
            <>
              <h3 className="text-2xl font-bold mb-4">New Signups</h3>

              {stats.signupUsers && stats.signupUsers.length > 0 ? (
                <ul className="space-y-2">
                  {stats.signupUsers.map((u) => (
                    <li key={u._id} className="text-gray-300">
                      {u.name} — {u.email}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No new signups today</p>
              )}
            </>
          )}
        </div>
      )}

      {/* ===== SYSTEM STATUS ===== */}
      <div className="mt-10 bg-black bg-opacity-60 p-6 rounded-2xl flex justify-between items-center">
        <p className="font-semibold">Database Status</p>
        <span className="flex items-center gap-2 text-green-400 font-bold">
          <span className="w-3 h-3 bg-green-400 rounded-full" />
          Healthy
        </span>
      </div>
    </div>
  );
};

export default AdminDashboard;