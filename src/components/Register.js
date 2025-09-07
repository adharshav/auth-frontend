import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BACKEND = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    if (!email.trim() || !password) {
      setMsg("Email and password are required.");
      return false;
    }
    // basic email check
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.trim())) {
      setMsg("Please enter a valid email address.");
      return false;
    }
    if (password.length < 6) {
      setMsg("Password must be at least 6 characters.");
      return false;
    }
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch(`${BACKEND}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // credentials not required for register (unless backend sets session on register)
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        // success: show message and navigate to login
        setMsg("Registered successfully. Redirecting to login...");
        setTimeout(() => navigate("/login"), 1200);
      } else {
        // prefer server message
        setMsg(data.message || data.error || "Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setMsg("Network error — please try again.");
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
        <h2 style={{ marginTop: 0 }}>Register</h2>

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
            disabled={loading}
            autoComplete="username"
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
            placeholder="At least 6 characters"
            style={{ width: "100%", padding: 10 }}
            disabled={loading}
            autoComplete="new-password"
          />
        </div>

        {msg && (
          <div
            style={{
              color:
                msg.toLowerCase().includes("success") ||
                msg.includes("Redirecting")
                  ? "green"
                  : "#b91c1c",
              marginBottom: 12,
            }}
          >
            {msg}
          </div>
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
          {loading ? "Registering..." : "Register"}
        </button>

        <div style={{ marginTop: 12, textAlign: "center" }}>
          <button
            type="button"
            onClick={() => navigate("/login")}
            style={{
              background: "transparent",
              border: "none",
              color: "#0b69ff",
            }}
            disabled={loading}
          >
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
