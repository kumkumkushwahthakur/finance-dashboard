import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState("admin");
  const [darkMode, setDarkMode] = useState(false);

  const transactions = [
    { amount: 5000, category: "Groceries", type: "expense" },
    { amount: 8000, category: "Bills", type: "expense" },
    { amount: 20000, category: "Salary", type: "income" },
    { amount: 15000, category: "Freelance", type: "income" },
    { amount: 10000, category: "Investment", type: "expense" },
  ];

  return (
    <AppContext.Provider value={{ role, setRole, darkMode, setDarkMode, transactions }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);