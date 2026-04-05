import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function Insights() {
  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Income",
        data: [20000, 25000, 30000, 28000, 35000],
        backgroundColor: "#4f46e5",
      },
      {
        label: "Expense",
        data: [15000, 18000, 20000, 17000, 22000],
        backgroundColor: "#ef4444",
      },
    ],
  };

  const pieData = {
    labels: ["Investment", "Bills", "Groceries"],
    datasets: [
      {
        data: [10000, 8000, 5000],
        backgroundColor: ["#6366f1", "#f59e0b", "#10b981"],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow h-[300px]">
        <h2 className="font-semibold mb-2">Revenue</h2>
        <div className="h-[220px]">
          <Bar data={barData} options={options} />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow h-[300px]">
        <h2 className="font-semibold mb-2">Expenses</h2>
        <div className="h-[220px]">
          <Doughnut data={pieData} options={options} />
        </div>
      </div>
    </div>
  );
}

export default Insights;