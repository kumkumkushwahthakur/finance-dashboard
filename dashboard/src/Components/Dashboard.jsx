import SummaryCard from "./SummaryCard";
import Transactions from "./Transactions";
import Insights from "./Insights";
import { useAppContext } from "../context/AppContext";

function Dashboard() {
  const { role } = useAppContext();

  const totalBalance = 150000;
  const investments = 80000;
  const expenses = 20000;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Financial Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <SummaryCard title="Total Balance" amount={`₹${totalBalance}`} />
        <SummaryCard title="Investments" amount={`₹${investments}`} />
        <SummaryCard title="Expenses" amount={`₹${expenses}`} />
      </div>

      <Insights />

      {role === "admin" && <Transactions />}
    </div>
  );
}

export default Dashboard;