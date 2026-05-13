import React, { useEffect, useState } from "react";

function ViewIncome() {
  const [incomeList, setIncomeList] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/view-income")
      .then((res) => res.json())
      .then((data) => setIncomeList(data))
      .catch((err) => console.error("Error fetching income:", err));
  }, []);

  return (
    <div className="view-container">
      <h2>💰 Monthly Income Records</h2>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Month</th>
            <th>Source</th>
            <th>Amount</th>
            <th>Date Received</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {incomeList.map((item) => (
            <tr key={item.income_id}>
              <td>{item.income_id}</td>
              <td>{item.month}</td>
              <td>{item.source}</td>
              <td>Rs. {item.amount}</td>
              <td>{item.date_received}</td>
              <td>{item.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewIncome;
