import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X, CheckCircle, AlertCircle, Ruler } from "lucide-react";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// Size Chart Data
const sizeData = [
    { usIndia: "9C", ageGroup: "3-4 Years", lengthCm: "15", euro: "25.5" },
    { usIndia: "10C", ageGroup: "4-5 Years", lengthCm: "16", euro: "26.5" },
    { usIndia: "11C", ageGroup: "4-5 Years", lengthCm: "17", euro: "27.5" },
    { usIndia: "12C", ageGroup: "5-6 Years", lengthCm: "18", euro: "29" },
    { usIndia: "13C", ageGroup: "6-7 Years", lengthCm: "19", euro: "30.5" },
    { usIndia: "1", ageGroup: "7-8 Years", lengthCm: "20", euro: "31.5" },
    { usIndia: "2", ageGroup: "8-9 Years", lengthCm: "21", euro: "32.5" },
    { usIndia: "3", ageGroup: "9-10 Years", lengthCm: "22", euro: "34" },
    { usIndia: "4", ageGroup: "10-11 Years", lengthCm: "23", euro: "35" },
    { usIndia: "5", ageGroup: "11-12 Years", lengthCm: "23.5", euro: "36.5" },
    { usIndia: "6", ageGroup: "12-13 Years", lengthCm: "24", euro: "38" },
    { usIndia: "7", ageGroup: "13+ Years", lengthCm: "25", euro: "39" },
    { usIndia: "8", ageGroup: "13+ Years", lengthCm: "26", euro: "40.5" },
    { usIndia: "9", ageGroup: "13+ Years", lengthCm: "27", euro: "42" },
    { usIndia: "10", ageGroup: "13+ Years", lengthCm: "28", euro: "43" },
    { usIndia: "11", ageGroup: "13+ Years", lengthCm: "29", euro: "44.5" },
    { usIndia: "12", ageGroup: "13+ Years", lengthCm: "30", euro: "45.5" },
    { usIndia: "13", ageGroup: "13+ Years", lengthCm: "31", euro: "47" },
    { usIndia: "14", ageGroup: "13+ Years", lengthCm: "32", euro: "48.5" },
];

// Validation Schema
const formSchema = z.object({
    role: z.string().min(1, "Please select your role"),
    fullName: z.string().trim().min(2, "Name is required"),
    mobile: z.string().trim().min(10, "Valid mobile number is required"),
    email: z.string().trim().email("Valid email is required"),
    schoolName: z.string().optional(),
    district: z.string().optional(),
    quantity: z.string().optional(),
    sampleRequest: z.string().optional(),
    childGrade: z.string().optional(),
    childSize: z.string().optional(),
}).superRefine((data, ctx) => {
    if (data.role !== "parent") {
        if (!data.schoolName) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "School Name is required", path: ["schoolName"] });
        if (!data.district) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "District / Location is required", path: ["district"] });
        if (!data.quantity) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select a quantity range", path: ["quantity"] });
    } else {
        if (!data.childGrade) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select your child's grade", path: ["childGrade"] });
        if (!data.childSize) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select a shoe size", path: ["childSize"] });
    }
});

