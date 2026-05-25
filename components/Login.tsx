import { useState, FormEvent } from "react";

type LoginProps = {
  onLoginSuccess: (user: any) => void;
  onSwitchToRegister: () => void;
  isAdmin?: boolean;
};

const Login = ({
  onLoginSuccess,
  onSwitchToRegister,
  isAdmin = false,
}: LoginProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      if (isAdmin && data.user.role !== "admin") {
        alert("Access denied. Admins only.");
        return;
      }

      onLoginSuccess(data.user);
    } catch {
      alert("Server error during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0">
      {/* FULL SCREEN BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1501785888041-af3ef285b470)",
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
            {isAdmin ? "Admin Login" : "Welcome Back ✈️"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border rounded-lg"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border rounded-lg"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-lg font-semibold"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {!isAdmin && (
            <p className="mt-6 text-center text-gray-700">
              Don’t have an account?{" "}
              <button
                onClick={onSwitchToRegister}
                className="text-green-600 font-semibold hover:underline"
              >
                Sign up
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
