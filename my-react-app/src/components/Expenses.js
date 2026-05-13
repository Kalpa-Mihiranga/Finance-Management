import React, { useState } from "react";
import axios from "axios";
import "./Expenses.css";

function Expenses() {
  const [form, setForm] = useState({
    month: "",
    category: "",
    amount: "",
    date_spent: "",
    payment_method: "",
    notes: "",
  });

  const [message, setMessage] = useState("");

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/expenses", form);

      setMessage("✅ Expense added successfully!");
      setForm({
        month: "",
        category: "",
        amount: "",
        date_spent: "",
        payment_method: "",
        notes: "",
      });

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error:", err);
      setMessage("❌ Error adding expense!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="expense-container">
      <div className="expense-card">
        <h2>💸 Add Expense</h2>

        <form onSubmit={handleSubmit} className="expense-form">
          {/* Month Dropdown */}
          <select name="month" value={form.month} onChange={handleChange} required>
            <option value="">🗓️ Select Month</option>
            {[
              "January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December",
            ].map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>

          <input
            type="text"
            name="category"
            placeholder="📂 Category (e.g., Food, Travel)"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="amount"
            placeholder="💰 Amount (Rs.)"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date_spent"
            value={form.date_spent}
            onChange={handleChange}
            required
          />

          <select
            name="payment_method"
            value={form.payment_method}
            onChange={handleChange}
            required
          >
            <option value="">💳 Select Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="Online">Online Transfer</option>
            <option value="Other">Other</option>
          </select>

          <textarea
            name="notes"
            placeholder="📝 Notes (optional)"
            value={form.notes}
            onChange={handleChange}
          ></textarea>

          <button type="submit">💾 Save Expense</button>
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

export default Expenses;
