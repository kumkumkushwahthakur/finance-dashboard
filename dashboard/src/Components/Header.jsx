import { useAppContext } from "../context/AppContext";

function Header() {
  const { darkMode, setDarkMode, role, setRole } = useAppContext();

  return (
    <div className="flex justify-between items-center bg-white dark:bg-gray-800 px-6 py-4 shadow">
      <h1 className="text-xl font-bold">FinTrack</h1>

      <div className="flex items-center gap-4">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border px-3 py-1 rounded text-black"
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-1 rounded bg-gray-200 dark:bg-gray-700"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </div>
  );
}

export default Header;