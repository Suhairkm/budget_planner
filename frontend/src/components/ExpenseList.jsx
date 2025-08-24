import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const ExpenseList = () => {
  const { expenses, loading } = useContext(ExpenseContext);

  if (loading) return <p>Loading...</p>;

  return (
    <table className="w-full mt-4 border">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2 border">Title</th>
          <th className="p-2 border">Amount</th>
          <th className="p-2 border">Category</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((expense) => (
          <tr key={expense._id}>
            <td className="p-2 border">{expense.title}</td>
            <td className="p-2 border">${expense.amount}</td>
            <td className="p-2 border">{expense.category}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExpenseList;
