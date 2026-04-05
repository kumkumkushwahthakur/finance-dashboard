import Header from "./Components/Header";
import Dashboard from "./Components/Dashboard";
import { useAppContext } from "./context/AppContext";

function App() {
  const { darkMode } = useAppContext();

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white min-h-screen">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;