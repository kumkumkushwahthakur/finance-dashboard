import { useAppContext } from "../context/AppContext";

function Transactions() {
  const { transactions } = useAppContext();

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">Transactions</h2>

      <table className="w-full">
        <thead>
          <tr className="text-gray-500 text-sm text-left">
            <th className="pb-2">Amount</th>
            <th className="pb-2">Category</th>
            <th className="pb-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t, index) => (
            <tr key={index} className="border-t">
              <td className="py-2">₹{t.amount}</td>
              <td>{t.category}</td>
              <td className={t.type === "income" ? "text-green-500" : "text-red-500"}>
                {t.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;