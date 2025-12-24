import React from "react";

const RoleFilter = ({ roles, selectedRole, onSelectRole }) => {
    return (
        <div className="flex flex-wrap gap-2">
            <button
                onClick={() => onSelectRole(null)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all border ${selectedRole === null
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                    }`}
            >
                All Roles
            </button>
            {roles.map((role) => (
                <button
                    key={role}
                    onClick={() => onSelectRole(role)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all border ${selectedRole === role
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                        }`}
                >
                    {role}
                </button>
            ))}
        </div>
    );
};

export default RoleFilter;
