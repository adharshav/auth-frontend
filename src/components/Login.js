import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

const BACKEND = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // basic client-side validation
    if (!email.trim() || !password) {
      setError("Please provide email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${BACKEND}/auth/login`, {
        method: "POST",
        credentials: "include", // important for session cookies
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      // handle non-JSON responses gracefully
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setUser(data.user);
        navigate("/dashboard");
      } else {
        // prefer server message, fallback to status text
        setError(
          data.message || data.error || "Login failed. Please try again."
        );
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error — check your backend or internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <form
        onSubmit={submit}
        style={{
          width: 360,
          padding: 24,
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 6px 18px rgba(0,0,0,.08)",
        }}
      >
        <h2 style={{ marginTop: 0 }}>Login</h2>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            style={{ width: "100%", padding: 10 }}
            type="email"
            autoComplete="username"
            disabled={loading}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", fontSize: 12, marginBottom: 6 }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            style={{ width: "100%", padding: 10 }}
            autoComplete="current-password"
            disabled={loading}
          />
        </div>

        {error && (
          <div style={{ color: "#b91c1c", marginBottom: 12 }}>{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 10,
            background: loading ? "#84a9ff" : "#0b69ff",
            color: "#fff",
            border: "none",
            borderRadius: 6,
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div style={{ marginTop: 12, textAlign: "center" }}>
          <button
            type="button"
            onClick={() => navigate("/register")}
            style={{
              background: "transparent",
              border: "none",
              color: "#0b69ff",
            }}
            disabled={loading}
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
