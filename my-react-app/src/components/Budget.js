import React, { useState } from "react";
import axios from "axios";
import "./Budget.css"; // ✅ Import CSS

function Budget() {
  const [form, setForm] = useState({
    month: "",
    category: "",
    planned_amount: "",
    actual_amount: "",
    notes: "",
  });

  const [message, setMessage] = useState("");

  // 🔹 Handle input changes
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 🔹 Submit data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Ensure the endpoint name matches your backend (Oracle + SQLite)
      await axios.post("http://localhost:5000/api/budget", form);

      setMessage("✅ Budget added successfully!");
      setForm({
        month: "",
        category: "",
        planned_amount: "",
        actual_amount: "",
        notes: "",
      });

      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error(error);
      setMessage("❌ Error adding budget!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="budget-container">
      <div className="budget-card">
        <h2>📊 Set Monthly Budget</h2>

        <form onSubmit={handleSubmit} className="budget-form">
          {/* Month Dropdown */}
          <select
            name="month"
            value={form.month}
            onChange={handleChange}
            required
          >
            <option value="">🗓️ Select Month</option>
            {[
              "January","February","March","April","May","June",
              "July","August","September","October","November","December",
            ].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          {/* Category */}
          <input
            type="text"
            name="category"
            value={form.category}
            placeholder="📂 Category (e.g., Food, Rent)"
            onChange={handleChange}
            required
          />

          {/* Planned Amount */}
          <input
            type="number"
            name="planned_amount"
            value={form.planned_amount}
            placeholder="💰 Planned Amount (Rs.)"
            onChange={handleChange}
            required
          />

          {/* Actual Amount */}
          <input
            type="number"
            name="actual_amount"
            value={form.actual_amount}
            placeholder="💵 Actual Amount (Rs.)"
            onChange={handleChange}
          />

          {/* Notes */}
          <textarea
            name="notes"
            value={form.notes}
            placeholder="📝 Notes (optional)"
            onChange={handleChange}
          ></textarea>

          <button type="submit">💾 Save Budget</button>
        </form>

        {message && (
          <p className={`message ${message.includes("Error") ? "error" : ""}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default Budget;
