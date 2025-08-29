import { useState } from "react";

export default function DonationAmountSelector() {
  const [selected, setSelected] = useState("one-time");
  const [amount, setAmount] = useState("");

  const predefinedAmounts = selected === "one-time" ? [10, 25, 35, 45] : [10, 25, 35, 45];

  return (
    <div className="bg-white rounded-xl shadow p-4">
      {/* Toggle Buttons */}
      <div className="flex bg-indigo-100 rounded-lg p-1 mb-4 gap-2">
        <button
          className={`flex-1 py-2 rounded-lg font-medium hover:bg-indigo-400 ${
            selected === "one-time"
              ? "bg-indigo-300 text-indigo-900 "
              : "text-indigo-900"
          }`}
          onClick={() => {
            setSelected("one-time");
            setAmount("");
          }}
        >
          One-time
        </button>
        <button
          className={`flex-1 py-2 rounded-lg font-medium hover:bg-indigo-400 ${
            selected === "monthly"
              ? "bg-indigo-300 text-indigo-900"
              : "text-indigo-900"
          }`}
          onClick={() => {
            setSelected("monthly");
            setAmount("");
          }}
        >
          <span className="text-red-500">❤️</span> Monthly
        </button>
      </div>

      {/* Predefined Amounts */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {predefinedAmounts.map((val) => (
          <button
            key={val}
            onClick={() => setAmount(val)}
            className={`border rounded-lg py-2 font-medium ${
              amount === val
                ? "bg-indigo-400 text-indigo-900 border-indigo-400"
                : "text-indigo-900 border-gray-300"
            }`}
          >
            ${val}
          </button>
        ))}
      </div>

      {/* Other Input */}
      <div className="flex items-center border rounded-lg px-2 py-2">
        <span className="text-indigo-900 font-bold mr-1">$</span>
        <input
          type="number"
          placeholder="Other"
          className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        {selected === "monthly" && (
          <span className="text-gray-400 font-medium ml-1">/month</span>
        )}
      </div>
    </div>
  );
}
