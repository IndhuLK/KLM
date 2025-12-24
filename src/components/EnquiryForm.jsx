import React, { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Sidebar from "./Sidebar";
import { Inbox, Filter, Calendar, Users, Search } from "lucide-react";
import StatsCard from "./enquiry/StatsCard";
import EnquiryTable from "./enquiry/EnquiryTable";
import Pagination from "./enquiry/Pagination";

const AdminEnquiries = () => {
  const [activeTab, setActiveTab] = useState("general"); // "general" | "reebok"
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);

  // Sorting
  const [sortField, setSortField] = useState("date");
  const [sortDirection, setSortDirection] = useState("desc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const loadData = async () => {
    try {
      const collectionName = activeTab === "general" ? "home_leads" : "bulkbridge_leads";
      const snap = await getDocs(collection(db, collectionName));

      const list = snap.docs.map((doc) => {
        const d = doc.data();
        const contact = d.contact || {};

        return {
          id: doc.id,
          ...d,
          // Normalizing names/contact info
          fullName: d.fullName || contact.fullName || "—",
          email: d.email || contact.email || "—",
          mobile: d.mobile || contact.mobile || "—",
          organization: d.schoolName || d.organization || contact.organization || "—",
          role: d.role ?? "Enquiry",


          // RFQ Specific Fields
          quantity: d.quantity || "N/A",
          productCategory: d.productCategory || "General",
          brandingType: d.brandingType || "None",
          files: d.files || [], // Logo URLs

          // Date conversion
          submittedAt: d.submittedAt?.toDate() || new Date(),
        };
      });

      // Initial Sort by date (newest first)
      list.sort((a, b) => b.submittedAt - a.submittedAt);

      // Assign sequential Enquiry Numbers
      const total = list.length;
      const listWithIds = list.map((item, index) => ({
        ...item,
        enquiryNumber: (total - index) || 0
      }));

      setData(listWithIds);
      setFilteredData(listWithIds);
    } catch (error) {
      console.error("Error loading enquiries:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, [activeTab]);

  // Filter & Search Logic
  useEffect(() => {
    let result = [...data];

    // Search Logic
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter((item) => {
        const searchableFields = [
          item.fullName,
          item.email,
          item.mobile,
          item.organization,
          item.role,
          item.productCategory
        ];
        return searchableFields.some(val =>
          val && String(val).toLowerCase().includes(lowerTerm)
        );
      });
    }

    // Role Filter Logic
    if (selectedRole && selectedRole !== "") {
      result = result.filter((item) => item.role === selectedRole);
    }

    // Sorting Logic
    result.sort((a, b) => {
      let valA, valB;
      switch (sortField) {
        case "role": valA = a.role; valB = b.role; break;
        case "name": valA = a.fullName; valB = b.fullName; break;
        case "email": valA = a.email; valB = b.email; break;
        case "date":
        default:
          valA = a.submittedAt.getTime();
          valB = b.submittedAt.getTime();
          break;
      }

      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    setFilteredData(result);
    setCurrentPage(1);
  }, [searchTerm, selectedRole, sortField, sortDirection, data]);

  // Pagination Calculation
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      const collectionName = activeTab === "general" ? "home_leads" : "bulkbridge_leads";
      await deleteDoc(doc(db, collectionName, id));
      setData(prev => prev.filter(item => item.id !== id));
      alert("Enquiry deleted successfully.");
    } catch (error) {
      console.error("Error deleting enquiry:", error);
      alert("Failed to delete enquiry.");
    }
  };

  const roles = [...new Set(data.map((item) => item.role).filter(Boolean))];

  // Stats Logic
  const totalEnquiries = data.length;
  const newToday = data.filter(item => {
    const today = new Date();
    return item.submittedAt.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans">
      <Sidebar />

      <div className="flex-1 p-4 md:p-8 overflow-x-hidden">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Enquiries</h1>
          <p className="text-gray-500 mt-1">Manage and track all incoming requests</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b border-gray-200">
          {["general", "reebok"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-4 font-semibold capitalize transition-colors ${activeTab === tab
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
                }`}
            >
              {tab === "general" ? "General Leads" : "Reebok Shoes"}
            </button>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard title="Total Enquiries" value={totalEnquiries} icon={Inbox} description="All time received" />
          <StatsCard title="New Today" value={newToday} icon={Calendar} trend={newToday > 0 ? `+${newToday} today` : "No new entries"} description="Last 24 hours" />
          <StatsCard title="Active Categories" value={roles.length} icon={Users} description="Different enquiry types" />
        </div>

        {/* Header Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={selectedRole || ""}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none shadow-sm min-w-[140px]"
            >
              <option value="">All Roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <button
              onClick={() => handleSort("date")}
              className="flex items-center px-4 py-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 shadow-sm transition-colors"
            >
              <Filter className="h-5 w-5 mr-2 text-gray-500" />
              <span className="text-gray-700 font-medium">Sort</span>
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="space-y-4">
          <EnquiryTable
            data={paginatedData}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
            onDelete={handleDelete}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            totalItems={filteredData.length}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminEnquiries;