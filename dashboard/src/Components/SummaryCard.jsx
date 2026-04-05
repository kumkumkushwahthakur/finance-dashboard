function SummaryCard({ title, amount }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{amount}</h2>
    </div>
  );
}

export default SummaryCard;