// Size Chart Modal
const SizeChartModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
                <div className="p-4 border-b flex justify-between bg-gray-50">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">Reebok School Shoes Size Chart</h3>
                        <p className="text-xs text-gray-500">Find the perfect fit based on age and foot length</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full">
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
                <div className="overflow-y-auto p-4">
                    <table className="w-full text-sm border">
                        <thead className="bg-gray-50 text-xs uppercase">
                            <tr>
                                <th className="px-4 py-3 font-bold">US/India</th>
                                <th className="px-4 py-3 font-bold">Age Group</th>
                                <th className="px-4 py-3 font-bold">Length (cm)</th>
                                <th className="px-4 py-3 font-bold">Euro</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sizeData.map((size, index) => (
                                <tr key={index} className="hover:bg-blue-50">
                                    <td className="px-4 py-2 font-medium">{size.usIndia}</td>
                                    <td className="px-4 py-2">{size.ageGroup}</td>
                                    <td className="px-4 py-2">{size.lengthCm}</td>
                                    <td className="px-4 py-2">{size.euro}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-4 bg-blue-50 p-3 rounded-lg border text-xs text-blue-700">
                        <strong>How to measure:</strong> Place your child's foot flat and measure heel to toe.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function LeadForm({ open, onOpenChange }) {
    const [submitted, setSubmitted] = useState(false);
    const [isParent, setIsParent] = useState(false);
    const [showSizeChart, setShowSizeChart] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            role: "",
            fullName: "",
            mobile: "",
            email: "",
            schoolName: "",
            district: "",
            quantity: "",
            sampleRequest: "",
            childGrade: "",
            childSize: "",
        },
    });

    const { handleSubmit, register, watch, setValue, reset, formState: { errors } } = form;

    const handleRoleChange = (e) => {
        const value = e.target.value;
        setValue("role", value);
        setIsParent(value === "parent");
    };

    // EMAIL TRIGGER
    const sendAdminEmail = async (values) => {
        try {
            await addDoc(collection(db, "mail"), {
                to: ["info@bulkbridge.co.in"],
                message: {
                    subject: `New Institutional Lead - ${values.fullName}`,
                    text: `
New Institutional Enquiry Submitted:

Name: ${values.fullName}
Role: ${values.role}
Email: ${values.email}
Mobile: ${values.mobile}
School: ${values.schoolName || "N/A"}
District: ${values.district || "N/A"}
Quantity: ${values.quantity || "N/A"}
Sample Request: ${values.sampleRequest || "N/A"}
Date: ${new Date().toLocaleString()}
                    `,
                    html: `
                    <div style="font-family: Arial, sans-serif; padding: 20px;">
                        <h2 style="color: #1E3A8A;">New Institutional Lead 🏫</h2>
                        <table style="border-collapse: collapse; width: 100%; margin-top: 12px;">
                            <tr><td><strong>Name</strong></td><td>${values.fullName}</td></tr>
                            <tr><td><strong>Role</strong></td><td>${values.role}</td></tr>
                            <tr><td><strong>Email</strong></td><td>${values.email}</td></tr>
                            <tr><td><strong>Mobile</strong></td><td>${values.mobile}</td></tr>
                            <tr><td><strong>School</strong></td><td>${values.schoolName || "N/A"}</td></tr>
                            <tr><td><strong>District</strong></td><td>${values.district || "N/A"}</td></tr>
                            <tr><td><strong>Quantity</strong></td><td>${values.quantity || "N/A"}</td></tr>
                            <tr><td><strong>Sample Request</strong></td><td>${values.sampleRequest || "N/A"}</td></tr>
                        </table>
                        <p style="margin-top: 15px;">Date: ${new Date().toLocaleString()}</p>
                        <a href="mailto:${values.email}"
                            style="display:inline-block;margin-top:15px;padding:10px 20px;background:#1E3A8A;color:white;text-decoration:none;border-radius:8px;font-weight:bold;">
                            Reply to Lead
                        </a>
                    </div>
                `
                }
            });
            console.log("📬 Email Trigger Document Created for LeadForm ✓");
        } catch (error) {
            console.error("❌ Error sending email:", error);
        }
    };

    // SUBMIT WITH FIREBASE
    const onSubmit = async (values) => {
        try {
            const payload = {
                ...values,
                formType: isParent ? "Parent Enquiry" : "School Enquiry",
                submittedAt: serverTimestamp(),
            };

            await addDoc(collection(db, "bulkbridge_leads"), payload);

            // Parent → WhatsApp
            if (isParent) {
                const msg = encodeURIComponent(
                    `*New Parent Enquiry*\n\nName: ${values.fullName}\nMobile: ${values.mobile}\nEmail: ${values.email}\nChild Grade: ${values.childGrade}\nShoe Size: ${values.childSize}`
                );
                window.open(`https://wa.me/919500694734?text=${msg}`, "_blank");
                onOpenChange(false);
                reset();
                return;
            }

            // School → Send Email & Show success UI
            await sendAdminEmail(values);

            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                onOpenChange(false);
                reset();
            }, 5000);

        } catch (err) {
            console.error("Firebase Error:", err);
            alert("Something went wrong while submitting. Please try again.");
        }
    };

    if (!open) return null;

    return (
        <>
            <SizeChartModal isOpen={showSizeChart} onClose={() => setShowSizeChart(false)} />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative">

                    <button onClick={() => onOpenChange(false)}
                        className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full">
                        <X className="w-5 h-5 text-gray-600" />
                    </button>

                    {submitted ? (
                        <div className="p-12 flex flex-col items-center text-center space-y-6">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold">Thank you!</h3>
                            <p className="text-gray-600 text-lg">Your enquiry has been received.</p>
                            <p className="text-gray-500 text-sm max-w-xs">
                                Our BulkBridge team will contact you within 24 Hours to share pricing and next steps.
                            </p>
                            <button onClick={() => onOpenChange(false)}
                                className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold">
                                Close
                            </button>
                        </div>
                    ) : (
                        <div className="p-6 sm:p-8">
                            <div className="mb-8">
                                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full mb-3">
                                    Authorised Distributor – BulkBridge
                                </span>
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                                    Get Institutional Pricing for Reebok School Shoes
                                </h2>
                                <p className="text-gray-500 text-sm">
                                    Fill the form to receive bulk pricing & supply plans for your school.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                                {/* Role */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold">You are a *</label>
                                    <select {...register("role")} onChange={handleRoleChange}
                                        className="w-full p-3 bg-gray-50 border rounded-xl">
                                        <option value="">Select your role</option>
                                        <option value="chairman">School Chairman / Director</option>
                                        <option value="principal">Principal / Vice Principal</option>
                                        <option value="officer">Purchase / Admin Officer</option>
                                        <option value="teacher">Teacher filling for school</option>
                                        <option value="parent">Parent (Individual Order)</option>
                                    </select>
                                    {errors.role && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.role.message}</p>}
                                </div>

                                {/* Basic Info */}
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm font-semibold">Full Name *</label>
                                        <input {...register("fullName")} placeholder="Enter full name"
                                            className="w-full p-3 bg-gray-50 border rounded-xl" />
                                        {errors.fullName && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.fullName.message}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-semibold">Mobile *</label>
                                            <input {...register("mobile")} placeholder="+91 XXXXX XXXXX"
                                                className="w-full p-3 bg-gray-50 border rounded-xl" />
                                            {errors.mobile && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.mobile.message}</p>}
                                        </div>
                                        <div>
                                            <label className="text-sm font-semibold">Email *</label>
                                            <input {...register("email")} placeholder="name@example.com"
                                                className="w-full p-3 bg-gray-50 border rounded-xl" />
                                            {errors.email && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.email.message}</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* SCHOOL FIELDS */}
                                {!isParent && watch("role") && (
                                    <div className="space-y-4 pt-2 border-t">
                                        <div>
                                            <label className="text-sm font-semibold">School Name *</label>
                                            <input {...register("schoolName")} placeholder="Enter school name"
                                                className="w-full p-3 bg-gray-50 border rounded-xl" />
                                            {errors.schoolName && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.schoolName.message}</p>}
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-semibold">District / Location *</label>
                                                <input {...register("district")} placeholder="City or District"
                                                    className="w-full p-3 bg-gray-50 border rounded-xl" />
                                                {errors.district && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.district.message}</p>}
                                            </div>
                                            <div>
                                                <label className="text-sm font-semibold">Quantity Required *</label>
                                                <select {...register("quantity")}
                                                    className="w-full p-3 bg-gray-50 border rounded-xl">
                                                    <option value="">Select Quantity</option>
                                                    <option value="100-250">100–250 pairs</option>
                                                    <option value="250-500">250–500 pairs</option>
                                                    <option value="500-1000">500–1000 pairs</option>
                                                    <option value="1000+">1000+ pairs</option>
                                                    <option value="not-sure">Not sure</option>
                                                </select>
                                                {errors.quantity && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.quantity.message}</p>}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-sm font-semibold">Sample Pair Required?</label>
                                            <div className="flex gap-4 mt-1">
                                                {['Yes', 'No', 'Maybe'].map((option) => (
                                                    <label key={option} className="flex items-center gap-2">
                                                        <input type="radio" value={option} {...register("sampleRequest")} />
                                                        <span>{option}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* PARENT FIELDS */}
                                {isParent && (
                                    <div className="space-y-4 pt-2 border-t">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold text-gray-900">Child Information</h3>
                                            <button type="button" onClick={() => setShowSizeChart(true)}
                                                className="text-xs font-bold text-blue-600 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-lg">
                                                <Ruler className="w-3" /> Size Chart
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-semibold">Child Grade *</label>
                                                <select {...register("childGrade")}
                                                    className="w-full p-3 bg-gray-50 border rounded-xl">
                                                    <option value="">Select Grade</option>
                                                    <option value="LKG-1">LKG–1</option>
                                                    <option value="2-5">2–5</option>
                                                    <option value="6-8">6–8</option>
                                                    <option value="9-12">9–12</option>
                                                </select>
                                                {errors.childGrade && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.childGrade.message}</p>}
                                            </div>
                                            <div>
                                                <label className="text-sm font-semibold">Shoe Size *</label>
                                                <select {...register("childSize")}
                                                    className="w-full p-3 bg-gray-50 border rounded-xl">
                                                    <option value="">Select Size</option>
                                                    {sizeData.map((size, idx) => (
                                                        <option key={idx} value={size.usIndia}>
                                                            {size.usIndia} (Age: {size.ageGroup})
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.childSize && <p className="text-red-500 text-xs flex gap-1"><AlertCircle className="w-3" /> {errors.childSize.message}</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* SAFETY NOTE */}
                                <div className="bg-blue-50 p-3 rounded-lg border">
                                    <p className="text-xs text-blue-600 text-center flex gap-2 justify-center">
                                        <CheckCircle className="w-3" />
                                        Your information is safe with BulkBridge. We contact you only for school shoe enquiries.
                                    </p>
                                </div>

                                {/* SUBMIT BUTTON */}
                                <button type="submit"
                                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                                    Submit Enquiry
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
