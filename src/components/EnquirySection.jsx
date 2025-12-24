import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle, AlertCircle, Send } from "lucide-react";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const formSchema = z.object({
    role: z.string().min(1, "Please select your role"),
    fullName: z.string().trim().min(2, "Name is required"),
    mobile: z.string().trim().min(10, "Valid mobile number is required"),
    email: z.string().trim().email("Valid email is required"),
    productCategory: z.string().min(1, "Please select a category"),
    message: z.string().min(1, "Message is required"),
});

const EnquirySection = ({
    title = "General Enquiry",
    subtitle = "Have questions? We'd love to hear from you.",
    productCategory = "",
    id = "",
}) => {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            role: "",
            fullName: "",
            mobile: "",
            email: "",
            productCategory: productCategory || "",
            message: "",
        },
    });

    const {
        handleSubmit,
        register,
        reset,
        formState: { errors },
    } = form;

    const onSubmit = async (values) => {
        setIsSubmitting(true);
        try {
            // 1️⃣ Save lead
            const leadRef = await addDoc(collection(db, "home_leads"), {
                ...values,
                formType: "General/Product Enquiry",
                sourcePage: typeof window !== "undefined" ? window.location.pathname : "",
                submittedAt: serverTimestamp(),
            });
            console.log("✅ Lead saved in home_leads:", leadRef.id);

            // 2️⃣ Save mail trigger doc
            const pathname =
                typeof window !== "undefined" ? window.location.pathname : "";

            console.log("📨 About to create mail doc...");
            const mailRef = await addDoc(collection(db, "mail"), {
                to: ["info@bulkbridge.co.in"],
                message: {
                    subject: `New Lead - ${values.fullName}`,
                    text: `
New Enquiry Submitted:

Name: ${values.fullName}
Role: ${values.role}
Email: ${values.email}
Mobile: ${values.mobile}
Category: ${values.productCategory}
Message: ${values.message || "N/A"}
Page: ${pathname}
Date: ${new Date().toLocaleString()}
          `,
                    html: `
            <div style="font-family: Arial, sans-serif; padding: 20px;">
              <h2 style="color: #1E3A8A;">New Lead Enquiry 📩</h2>
              <p style="font-size: 16px; color: #333;">
                A new enquiry has been submitted from the website.
              </p>
              <table style="border-collapse: collapse; width: 100%; margin-top: 12px;">
                <tr><td><strong>Name</strong></td><td>${values.fullName}</td></tr>
                <tr><td><strong>Role</strong></td><td>${values.role}</td></tr>
                <tr><td><strong>Email</strong></td><td>${values.email}</td></tr>
                <tr><td><strong>Mobile</strong></td><td>${values.mobile}</td></tr>
                <tr><td><strong>Category</strong></td><td>${values.productCategory}</td></tr>
                <tr><td><strong>Message</strong></td><td>${values.message || "N/A"}</td></tr>
                <tr><td><strong>Page</strong></td><td>${pathname}</td></tr>
              </table>
              <p style="margin-top: 15px;">Date: ${new Date().toLocaleString()}</p>
              <a href="mailto:${values.email}"
                 style="display:inline-block;margin-top:15px;padding:10px 20px;background:#1E3A8A;color:white;text-decoration:none;border-radius:8px;font-weight:bold;">
                Reply to Lead
              </a>
            </div>
          `,
                },
                createdAt: serverTimestamp(),
            });

            console.log("📬 Mail document created in /mail:", mailRef.id);
            alert(`Success! Lead ID: ${leadRef.id}\nMail ID: ${mailRef.id}`);

            setSubmitted(true);
            reset();
            setTimeout(() => setSubmitted(false), 5000);
        } catch (err) {
            console.error("❌ Error in onSubmit (lead or mail):", err);
            alert(
                "Something went wrong while saving your enquiry or sending notification. Check console for details."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id={id} className="py-20 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left Content */}
                    <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
                        <div>
                            <span className="inline-flex items-center px-4 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full mb-6">
                                Request for Bulk Quote
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-poppins leading-tight">
                                {title}
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                {subtitle}
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Send className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Bulk Order Handling</h4>
                                    <p className="text-sm text-gray-500"> RFQs are reviewed by our procurement team and shared with relevant manufacturers.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                                <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0">
                                    <CheckCircle className="w-6 h-6 text-amber-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Product Specification Alignment</h4>
                                    <p className="text-sm text-gray-500">Orders are processed based on approved specifications, quantities, and quality benchmarks.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

                            {submitted ? (
                                <div className="text-center py-16 animate-in fade-in zoom-in duration-300">
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-3 font-poppins">
                                        Thank You!
                                    </h3>
                                    <p className="text-gray-500 text-lg max-w-sm mx-auto mb-8">
                                        We have received your enquiry and will contact you shortly.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="px-8 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg"
                                    >
                                        Send Another
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                                    {/* Full Name + Role */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1.5">
                                            <label className="block text-sm font-semibold text-gray-700">
                                                Full Name *
                                            </label>
                                            <input
                                                {...register("fullName")}
                                                placeholder="John Doe"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                            />
                                            {errors.fullName && (
                                                <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                                                    <AlertCircle className="w-3" />
                                                    {errors.fullName.message}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="block text-sm font-semibold text-gray-700">
                                                Role *
                                            </label>
                                            <div className="relative">
                                                <select
                                                    {...register("role")}
                                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 appearance-none cursor-pointer"
                                                >
                                                    <option value="">Select Role</option>
                                                    <option value="HR Manager">HR Manager</option>
<option value="Procurement Officer">Procurement Officer</option>
<option value="Admin Head">Admin Head</option>
<option value="Operations Manager">Operations Manager</option>
<option value="Business Owner">Business Owner</option>
<option value="Other">Other</option>

                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                                </div>
                                            </div>
                                            {errors.role && (
                                                <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                                                    <AlertCircle className="w-3" />
                                                    {errors.role.message}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Mobile + Email */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1.5">
                                            <label className="block text-sm font-semibold text-gray-700">
                                                Mobile *
                                            </label>
                                            <input
                                                {...register("mobile")}
                                                placeholder="+91 98765 43210"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                            />
                                            {errors.mobile && (
                                                <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                                                    <AlertCircle className="w-3" />
                                                    {errors.mobile.message}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="block text-sm font-semibold text-gray-700">
                                                Email *
                                            </label>
                                            <input
                                                {...register("email")}
                                                placeholder="john@example.com"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 placeholder:text-gray-400"
                                            />
                                            {errors.email && (
                                                <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                                                    <AlertCircle className="w-3" />
                                                    {errors.email.message}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div className="space-y-1.5">
                                        <label className="block text-sm font-semibold text-gray-700">
                                            Category *
                                        </label>
                                        <div className="relative">
                                            <select
                                                {...register("productCategory")}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 appearance-none cursor-pointer"
                                            >
                                                <option value="">Select Category</option>
                                                <option value="Uniforms">Uniforms</option>
                                                <option value="Sock & Accessories">
                                                    Sock & Accessories
                                                </option>
                                                <option value="Jackets & Coats">Jackets & Coats</option>
                                                <option value="Fabric">Fabric</option>
                                                <option value="Sport Wear">Sport Wear</option>
                                                <option value="Institutional Shoes">
                                                    Institutional Shoes
                                                </option>
                                                <option value="General">General Enquiry</option>
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                        {errors.productCategory && (
                                            <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                                                <AlertCircle className="w-3" />
                                                {errors.productCategory.message}
                                            </p>
                                        )}
                                    </div>

                                    {/* Message */}
                                    <div className="space-y-1.5">
                                        <label className="block text-sm font-semibold text-gray-700">
                                            Requirement Details *
                                        </label>
                                        <textarea
                                            {...register("message")}
                                            rows="4"
                                            placeholder="Mention product type, quantity, sizes, colors, branding requirements (if any), and delivery timeline."
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 resize-none placeholder:text-gray-400"
                                        />
                                        {errors.message && (
                                            <p className="text-red-500 text-xs flex items-center gap-1 font-medium">
                                                <AlertCircle className="w-3" />
                                                {errors.message.message}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transform hover:-translate-y-0.5 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                                    >
                                        {isSubmitting ? "Submitting RFQ..." : "Submit Bulk RFQ"}
                                        {!isSubmitting && <Send className="w-5 h-5" />}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EnquirySection;
