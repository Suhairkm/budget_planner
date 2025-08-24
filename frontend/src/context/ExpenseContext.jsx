import React, { createContext, useState, useEffect } from "react";
import API from "../utils/api";

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

    // Fetch expenses
    const fetchExpenses = async () => {
        try {
          const { data } = await API.get("/expenses");
          setExpenses(data);
          setLoading(false);
          
        } catch (error) {
          console.error("Error fetching expenses", error);
        }
      };

      // Add expense
  const addExpense = async (expense) => {
    try {
      const { data } = await API.post("/expenses", expense);
      setExpenses([...expenses, data]);
    } catch (error) {
      console.error("Error adding expense", error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, loading }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenseContext = () => React.useContext(ExpenseContext);