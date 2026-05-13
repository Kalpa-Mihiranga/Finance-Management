import React, { useEffect, useState } from "react";
import "./ViewSavings.css"; // ✅ Import the CSS file

function ViewSavings() {
  const [savings, setSavings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/view-savings") // ✅ matches Flask route
      .then((res) => res.json())
      .then((data) => setSavings(data))
      .catch((err) => console.error("Error fetching savings:", err));
  }, []);

  return (
    <div className="view-container">
      <h2>🏦 Savings Records</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Month</th>
            <th>Category</th>
            <th>Method</th>
            <th>Amount</th>
            <th>Date Saved</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {savings.length > 0 ? (
            savings.map((s) => (
              <tr key={s.saving_id}>
                <td>{s.saving_id}</td>
                <td>{s.month}</td>
                <td>{s.category}</td>
                <td>{s.method}</td>
                <td>Rs. {s.amount}</td>
                <td>{s.date_saved}</td>
                <td>{s.notes}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No savings data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ViewSavings;
