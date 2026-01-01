// src/clublogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./clublogin.css";

const ClubLogin = () => {
  const [clubName, setClubName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const tryLogin = async (url, payload) => {
    const res = await axios.post(url, payload, { timeout: 5000 });
    return res;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const trimmedName = (clubName || "").trim();

    if (!trimmedName) {
      setError("Please enter a club name.");
      setLoading(false);
      return;
    }

    const payload = { name: trimmedName, password };

    try {
      let res;
      try {
        res = await tryLogin("http://localhost:5000/api/auth/login", payload);
      } catch (errAuth) {
        console.warn("api/auth/login failed, trying fallback /api/clubs/login", errAuth?.message);
        try {
          res = await tryLogin("http://localhost:5000/api/clubs/login", payload);
        } catch (errFallback) {
          console.error("Both auth endpoints failed:", errAuth, errFallback);
          throw errAuth;
        }
      }

      console.log("Login response:", res.data);

      const { token, club } = res.data;
      if (!token) {
        const serverMessage =
          res.data?.message || JSON.stringify(res.data) || "No token returned from server";
        throw new Error(serverMessage);
      }

      // 🧠 Resolve and store club name consistently
      const resolvedClubName =
        club?.clubName || club?.name || res.data?.clubName || trimmedName;

      // 🧠 Persist login data
      localStorage.setItem("token", token);
      localStorage.setItem("clubName", resolvedClubName);

      console.log("✅ Stored clubName:", resolvedClubName);

      // 🧭 Navigate to proper club dashboard
      navigate(`/club/${resolvedClubName}`);
    } catch (err) {
      console.error("Login error:", err);
      if (err?.response?.data?.message) {
        setError(`❌ ${err.response.data.message}`);
      } else if (err?.message) {
        setError(`❌ ${err.message}`);
      } else {
        setError("❌ Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Club Member Login</h2>
        <p>Enter your club credentials to access the dashboard</p>

        <form onSubmit={handleLogin}>
          <label>Club Name</label>
          <input
            type="text"
            placeholder="Enter club name"
            value={clubName}
            onChange={(e) => setClubName(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>

        <div style={{ marginTop: 12, color: "#999", fontSize: 13 }}>
          Tip: open DevTools → Network and check the POST to /api/auth/login to see server response.
        </div>
      </div>
    </div>
  );
};

export default ClubLogin;
