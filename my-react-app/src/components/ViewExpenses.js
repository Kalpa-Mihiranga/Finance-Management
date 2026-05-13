import React, { useEffect, useState } from "react";
import "./ViewExpenses.css";

function ViewExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/view-expenses")
      .then((res) => res.json())
      .then((data) => {
        setExpenses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("❌ Failed to fetch expenses!");
        setLoading(false);
      });
  }, []);

  return (
    <div className="view-container">
      <h2>💸 Expense Records</h2>

      {loading ? (
        <p className="loading">⏳ Loading expenses...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : expenses.length === 0 ? (
        <p className="no-data">No expenses found!</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Month</th>
                <th>Category</th>
                <th>Payment</th>
                <th>Amount</th>
                <th>Date Spent</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((e) => (
                <tr key={e.expense_id}>
                  <td>{e.expense_id}</td>
                  <td>{e.month}</td>
                  <td>{e.category}</td>
                  <td>{e.payment_method}</td>
                  <td>Rs. {e.amount}</td>
                  <td>{e.date_spent}</td>
                  <td>{e.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewExpenses;
