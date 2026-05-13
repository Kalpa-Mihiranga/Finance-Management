import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Home from "./components/Home";
import Income from "./components/Income";
import Savings from "./components/Savings";
import Expenses from "./components/Expenses";
import Budget from "./components/Budget";
import StartPage from "./components/StartPage";
import ViewIncome from "./components/ViewIncome";
import ViewSavings from "./components/ViewSavings";
import ViewExpenses from "./components/ViewExpenses";
import ViewBudget from "./components/ViewBudget"; // 👈 new component
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* 👇 Start (Landing) Page */}
        <Route path="/" element={<StartPage />} />

        {/* Auth Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Main Pages */}
        <Route path="/home" element={<Home />} />

        {/* Finance Management Pages */}
        <Route path="/income" element={<Income userId={1} />} />
        <Route path="/savings" element={<Savings userId={1} />} />
        <Route path="/expenses" element={<Expenses userId={1} />} />
        <Route path="/budget" element={<Budget userId={1} />} />

        <Route path="/view-income" element={<ViewIncome />} />
        <Route path="/view-savings" element={<ViewSavings />} />
        <Route path="/view-expenses" element={<ViewExpenses />} />
        <Route path="/view-budget" element={<ViewBudget />} />
      </Routes>
    </Router>
  );
}

export default App;
