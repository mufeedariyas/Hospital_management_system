import { useState } from "react";
import api from "../services/api";
import "../index.css";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("Admin12345");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email: email.trim(),
        password: password.trim(),
      });

      const token = res.data?.token;
      if (!token) {
        setError("Authentication token was not returned.");
        return;
      }

      onLoginSuccess(token);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        background: "#eef3f8",
      }}
    >
      <div
        style={{
          background: "linear-gradient(155deg, #0f172a 0%, #0f766e 100%)",
          color: "#f8fafc",
          padding: "48px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-block",
              padding: "6px 12px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.14)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            HOSPITAL MANAGEMENT SYSTEM
          </span>
          <h1 style={{ margin: "18px 0 10px", fontSize: "34px", lineHeight: 1.15 }}>
            MedCore Hospital Management
          </h1>
          <p style={{ margin: 0, color: "#cbd5e1", lineHeight: 1.65, fontSize: "15px" }}>
            Manage patient records, doctor schedules, and appointments from one unified portal.
          </p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 24px",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            maxWidth: "420px",
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "34px",
            boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "24px", color: "#0f172a" }}>Admin Sign In</h2>
            <p style={{ margin: "6px 0 0", fontSize: "14px", color: "#64748b" }}>
              Enter your administrator credentials to continue.
            </p>
          </div>

          {error && (
            <div
              style={{
                padding: "10px 12px",
                borderRadius: "10px",
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              {error}
            </div>
          )}

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontSize: "13px",
              fontWeight: 600,
              color: "#334155",
            }}
          >
            Email Address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: "11px 13px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "14px",
                color: "#0f172a",
              }}
            />
          </label>

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              fontSize: "13px",
              fontWeight: 600,
              color: "#334155",
            }}
          >
            Password
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  flex: 1,
                  padding: "11px 13px",
                  borderRadius: "10px",
                  border: "1px solid #cbd5e1",
                  fontSize: "14px",
                  color: "#0f172a",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  padding: "0 12px",
                  borderRadius: "10px",
                  border: "1px solid #cbd5e1",
                  background: "#f8fafc",
                  color: "#334155",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "4px",
              padding: "12px 16px",
              borderRadius: "10px",
              border: 0,
              background: "linear-gradient(135deg, #0f766e 0%, #115e59 100%)",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 8px 18px rgba(15, 118, 110, 0.24)",
            }}
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}