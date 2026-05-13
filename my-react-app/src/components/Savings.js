import React, { useState } from "react";
import axios from "axios";
import "./Saving.css"; // ✅ Import your CSS

function Savings() {
  const [form, setForm] = useState({
    month: "",
    amount: "",
    category: "",
    method: "",
    date_saved: "",
    notes: "",
  });

  const [message, setMessage] = useState("");

  // 🔹 Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Make sure this endpoint matches your Flask backend
      await axios.post("http://localhost:5000/api/savings", form);

      setMessage("✅ Saving added successfully!");
      setForm({
        month: "",
        amount: "",
        category: "",
        method: "",
        date_saved: "",
        notes: "",
      });

      // Clear success message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error adding saving:", err);
      setMessage("❌ Error adding saving.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="saving-container">
      <div className="saving-card">
        <h2>🏦 Add Saving Record</h2>

        <form onSubmit={handleSubmit} className="saving-form">
          <select
            name="month"
            value={form.month}
            onChange={handleChange}
            required
          >
            <option value="">📅 Select Month</option>
            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="amount"
            placeholder="💰 Amount (Rs.)"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="📂 Category (e.g. Emergency Fund)"
            value={form.category}
            onChange={handleChange}
            required
          />

          <select
            name="method"
            value={form.method}
            onChange={handleChange}
            required
          >
            <option value="">💳 Select Method</option>
            <option value="Cash">Cash</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Mobile Payment">Mobile Payment</option>
          </select>

          <input
            type="date"
            name="date_saved"
            value={form.date_saved}
            onChange={handleChange}
            required
          />

          <textarea
            name="notes"
            placeholder="📝 Add any notes..."
            value={form.notes}
            onChange={handleChange}
          ></textarea>

          <button type="submit">💾 Save Record</button>
        </form>

        {/* Display message */}
        {message && (
          <p className={`message ${message.includes("Error") ? "error" : ""}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default Savings;
