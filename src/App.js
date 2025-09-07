import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

// Use env var so we can switch to deployed backend easily
const BACKEND = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

function App() {
  const [user, setUser] = useState(null);
  const [checkedAuth, setCheckedAuth] = useState(false);

  useEffect(() => {
    let mounted = true;

    (async function checkAuth() {
      try {
        const res = await fetch(`${BACKEND}/auth/check`, {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        // If backend returns JSON like { loggedIn: true, user: {...} }
        const data = await res.json().catch(() => ({}));

        if (mounted) {
          if (res.ok && data.loggedIn) {
            setUser(data.user || null);
          } else {
            setUser(null);
          }
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        // network error — keep user as null
        if (mounted) setUser(null);
      } finally {
        if (mounted) setCheckedAuth(true);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (!checkedAuth) return <div style={{ padding: 20 }}>Checking auth...</div>;

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/login"
          element={
            user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />
          }
        />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard user={user} setUser={setUser} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
