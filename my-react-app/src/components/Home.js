import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  // 🔐 Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div className="home-container">
      {/* 🚪 Logout Button */}
      <button className="logout-btn" onClick={handleLogout}>
        LOGOUT
      </button>

      {/* 🏦 Headline */}
      <h1 className="home-headline">💼 Personal Finance System</h1>

      <div className="home-card">
        <h2>🏠 Personal Finance Dashboard</h2>

        <div className="home-btn-group">
          {/* Income */}
          <div className="section">
            <Link to="/income">
              <button className="action-btn">💰 Add Income</button>
            </Link>
            <Link to="/view-income">
              <button className="view-btn">📄 View Income</button>
            </Link>
          </div>

          {/* Savings */}
          <div className="section">
            <Link to="/savings">
              <button className="action-btn">🏦 Add Savings</button>
            </Link>
            <Link to="/view-savings">
              <button className="view-btn">📊 View Savings</button>
            </Link>
          </div>

          {/* Expenses */}
          <div className="section">
            <Link to="/expenses">
              <button className="action-btn">💸 Add Expenses</button>
            </Link>
            <Link to="/view-expenses">
              <button className="view-btn">📅 View Expenses</button>
            </Link>
          </div>

          {/* Budget */}
          <div className="section">
            <Link to="/budget">
              <button className="action-btn">🎯 Set Budget</button>
            </Link>
            <Link to="/view-budget">
              <button className="view-btn">📈 View Budget</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
