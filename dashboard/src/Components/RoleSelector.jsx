import { useAppContext } from "../context/AppContext";

const RoleSelector = () => {
  const { role, setRole } = useAppContext();

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="border border-gray-300 px-3 py-1 rounded-md text-sm"
    >
      <option value="viewer">Viewer</option>
      <option value="admin">Admin</option>
    </select>
  );
};

export default RoleSelector;