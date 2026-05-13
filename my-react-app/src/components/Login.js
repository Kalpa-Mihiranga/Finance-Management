import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom"; // 👈 Added Link

import "./Login.css"; // 👈 Import CSS

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", form);
      setMessage(res.data.message || "Login successful!");

      // ✅ Save user data (optional)
      localStorage.setItem("user", JSON.stringify(res.data));

      // 👇 Redirect to Home after successful login
      setTimeout(() => navigate("/home"), 200);
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid credentials!");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>🔐 Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>

        {message && (
          <p className={message.includes("Invalid") ? "error" : "success"}>
            {message}
          </p>
        )}

        {/* 👇 Extra section for Register link */}
        <p className="register-text">
          Don’t have an account?{" "}
          <Link to="/register" className="register-link">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
