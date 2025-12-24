import React, { useState } from "react";
import { X, Plus, Trash2, UploadCloud, FileText, CheckCircle, Loader2 } from "lucide-react";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const QuoteRequestForm = ({ isOpen, onClose, productCategory = "General" }) => {
    if (!isOpen) return null;

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Form State
    const [contactInfo, setContactInfo] = useState({
        fullName: "",
        email: "",
        mobile: "",
        organization: "",
        district: "",
    });

    const [items, setItems] = useState([
        { size: "", color: "", quantity: "" } // Initial Row
    ]);

    const [specs, setSpecs] = useState("");
    const [file, setFile] = useState(null); // Just storing file metadata/name for now as actual upload needs Storage setup

    // Handlers
    const handleContactChange = (e) => {
        setContactInfo({ ...contactInfo, [e.target.name]: e.target.value });
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const addItemRow = () => {
        setItems([...items, { size: "", color: "", quantity: "" }]);
    };

    const removeItemRow = (index) => {
        if (items.length > 1) {
            setItems(items.filter((_, i) => i !== index));
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Prepare Data
            const leadData = {
                type: "Bulk Request",
                status: "New",
                productCategory,
                contact: contactInfo,
                requirements: items,
                specifications: specs,
                fileName: file ? file.name : "No file uploaded",
                submittedAt: serverTimestamp(),
            };

            // 2. Save to Firestore
            await addDoc(collection(db, "bulkbridge_leads"), leadData);

            setLoading(false);
            setSuccess(true);

            // Auto close after success
            setTimeout(() => {
                setSuccess(false);
                setStep(1);
                onClose();
            }, 3000);

        } catch (error) {
            console.error("Error submitting quote:", error);
            setLoading(false);
            alert("Failed to submit quote. Please try again.");
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
            <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="bg-[#0f172a] text-white px-6 py-4 flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="text-xl font-bold font-poppins">Request Bulk Quote</h2>
                        <p className="text-xs text-slate-300">Get a tailored price for your institution</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="p-6 overflow-y-auto font-inter custom-scrollbar">

                    {success ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Quote Request Received!</h3>
                            <p className="text-gray-500 max-w-md">
                                Our corporate team will analyze your requirements and send a formal quotation to <b>{contactInfo.email}</b> within 24 hours.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* SECTION 1: Contact Details */}
                            <section>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                                    1. Organization Details
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                                        <input required name="fullName" value={contactInfo.fullName} onChange={handleContactChange} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Organization / School Name</label>
                                        <input required name="organization" value={contactInfo.organization} onChange={handleContactChange} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:border-blue-500 outline-none" placeholder="ABC International School" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Official Email</label>
                                        <input required type="email" name="email" value={contactInfo.email} onChange={handleContactChange} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:border-blue-500 outline-none" placeholder="admin@school.edu" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number</label>
                                        <input required type="tel" name="mobile" value={contactInfo.mobile} onChange={handleContactChange} className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:border-blue-500 outline-none" placeholder="+91 98765 43210" />
                                    </div>
                                </div>
                            </section>

                            {/* SECTION 2: Requirements */}
                            <section>
                                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                                        2. Product Requirements
                                    </h3>
                                    <button type="button" onClick={addItemRow} className="text-xs font-semibold text-blue-600 flex items-center gap-1 hover:text-blue-800">
                                        <Plus size={14} /> Add Variant
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {items.map((item, index) => (
                                        <div key={index} className="flex gap-3 items-end bg-gray-50 p-3 rounded-xl border border-gray-100">
                                            <div className="flex-1">
                                                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Quantity</label>
                                                <input type="number" placeholder="e.g. 50" value={item.quantity} onChange={(e) => handleItemChange(index, "quantity", e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm outline-none focus:border-blue-500" />
                                            </div>
                                            <div className="flex-1">
                                                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Size / Age Group</label>
                                                <input type="text" placeholder="e.g. Size 8 / 10-12 Yrs" value={item.size} onChange={(e) => handleItemChange(index, "size", e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm outline-none focus:border-blue-500" />
                                            </div>
                                            <div className="flex-1">
                                                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase">Color / Variant</label>
                                                <input type="text" placeholder="e.g. Navy Blue" value={item.color} onChange={(e) => handleItemChange(index, "color", e.target.value)} className="w-full p-2 border border-gray-300 rounded-md text-sm outline-none focus:border-blue-500" />
                                            </div>
                                            {items.length > 1 && (
                                                <button type="button" onClick={() => removeItemRow(index)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* SECTION 3: Customization */}
                            <section>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                                    3. Branding & File Upload
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* File Upload Box */}
                                    <div className="relative border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 p-6 flex flex-col items-center justify-center text-center hover:border-blue-400 transition-colors cursor-pointer group">
                                        <input type="file" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept=".png,.jpg,.pdf,.ai" />

                                        {file ? (
                                            <div className="flex flex-col items-center">
                                                <FileText className="w-8 h-8 text-blue-600 mb-2" />
                                                <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{file.name}</p>
                                                <p className="text-xs text-green-600 mt-1">Ready to upload</p>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                                    <UploadCloud size={20} />
                                                </div>
                                                <p className="text-sm font-medium text-gray-700">Click to upload logo</p>
                                                <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG or PDF (Max 5MB)</p>
                                            </>
                                        )}
                                    </div>

                                    {/* Notes */}
                                    <div>
                                        <textarea
                                            value={specs}
                                            onChange={(e) => setSpecs(e.target.value)}
                                            className="w-full h-full min-h-[120px] p-3 bg-gray-50 border border-gray-200 rounded-xl resize-none outline-none focus:border-blue-500 text-sm"
                                            placeholder="Additional instructions:&#10;- Placement of logo (Left Chest / Back)&#10;- Embroidery or Print preference&#10;- Specific delivery deadline..."
                                        ></textarea>
                                    </div>
                                </div>
                            </section>

                        </form>
                    )}
                </div>

                {/* Footer Actions */}
                {!success && (
                    <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 shrink-0">
                        <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="px-8 py-2.5 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? <><Loader2 size={16} className="animate-spin" /> Submitting...</> : "Submit Quote Request"}
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default QuoteRequestForm;
