export const roleConfig = {
  "parent": { color: "bg-blue-50 text-blue-700 border-blue-200", label: "Parent" },
  "principal": { color: "bg-green-50 text-green-700 border-green-200", label: "Principal" },
  "officer": { color: "bg-purple-50 text-purple-700 border-purple-200", label: "Admin Officer" },
  "teacher": { color: "bg-orange-50 text-orange-700 border-orange-200", label: "Teacher" },
  "chairman": { color: "bg-red-50 text-red-700 border-red-200", label: "Chairman" },

  // New Roles
  "Admin": { color: "bg-red-50 text-red-700 border-red-200", label: "Admin" },
  "Purchase Manager": { color: "bg-purple-50 text-purple-700 border-purple-200", label: "Purchase Manager" },
  "Owner": { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Owner" },
  "Staff": { color: "bg-gray-50 text-gray-700 border-gray-200", label: "Staff" },
  "Other": { color: "bg-gray-50 text-gray-700 border-gray-200", label: "Other" },
  "HR Manager": { color: "bg-pink-50 text-pink-700 border-pink-200", label: "HR Manager" },
  "Procurement Officer": { color: "bg-indigo-50 text-indigo-700 border-indigo-200", label: "Procurement Officer" },
  "Admin Head": { color: "bg-orange-50 text-orange-700 border-orange-200", label: "Admin Head" },
  "Operations Manager": { color: "bg-teal-50 text-teal-700 border-teal-200", label: "Operations Manager" },
  "Business Owner": { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Business Owner" },

  // Fallbacks
  "Parent": { color: "bg-blue-50 text-blue-700 border-blue-200", label: "Parent" },
  "Principal": { color: "bg-green-50 text-green-700 border-green-200", label: "Principal" },
};

export const formatKey = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
};

export const formatId = (id) => {
  if (!id && id !== 0) return "0";
  const num = Number(id);
  if (isNaN(num)) return "0";
  return String(num);
};
