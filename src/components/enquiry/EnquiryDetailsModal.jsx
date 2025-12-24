import React from "react";
import { X, User, Mail, Phone, MapPin, School, Package, HelpCircle, Baby, Ruler, Calendar, FileText } from "lucide-react";
import { roleConfig, formatId } from "./utils";

const EnquiryDetailsModal = ({ isOpen, onClose, data, role, submittedAt, id, enquiryNumber }) => {
    if (!isOpen) return null;

    const config = roleConfig[role] || roleConfig["parent"];
    const isParent = role === "parent" || role === "Parent";

    const DetailItem = ({ icon: Icon, label, value }) => (
        <div className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
            <div className="p-2 bg-white rounded-md border border-gray-200 shadow-sm shrink-0">
                <Icon className="w-4 h-4 text-gray-500" />
            </div>
            <div>
                <p className="text-xs font-medium text-gray-500 mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-gray-900 break-words">{value || "—"}</p>
            </div>
        </div>
    );

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        if (!printWindow) return alert('Please allow popups to print');

        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Enquiry Invoice #${formatId(enquiryNumber)}</title>
                <style>
                    body { font-family: 'Helvetica', 'Arial', sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; color: #333; }
                    .header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 40px; border-bottom: 2px solid #1e3a8a; padding-bottom: 20px; }
                    .logo { font-size: 24px; font-weight: bold; color: #1e3a8a; }
                    .invoice-title { text-align: right; }
                    .invoice-title h1 { margin: 0; font-size: 28px; color: #1e3a8a; }
                    .meta { color: #666; font-size: 14px; margin-top: 5px; }
                    
                    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px; }
                    .section-title { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #666; font-weight: bold; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 15px; }
                    .field { margin-bottom: 10px; }
                    .label { font-size: 12px; color: #888; font-weight: 500; }
                    .value { font-size: 15px; font-weight: 600; color: #000; }

                    .specs-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                    .specs-table th { text-align: left; background: #f8fafc; padding: 8px; font-size: 12px; color: #666; }
                    .specs-table td { border-bottom: 1px solid #eee; padding: 8px; font-size: 14px; }

                    .images-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 10px; }
                    .img-wrapper { border: 1px solid #eee; padding: 5px; border-radius: 4px; }
                    .img-wrapper img { width: 100%; height: 150px; object-fit: contain; }

                    .footer { margin-top: 50px; border-top: 1px solid #eee; padding-top: 20px; text-align: center; font-size: 12px; color: #888; }
                    
                    @media print {
                        body { padding: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="logo">BulkBridge</div>
                    <div class="invoice-title">
                        <h1>ENQUIRY DETAILS</h1>
                        <div class="meta">Ref: ${formatId(enquiryNumber)}</div>
                        <div class="meta">Date: ${submittedAt?.toLocaleDateString()}</div>
                    </div>
                </div>

                <div class="grid">
                    <div>
                        <div class="section-title">Customer Information</div>
                        <div class="field"><div class="label">Full Name</div><div class="value">${data.fullName || '-'}</div></div>
                        <div class="field"><div class="label">Organization / School</div><div class="value">${data.organization || data.schoolName || '-'}</div></div>
                        <div class="field"><div class="label">Role</div><div class="value">${role}</div></div>
                        <div class="field"><div class="label">Email</div><div class="value">${data.email || '-'}</div></div>
                        <div class="field"><div class="label">Mobile</div><div class="value">${data.mobile || '-'}</div></div>
                        ${data.district ? `<div class="field"><div class="label">District</div><div class="value">${data.district}</div></div>` : ''}
                    </div>
                    <div>
                        <div class="section-title">Request Overview</div>
                        <div class="field"><div class="label">Category</div><div class="value">${data.productCategory || '-'}</div></div>
                        <div class="field"><div class="label">Expected Quantity</div><div class="value">${data.quantity || '-'}</div></div>
                        <div class="field"><div class="label">Form Type</div><div class="value">${data.formType || 'General Enquiry'}</div></div>
                    </div>
                </div>

                <div class="section-title">Product Specifications</div>
                <div class="grid">
                     <div>
                        ${data.sizeRange ? `<div class="field"><div class="label">Size Range</div><div class="value">${data.sizeRange}</div></div>` : ''}
                        ${data.colorPrefs ? `<div class="field"><div class="label">Color Preferences</div><div class="value">${data.colorPrefs}</div></div>` : ''}
                     </div>
                     <div>
                         ${data.brandingType ? `<div class="field"><div class="label">Branding Type</div><div class="value">${data.brandingType}</div></div>` : ''}
                         ${data.logoPlacement ? `<div class="field"><div class="label">Logo Placement</div><div class="value">${data.logoPlacement}</div></div>` : ''}
                     </div>
                </div>

                ${data.requirements && Array.isArray(data.requirements) ? `
                    <div class="section-title">Breakdown</div>
                    <table class="specs-table">
                        <thead><tr><th>Size/Age</th><th>Color</th><th>Quantity</th></tr></thead>
                        <tbody>
                            ${data.requirements.map(req => `
                                <tr>
                                    <td>${req.size}</td>
                                    <td>${req.color}</td>
                                    <td>${req.quantity}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                    <br>
                ` : ''}

                ${data.message || data.specifications ? `
                    <div class="section-title">Additional Instructions / Message</div>
                    <div style="background: #f8fafc; padding: 15px; font-size: 14px; line-height: 1.5; color: #444; border-radius: 4px;">
                        ${data.message || data.specifications}
                    </div>
                    <br><br>
                ` : ''}

                ${data.files && data.files.length > 0 ? `
                    <div class="section-title">Uploaded Assets & Logos</div>
                    <div class="images-grid">
                        ${data.files.map(url => `
                            <div class="img-wrapper">
                                <img src="${url}" alt="Asset" />
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <div class="footer">
                    <p>Generated by BulkBridge Admin Panel • ${new Date().toLocaleString()}</p>
                </div>

                <script>
                    window.onload = function() { window.print(); }
                </script>
            </body>
            </html>
        `;

        printWindow.document.write(htmlContent);
        printWindow.document.close();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="flex items-center justify-between px-4 md:px-6 py-4 md:py-5 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${config?.color.split(' ')[0]} bg-opacity-50`}>
                            <User className={`w-5 h-5 ${config?.color.split(' ')[1]}`} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">
                                Enquiry {formatId(enquiryNumber)}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span className={`font-medium ${config?.color.split(' ')[1]}`}>
                                    {config?.label || role}
                                </span>
                                <span className="hidden sm:inline">•</span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {submittedAt?.toLocaleString('en-US', {
                                        dateStyle: 'medium',
                                        timeStyle: 'short'
                                    })}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-4 md:p-6 space-y-6 md:space-y-8">

                    {/* Section: Contact Info */}
                    <section>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                            Contact Information
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <DetailItem icon={User} label="Full Name" value={data.fullName} />
                            <DetailItem icon={Mail} label="Email Address" value={data.email} />
                            <DetailItem icon={Phone} label="Mobile Number" value={data.mobile} />
                            {data.organization && (
                                <DetailItem icon={School} label="Organization" value={data.organization} />
                            )}
                            {!isParent && !data.organization && (
                                <DetailItem icon={MapPin} label="District / Location" value={data.district} />
                            )}
                        </div>
                    </section>

                    {/* Section: Specific Details */}
                    <section>
                        <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                            {data.productCategory ? "Enquiry Details" : (isParent ? "Child Details" : "School Requirements")}
                        </h4>

                        {/* BULK REQUEST REQUIREMENTS TABLE */}
                        {data.requirements && Array.isArray(data.requirements) ? (
                            <div className="space-y-4">
                                <DetailItem icon={Package} label="Category" value={data.productCategory} />

                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200">
                                            <tr>
                                                <th className="px-4 py-2">Size/Age</th>
                                                <th className="px-4 py-2">Color</th>
                                                <th className="px-4 py-2">Qty</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {data.requirements.map((req, i) => (
                                                <tr key={i}>
                                                    <td className="px-4 py-2">{req.size}</td>
                                                    <td className="px-4 py-2">{req.color}</td>
                                                    <td className="px-4 py-2 font-bold">{req.quantity}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {data.specifications && (
                                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                                        <p className="text-xs font-bold text-gray-500 uppercase mb-1">Specification Notes</p>
                                        <p className="text-sm text-gray-800 whitespace-pre-wrap">{data.specifications}</p>
                                    </div>
                                )}

                                {data.fileName && (
                                    <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-lg text-blue-800">
                                        <FileText size={18} />
                                        <span className="text-sm font-medium">Attached File: {data.fileName}</span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            // EXISTING PARENT/SCHOOL LOGIC
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {data.productCategory ? (
                                    <>
                                        <DetailItem icon={Package} label="Interested In" value={data.productCategory} />
                                        <DetailItem icon={Package} label="Expected Quantity" value={data.quantity} />

                                        {/* Added RFQ Specific Fields */}
                                        {data.sizeRange && <DetailItem icon={Ruler} label="Size Range" value={data.sizeRange} />}
                                        {data.colorPrefs && <DetailItem icon={Package} label="Color Prefs" value={data.colorPrefs} />}
                                        {data.brandingType && <DetailItem icon={Package} label="Branding" value={data.brandingType} />}
                                        {data.logoPlacement && <DetailItem icon={Package} label="Logo Place" value={data.logoPlacement} />}

                                        <div className="sm:col-span-2">
                                            <DetailItem icon={HelpCircle} label="Message" value={data.message} />
                                        </div>
                                    </>
                                ) : isParent ? (
                                    <>
                                        <DetailItem icon={Baby} label="Child Grade" value={data.childGrade} />
                                        <DetailItem icon={Ruler} label="Shoe Size" value={data.childSize} />
                                    </>
                                ) : (
                                    <>
                                        <DetailItem icon={School} label="School Name" value={data.schoolName} />
                                        <DetailItem icon={Package} label="Quantity Required" value={data.quantity} />
                                        <DetailItem icon={HelpCircle} label="Sample Request" value={data.sampleRequest} />

                                        {/* Added RFQ Specific Fields */}
                                        {data.sizeRange && <DetailItem icon={Ruler} label="Size Range" value={data.sizeRange} />}
                                        {data.colorPrefs && <DetailItem icon={Package} label="Color Prefs" value={data.colorPrefs} />}
                                        {data.brandingType && <DetailItem icon={Package} label="Branding" value={data.brandingType} />}
                                        {data.logoPlacement && <DetailItem icon={Package} label="Logo Place" value={data.logoPlacement} />}
                                    </>
                                )}
                            </div>
                        )}

                        {/* Uploaded Files Section */}
                        {data.files && data.files.length > 0 && (
                            <div className="mt-6">
                                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                                    Uploaded Assets
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {data.files.map((url, index) => (
                                        <a
                                            key={index}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative block aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-50 hover:shadow-md transition-shadow"
                                        >
                                            <img
                                                src={url}
                                                alt={`Upload ${index + 1}`}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = "https://placehold.co/400x400?text=File+Preview"; // Fallback for non-image files
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                                <span className="opacity-0 group-hover:opacity-100 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm transform translate-y-2 group-hover:translate-y-0 transition-all">
                                                    View
                                                </span>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>

                    {/* Footer Info */}
                    <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
                        <span className="font-mono">Ref: {id}</span>
                        <span>Form Type: {data.formType || "General Enquiry"}</span>
                    </div>

                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Close
                    </button>
                    <button
                        onClick={handlePrint}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
                    >
                        <FileText className="w-4 h-4" />
                        Print Details / Invoice
                    </button>
                </div>

            </div>
        </div>
    );
};

export default EnquiryDetailsModal;
