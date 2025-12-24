import React, { useEffect, useState } from "react";
import { FileText, Clock, CheckCircle, XCircle, Download, Search } from "lucide-react";
import { db } from "../firebase/config"; // Ensure this import path is correct relative to file location
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import Sidebar from "./Sidebar"; // Reuse Admin Sidebar or create a Customer specific one

// Mock Auth for now - in real app, use auth context
const MOCK_USER_EMAIL = "admin@school.edu";

const CustomerDashboard = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyEnquiries = async () => {
            try {
                const q = query(
                    collection(db, "bulkbridge_leads"),
                    // where("contact.email", "==", MOCK_USER_EMAIL), // In real app, filter by logged in user
                    orderBy("submittedAt", "desc")
                );
                const snapshot = await getDocs(q);
                const data = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    submittedAt: doc.data().submittedAt?.toDate()
                }));
                setEnquiries(data);
            } catch (error) {
                console.error("Error fetching enquiries:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMyEnquiries();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case "New": return "bg-blue-100 text-blue-700";
            case "Quoted": return "bg-yellow-100 text-yellow-700";
            case "Approved": return "bg-green-100 text-green-700";
            case "Rejected": return "bg-red-100 text-red-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50 font-inter">
            {/* Sidebar Placeholder or Reuse */}
            <div className="w-64 bg-slate-900 text-white min-h-screen p-6 hidden md:block">
                <h2 className="text-2xl font-bold font-poppins mb-10">Client Portal</h2>
                <nav className="space-y-4">
                    <a href="#" className="flex items-center gap-3 text-blue-400 font-medium bg-slate-800 p-3 rounded-xl">
                        <FileText size={20} /> My Inquiries
                    </a>
                    <a href="#" className="flex items-center gap-3 text-slate-400 font-medium hover:text-white p-3 rounded-xl transition-colors">
                        <CheckCircle size={20} /> Approved Quotes
                    </a>
                    <a href="#" className="flex items-center gap-3 text-slate-400 font-medium hover:text-white p-3 rounded-xl transition-colors">
                        <Download size={20} /> Invoices
                    </a>
                </nav>
            </div>

            <div className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">My Requests</h1>
                        <p className="text-slate-500">Track status and download quotations.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-white p-2 rounded-full shadow-sm border border-slate-200">
                            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                                JD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-slate-800">Recent Inquiries</h3>
                        <button className="text-sm text-blue-600 font-semibold hover:underline">View All</button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                                <tr>
                                    <th className="px-6 py-4">Request Details</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Items</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-400">Loading requests...</td></tr>
                                ) : enquiries.length === 0 ? (
                                    <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-400">No inquiries found.</td></tr>
                                ) : (
                                    enquiries.map((enq) => (
                                        <tr key={enq.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="font-bold text-slate-900">{enq.productCategory || "Bulk Request"}</p>
                                                    <p className="text-xs text-slate-500">ID: #{enq.id.slice(0, 6)}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {enq.submittedAt?.toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-slate-700">
                                                    {enq.requirements ? enq.requirements.length : 0} Variant(s)
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(enq.status)}`}>
                                                    {enq.status || "Pending"}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {enq.status === 'Quoted' && (
                                                    <button className="flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 ml-auto transition-colors">
                                                        <Download size={14} /> Quote PDF
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default CustomerDashboard;
