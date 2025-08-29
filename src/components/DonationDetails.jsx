import { useState } from "react";

export default function DonationDetails() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow p-4 mt-4">
      <p className="text-gray-700 text-sm">
        🌟 <strong>Join us in Creating Change!</strong> 🌟
        <br />
        At <span className="font-semibold">Human - Animal Matching Mission</span>,
        we know that change starts with people like you.
      </p>
      {expanded && (
        <p className="text-gray-500 text-sm mt-2">
          How you can help power our mission:

          <ol className="list-decimal ml-4 list-inside space-y-2 text-gray-700 text-sm">
            <li>
              <span className="font-medium">Donate:</span> Every dollar counts. Contribute now to help us reach our goal.
            </li>
            <li>
              <span className="font-medium">Share:</span> Share our campaign with your friends, family, and on social media. Your advocacy can amplify our impact.
            </li>
            <li>
              <span className="font-medium">Volunteer:</span> Your time and skills can make an impact too.
            </li>
          </ol>
          Thank you for supporting our mission, your support is invaluable.
        </p>
      )}
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-indigo-600 text-sm mt-2 hover:underline"
      >
        {expanded ? "Show less" : "More details"}
      </button>
    </div>
  );
}
