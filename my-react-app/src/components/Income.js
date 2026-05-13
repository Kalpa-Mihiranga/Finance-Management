import React, { useState } from "react";
import axios from "axios";
import "./Income.css"; // ✅ Import the CSS file

function Income({ userId }) {
  const [form, setForm] = useState({ amount: "", source: "", date: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/income", {
  month: new Date().toLocaleString("default", { month: "long" }), // example
  source: form.source,
  amount: form.amount,
  date_received: form.date,
  notes: "",
});

      setMessage("✅ Income added successfully!");
      setForm({ amount: "", source: "", date: "" });
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error:", err);
      setMessage("❌ Error adding income.");
    }
  };

  return (
    <div className="income-container">
      <div className="income-card">
        <h2>💰 Add Income</h2>

        <form onSubmit={handleSubmit} className="income-form">
          <input
            type="number"
            name="amount"
            placeholder="💵 Enter Amount (Rs.)"
            value={form.amount}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="source"
            placeholder="📄 Income Source"
            value={form.source}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
          <button type="submit">💾 Save Income</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default Income;
