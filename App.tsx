import React, { useState, useCallback } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import TripPlanner from "./components/TripPlanner";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Signup";
import Profile from "./components/Profile";
import AdminDashboard from "./components/AdminDashboard";
import Feedback from "./components/Feedback";
import MyTrips from "./components/MyTrips";
import type { Destination, User } from "./types";

export type View =
  | "home"
  | "destinations"
  | "planner"
  | "profile"
  | "admin"
  | "feedback"
  | "my-trips"; // ✅ REMOVED "budget"

const BACKGROUNDS: Record<View, string> = {
  home: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
  destinations: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  planner: "https://images.unsplash.com/photo-1473625247510-8ceb1760943f",
  profile: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5",
  admin: "https://images.unsplash.com/photo-1502908927988-299a4a7a9505",
  feedback: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
  "my-trips": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2",
};

const AUTH_BACKGROUND =
  "https://images.unsplash.com/photo-1483728642387-6c351b40b70b";

const ADMIN_EMAIL = "admin@wanderwise.ai";

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>("home");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<"login" | "register">("login");

  const [selectedDestinationForPlanner, setSelectedDestinationForPlanner] =
    useState<string | null>(null);

  const navigate = useCallback((view: View) => {
    setActiveView(view);
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser({
      ...user,
      isAdmin: user.email === ADMIN_EMAIL,
    });
    setActiveView("home");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView("home");
    setAuthView("login");
  };

  const handleSelectDestination = (destination: Destination) => {
    setSelectedDestinationForPlanner(destination.name);
    navigate("planner");
  };

  const renderView = () => {
    if (!currentUser) return null;

    switch (activeView) {
      case "destinations":
        return (
          <Destinations onSelectDestination={handleSelectDestination} />
        );

      case "planner":
        return (
          <TripPlanner
            initialDestination={selectedDestinationForPlanner || undefined}
            currentUser={currentUser}
          />
        );

      case "profile":
        return (
          <Profile
            user={currentUser}
            onNavigateHome={() => navigate("home")}
          />
        );

      case "admin":
        return currentUser.isAdmin ? (
          <AdminDashboard />
        ) : (
          <Hero
            onPlanTripClick={() => navigate("planner")}
            onExploreClick={() => navigate("destinations")}
          />
        );

      case "feedback":
        return <Feedback />;

      case "my-trips":
        return (
          <MyTrips
            currentUser={currentUser}
            onPlanTripClick={() => navigate("planner")}
          />
        );

      case "home":
      default:
        return (
          <Hero
            onPlanTripClick={() => navigate("planner")}
            onExploreClick={() => navigate("destinations")}
          />
        );
    }
  };

  if (!currentUser) {
    return (
      <div
        className="min-h-screen flex flex-col bg-cover bg-center"
        style={{ backgroundImage: `url(${AUTH_BACKGROUND})` }}
      >
        <div className="bg-black bg-opacity-60 min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-white text-4xl font-bold mb-6">
            ✈️ WanderWise
          </h1>

          {authView === "login" ? (
            <Login
              onLoginSuccess={handleLogin}
              onSwitchToRegister={() => setAuthView("register")}
            />
          ) : (
            <Register
              onRegisterSuccess={() => setAuthView("login")}
              onSwitchToLogin={() => setAuthView("login")}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${BACKGROUNDS[activeView]})` }}
    >
      <div className="bg-black bg-opacity-40 min-h-screen flex flex-col">

        <Header
          activeView={activeView}
          onNavigate={navigate}
          user={currentUser}
          onLogout={handleLogout}
        />

        <main className="flex-grow container mx-auto p-6">
          {renderView()}
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default App;