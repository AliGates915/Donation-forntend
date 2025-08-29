import { useState } from "react";

export default function DonationTitle() {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="bg-white rounded-lg shadow px-4 p-2 mb-4 w-fit">
            <h1 className="text-gray-700 text-[1.3rem] font-semibold">
                Human - Animal Matching Mission
            </h1>
        </div>

    );
}
