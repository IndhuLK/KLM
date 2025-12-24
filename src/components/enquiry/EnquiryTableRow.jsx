import React, { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { roleConfig, formatId } from "./utils";
import EnquiryDetailsModal from "./EnquiryDetailsModal";

const EnquiryTableRow = ({ role, data, submittedAt, id, enquiryNumber, onDelete }) => {
    const [showDetails, setShowDetails] = useState(false);
    const config = roleConfig[role] || roleConfig["parent"];

    // Extract common fields
    const name = data.fullName || "—";
    const email = data.email || "—";
    const phone = data.mobile || "—";

    return (
        <>
            <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-center">
                    <span className="text-xs font-mono text-gray-500">
                        {formatId(enquiryNumber)}
                    </span>
                </td>
                <td className="px-6 py-4">
                    <div className="text-sm text-gray-500">
                        {submittedAt?.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                        })}
                    </div>
                </td>
                <td className="px-6 py-4">
                    <div className="font-medium text-sm text-gray-900">{name}</div>
                </td>
                <td className="px-6 py-4">
                    <div className="text-sm text-gray-500">{email}</div>
                </td>
                <td className="px-6 py-4">
                    <div className="text-sm text-gray-500">{phone}</div>
                </td>
                <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config?.color}`}>
                        {config?.label || role}
                    </span>
                </td>
                <td className="px-6 py-4">
                    <div className="flex items-center gap-2 justify-end">
                        <button
                            onClick={() => setShowDetails(true)}
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        >
                            <Eye className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => onDelete(id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                </td>
            </tr>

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

export default EnquiryTableRow;
