import React from "react";
import { useExpenseContext } from "../context/ExpenseContext.jsx";

const Dashboard = () => {
  const { expenses, addExpense, loading } = useExpenseContext();

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Expenses</h1>
      <ul>
        {expenses.map((e) => (
          <li key={e._id}>
            {e.title} - ${e.amount}
          </li>
        ))}
      </ul>
      {/* AddExpense form goes here */}
    </div>
  );
};

export default Dashboard;
