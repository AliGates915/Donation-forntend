import { FaHandHoldingHeart } from "react-icons/fa";


export default function DonorList() {
    const donors = [
        { name: "Liparo Liparo", amount: 38.07, time: "1 day ago" },
        { name: "Margaret Hayden", amount: 50, time: "1 day ago" },
        { name: "Pavlon Everett", amount: 13, time: "1 day ago" },
        { name: "ROSSU", amount: 39, time: "2 days ago" },
    ];

    return (
        <div className="bg-white rounded-xl shadow p-4 mt-4">
            <h3 className="text-lg font-semibold mb-3">Donors</h3>
            <ul className="space-y-2">
                {donors.map((d, i) => (
                    <li
                        key={i}
                        className="flex justify-between text-gray-700 text-sm border-b pb-1"
                    >
                        <span className="block">
                            <span className="text-indigo-00 font-medium">{d.name}</span>
                            <span className="block text-sm text-gray-400">{d.time}</span>
                        </span>


                        <div className="flex justify-between gap-1 items-center">
                            <span className="text-indigo-600 text-lg font-medium">${d.amount}</span>
                            <FaHandHoldingHeart className="text-indigo-600" size={20} />

                        </div>

                    </li>
                ))}
            </ul>
            <button className="text-indigo-400 text-sm mt-2 hover:underline">
                View all donors
            </button>
        </div>
    );
}
