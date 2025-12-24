import React from "react";

const StatsCard = ({ title, value, icon: Icon, trend, description }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>
                    {description && (
                        <p className="text-xs text-gray-500">{description}</p>
                    )}
                    {trend && (
                        <p className="text-xs font-medium text-blue-600 mt-2">{trend}</p>
                    )}
                </div>
                <div className="ml-4 p-3 bg-blue-50 rounded-lg">
                    <Icon className="h-6 w-6 text-blue-600" />
                </div>
            </div>
        </div>
    );
};

export default StatsCard;
