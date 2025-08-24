import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";          // your Login.jsx
import Dashboard from "./pages/Dashboard";  // create this page for expense tracker
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
// A simple ProtectedRoute wrapper
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public login page */}
        <Route path="/login" element={<Login />} />

        {/* Protected dashboard route */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              {/* Wrap dashboard inside ExpenseProvider */}
              <ExpenseProvider>
                <Dashboard />
              </ExpenseProvider>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}