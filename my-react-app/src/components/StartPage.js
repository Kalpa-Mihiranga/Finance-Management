import React from "react";
import { Link } from "react-router-dom";
import "./StartPage.css";

function StartPage() {
  return (
    <div className="start-page">
      <h1>💰 Personal Finance System</h1>
      <p>Manage your income, expenses, savings, and budget — all in one place.</p>

      <div className="start-buttons">
        <Link to="/register">
          <button>📝 Register</button>
        </Link>
        <Link to="/login">
          <button>🔐 Login</button>
        </Link>
      </div>
    </div>
  );
}

export default StartPage;
