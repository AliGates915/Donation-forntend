export default function DonationProgress({ raised, goal }) {
  const percentage = Math.min((raised / goal) * 100, 100);

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img src="https://res.cloudinary.com/hxn9dbuhd/image/upload/v1753149597/organizations/6/1/5/c/615c0523-ce94-46ce-9c3a-fd71bace86dd/e6e1ff14-cc9c-4de0-b149-abc3c8f11e6a.jpg" alt="" className="rounded-lg" />
      <h2 className="text-xl font-semibold text-gray-800 my-2">
        Donate to Change Lives
      </h2>
      <div className="bg-indigo-100 px-4 rounded-lg py-2">
        <div className="flex justify-between">
        <p className="text-sm font-medium text-gray-600">
          ${raised.toLocaleString()} of ${goal.toLocaleString()} goal
        </p>
        <p>
          217%
        </p>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
        <div
          className="bg-indigo-600 h-4 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      </div>
       
     

    </div>
  );
}
