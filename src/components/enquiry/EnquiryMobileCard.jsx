import React, { useState } from "react";
import { Eye, Calendar } from "lucide-react";
import { roleConfig, formatId } from "./utils";
import EnquiryDetailsModal from "./EnquiryDetailsModal";

const EnquiryMobileCard = ({ role, data, submittedAt, id, enquiryNumber }) => {
    const [showDetails, setShowDetails] = useState(false);
    const config = roleConfig[role] || roleConfig["parent"];

    const name = data.fullName || "—";

    return (
        <>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                            {formatId(enquiryNumber)}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config?.color}`}>
                            {config?.label || role}
                        </span>
                    </div>
                    <span className="text-xs text-gray-400 flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full">
                        <Calendar className="w-3 h-3" />
                        {submittedAt?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                </div>

                <h4 className="font-bold text-gray-900 mb-2 text-lg">{name}</h4>

                <div className="space-y-1.5 mb-5">
                    {data.email && <p className="text-sm text-gray-600 truncate flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                        {data.email}
                    </p>}
                    {data.mobile && <p className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                        {data.mobile}
                    </p>}
                </div>

                <button
                    onClick={() => setShowDetails(true)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors border border-gray-200 active:bg-gray-200"
                >
                    <Eye className="w-4 h-4" />
                    View Details
                </button>
            </div>

            <EnquiryDetailsModal
                isOpen={showDetails}
                onClose={() => setShowDetails(false)}
                data={data}
                role={role}
                submittedAt={submittedAt}
                id={id}
                enquiryNumber={enquiryNumber}
            />
        </>
    );
};

export default EnquiryMobileCard;
