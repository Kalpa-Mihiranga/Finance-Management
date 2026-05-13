import React, { useEffect, useState } from "react";
import "./ViewBudget.css"; // ✅ Import CSS file

function ViewBudget() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/view-budget")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setBudgets(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("❌ Failed to load budget data!");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">⏳ Loading budgets...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="view-container">
      <h2>🎯 Budget Records</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Month</th>
            <th>Category</th>
            <th>Planned Amount</th>
            <th>Actual Amount</th>
            <th>Difference</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((b) => {
            const diff = (b.actual_amount || 0) - (b.planned_amount || 0);
            return (
              <tr key={b.budget_id}>
                <td>{b.budget_id}</td>
                <td>{b.month}</td>
                <td>{b.category}</td>
                <td>Rs. {b.planned_amount}</td>
                <td>Rs. {b.actual_amount}</td>
                <td
                  style={{
                    color: diff > 0 ? "#ff6b6b" : "#51cf66",
                    fontWeight: "600",
                  }}
                >
                  {diff > 0 ? `+Rs.${diff}` : `Rs.${diff}`}
                </td>
                <td>{b.notes || "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ViewBudget;
