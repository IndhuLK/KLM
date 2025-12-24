import React, { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  X,
  CheckCircle,
  AlertCircle,
  Send,
  Upload,
  FileText,
  Info,
} from "lucide-react";
import { db, storage } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const formSchema = z.object({
  role: z.string().min(1, "Role is required"),
  fullName: z.string().trim().min(2, "Name is required"),
  mobile: z.string().trim().min(10, "Valid mobile is required"),
  email: z.string().trim().email("Valid email is required"),
  productCategory: z.string().min(1, "Select a category"),
  quantity: z.string().min(1, "Approx. quantity is required"),
  sizeRange: z.string().optional(),
  colorPrefs: z.string().optional(),
  brandingType: z.string().optional(), // Embroidery, Screen Print, etc.
  logoPlacement: z.string().optional(),
  message: z.string().min(1, "Please describe your requirements"),
  schoolName: z.string().optional(),
});

const EnquiryPopup = ({ open, onOpenChange, defaultCategory = "" }) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { productCategory: defaultCategory },
  });

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles].slice(0, 3)); // Limit to 3 files
  };

  const uploadFile = async (file) => {
    const storageRef = ref(storage, `enquiries/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      const fileUrls = await Promise.all(files.map((file) => uploadFile(file)));

      await addDoc(collection(db, "home_leads"), {
        ...values,
        files: fileUrls,
        formType: "RFQ_ECOSYSTEM_ENQUIRY",
        status: "Pending Quote",
        submittedAt: serverTimestamp(),
      });

      setSubmitted(true);
      setTimeout(() => {
        onOpenChange(false);
        setSubmitted(false);
        reset();
        setFiles([]);
      }, 5000);
    } catch (err) {
      console.error(err);
      alert("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden flex flex-col md:flex-row relative">
        {/* Close Button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 z-20 p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-slate-400" />
        </button>

        {/* Left Sidebar - Branding/Info */}
        <div className="hidden md:flex md:w-1/3 bg-slate-900 p-10 flex-col justify-between text-white">
          <div>
            <div className="bg-blue-600 w-12 h-12 rounded-lg mb-6 flex items-center justify-center font-bold text-xl">
              BB
            </div>
            <h2 className="text-2xl font-bold mb-4">
              Request a <br />
              Business Quote
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our B2B ecosystem ensures direct manufacturer pricing and
              streamlined logistics for your institution.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <CheckCircle className="w-4 h-4 text-blue-400" />
              <span>Direct Manufacturer Rates</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <CheckCircle className="w-4 h-4 text-blue-400" />
              <span>Custom Branding Specs</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50/50">
          {submitted ? (
            <SuccessState onClose={() => onOpenChange(false)} />
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <SectionTitle title="Institutional Details" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Full Name *"
                  register={register("fullName")}
                  error={errors.fullName}
                  placeholder="Contact Person"
                />
                <InputField
                  label="Organization/School"
                  register={register("schoolName")}
                  placeholder="Institution Name"
                />
                <InputField
                  label="Email Address *"
                  register={register("email")}
                  error={errors.email}
                  placeholder="corp@example.com"
                />
                <InputField
                  label="Mobile Number *"
                  register={register("mobile")}
                  error={errors.mobile}
                  placeholder="+91..."
                />
              </div>

              <SelectField
                label="Your Role *"
                register={register("role")}
                error={errors.role}
              >
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="Purchase Manager">Purchase Manager</option>
                <option value="Owner">Owner</option>
                <option value="Staff">Staff</option>
                <option value="Parent">Parent</option>
                <option value="Other">Other</option>
              </SelectField>


              <SectionTitle title="Quote Specifications (RFQ)" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
                <SelectField
                  label="Category *"
                  register={register("productCategory")}
                  error={errors.productCategory}
                >
                  <option value="">Select Category</option>
                  <option value="Uniforms">Uniforms</option>
                  <option value="Sport Wear">Sport Wear</option>
                  <option value="Footwear">Institutional Shoes</option>
                </SelectField>
                <SelectField
                  label="Expected Quantity *"
                  register={register("quantity")}
                  error={errors.quantity}
                >
                  <option value="">Select Volume</option>
                  <option value="50-200">50 - 200 Sets</option>
                  <option value="200-500">200 - 500 Sets</option>
                  <option value="500+">500+ (Bulk Order)</option>
                </SelectField>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Size Range"
                  register={register("sizeRange")}
                  placeholder="e.g., Small to 2XL"
                />
                <InputField
                  label="Color Preferences"
                  register={register("colorPrefs")}
                  placeholder="e.g., Navy Blue, Hex #1e3a8a"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Branding & Logo Upload
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <SelectField register={register("brandingType")}>
                    <option value="">Branding Type</option>
                    <option value="Embroidery">Embroidery</option>
                    <option value="Screen Print">Screen Printing</option>
                    <option value="Sublimation">Sublimation</option>
                  </SelectField>
                  <InputField
                    register={register("logoPlacement")}
                    placeholder="Placement (e.g. Left Chest)"
                  />
                </div>

                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 bg-white hover:border-blue-400 transition-colors group text-center">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                    accept=".pdf,.png,.ai,.jpg"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <Upload className="w-8 h-8 text-slate-300 group-hover:text-blue-500 mb-2" />
                    <span className="text-sm font-medium text-slate-600">
                      Click to upload Logos or Tech Packs
                    </span>
                    <span className="text-xs text-slate-400 mt-1">
                      AI, PDF, PNG or High-res JPG (Max 3 files)
                    </span>
                  </label>
                  {files.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {files.map((f, i) => (
                        <div
                          key={i}
                          className="bg-blue-50 text-blue-700 text-[10px] px-2 py-1 rounded-md flex items-center gap-1"
                        >
                          <FileText className="w-3 h-3" /> {f.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Additional Instructions
                </label>
                <textarea
                  {...register("message")}
                  rows="3"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
                  placeholder="Tell us about specific fabric requirements or deadlines..."
                />
                {errors.message && (
                  <p className="text-red-500 text-xs">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isSubmitting ? "Processing RFQ..." : "Request Official Quote"}
                {!isSubmitting && <Send className="w-5 h-5" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// Reusable Sub-components
const SectionTitle = ({ title }) => (
  <div className="flex items-center gap-2 mb-4 mt-2">
    <div className="h-px flex-1 bg-slate-200"></div>
    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
      {title}
    </span>
    <div className="h-px flex-1 bg-slate-200"></div>
  </div>
);

const InputField = ({ label, register, error, ...props }) => (
  <div className="space-y-1">
    {label && (
      <label className="block text-xs font-bold text-slate-700 ml-1">
        {label}
      </label>
    )}
    <input
      {...register}
      {...props}
      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 outline-none transition-all text-sm"
    />
    {error && (
      <p className="text-red-500 text-[10px] mt-1 flex items-center gap-1">
        <AlertCircle className="w-3 h-3" /> {error.message}
      </p>
    )}
  </div>
);

const SelectField = ({ label, register, error, children }) => (
  <div className="space-y-1">
    {label && (
      <label className="block text-xs font-bold text-slate-700 ml-1">
        {label}
      </label>
    )}
    <select
      {...register}
      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:border-blue-500 outline-none transition-all text-sm appearance-none"
    >
      {children}
    </select>
    {error && (
      <p className="text-red-500 text-[10px] mt-1 flex items-center gap-1">
        <AlertCircle className="w-3 h-3" /> {error.message}
      </p>
    )}
  </div>
);

const SuccessState = ({ onClose }) => (
  <div className="h-full flex flex-col items-center justify-center text-center p-10 space-y-6">
    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
      <CheckCircle className="w-10 h-10 text-green-600" />
    </div>
    <div>
      <h3 className="text-2xl font-bold text-slate-900">RFQ Received</h3>
      <p className="text-slate-500 mt-2">
        Our procurement team is reviewing your specifications. A drafted quote
        will be available in your dashboard shortly.
      </p>
    </div>
    <button
      onClick={onClose}
      className="px-8 py-2 bg-slate-900 text-white rounded-lg font-medium"
    >
      Back to Browsing
    </button>
  </div>
);

export default EnquiryPopup;
