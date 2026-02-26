import React, { useState } from "react";
import { adminLogin } from "../api";

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await adminLogin(username, password);
      localStorage.setItem("admin_token", data.access_token);
      onLogin();
    } catch (err) {
      console.error(err);
      alert("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: 24,
        color: "#e5e7eb",
        background: "#020617",
        minHeight: "calc(100vh - 60px)",
      }}
    >
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 320 }}>
        <div style={{ marginBottom: 8 }}>
          <label>Username</label>
          <input
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 8,
              border: "1px solid #1f2937",
              background: "#020617",
              color: "#e5e7eb",
            }}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Password</label>
          <input
            type="password"
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 8,
              border: "1px solid #1f2937",
              background: "#020617",
              color: "#e5e7eb",
            }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
