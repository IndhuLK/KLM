import React from "react";
import { ArrowUpDown } from "lucide-react";
import EnquiryTableRow from "./EnquiryTableRow";
import EnquiryMobileCard from "./EnquiryMobileCard";

const EnquiryTable = ({ data, sortField, sortDirection, onSort, onDelete }) => {
    const SortButton = ({ field, children }) => (
        <button
            onClick={() => onSort(field)}
            className="flex items-center font-semibold hover:text-blue-600 transition-colors"
        >
            {children}
            <ArrowUpDown className={`ml-2 h-4 w-4 ${sortField === field ? 'text-blue-600' : 'text-gray-400'}`} />
        </button>
    );

    return (
        <>
            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {data.length > 0 ? (
                    data.map((item) => (
                        <EnquiryMobileCard
                            key={item.id}
                            id={item.id}
                            enquiryNumber={item.enquiryNumber}
                            role={item.role}
                            data={item}
                            submittedAt={item.submittedAt}
                        />
                    ))
                ) : (
                    <div className="text-center py-12 bg-white rounded-xl border border-gray-200 border-dashed">
                        <div className="text-gray-500">
                            <p className="text-lg font-medium mb-1">No enquiries found</p>
                            <p className="text-sm">Try adjusting your search or filters</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700 w-32 text-center">
                                    Enquiry No.
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                                    <SortButton field="date">Date</SortButton>
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                                    <SortButton field="name">Name</SortButton>
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                                    <SortButton field="email">Email</SortButton>
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                                    Phone
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                                    <SortButton field="role">Role</SortButton>
                                </th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-700 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.length > 0 ? (
                                data.map((item) => (
                                    <EnquiryTableRow
                                        key={item.id}
                                        id={item.id}
                                        enquiryNumber={item.enquiryNumber}
                                        role={item.role}
                                        data={item}
                                        submittedAt={item.submittedAt}
                                        onDelete={onDelete}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center">
                                        <div className="text-gray-500">
                                            <p className="text-lg font-medium mb-1">No enquiries found</p>
                                            <p className="text-sm">Try adjusting your search or filters</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default EnquiryTable;
