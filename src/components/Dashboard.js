import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BACKEND = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

function Dashboard({ user, setUser }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const logout = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        // try to parse server message
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || `Logout failed (status ${res.status})`);
      }

      setUser(null);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
      setError(err.message || "Logout failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <p>
        Welcome, <strong>{user?.email}</strong>
      </p>

      {error && (
        <div style={{ color: "#b91c1c", marginBottom: 12 }}>{error}</div>
      )}

      <button
        onClick={logout}
        disabled={loading}
        style={{
          padding: 8,
          background: loading ? "#fca5a5" : "#ef4444",
          color: "#fff",
          border: "none",
          borderRadius: 6,
        }}
      >
        {loading ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}

export default Dashboard;
