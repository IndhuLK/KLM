import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { X, Upload, Send, AlertCircle, CheckCircle } from "lucide-react";
import { db, storage } from "../../firebase/config";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

/* ---------------- SCHEMA ---------------- */
const rfqSchema = z.object({
  companyName: z.string().min(2, "Company name required"),
  contactName: z.string().min(2, "Contact name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(10, "Valid phone required"),
  quantity: z.string().min(1, "Quantity required"),
  placementNotes: z.string().min(5, "Placement instructions required"),
});

/* ---------------- COMPONENT ---------------- */
const ProductRFQPopup = ({ open, onClose, productName }) => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [logoFile, setLogoFile] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(rfqSchema),
  });

  /* ---------------- SUBMIT ---------------- */
  const onSubmit = async (data) => {
    setSubmitting(true);

    try {
      let logoURL = "";

      if (logoFile) {
        const fileRef = ref(
          storage,
          `rfq-logos/${Date.now()}-${logoFile.name}`
        );
        await uploadBytes(fileRef, logoFile);
        logoURL = await getDownloadURL(fileRef);
      }

      await addDoc(collection(db, "rfq_requests"), {
        ...data,
        productName,
        sizes: {
          S: data.sizeS || 0,
          M: data.sizeM || 0,
          L: data.sizeL || 0,
          XL: data.sizeXL || 0,
          XXL: data.sizeXXL || 0,
        },
        colors: data.colors || [],
        logoURL,
        status: "Pending",
        submittedAt: serverTimestamp(),
      });

      setSuccess(true);
      reset();
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 4000);
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white max-w-3xl w-full rounded-3xl p-8 relative overflow-y-auto max-h-[90vh]">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full"
        >
          <X />
        </button>

        {success ? (
          <div className="text-center py-16">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold">RFQ Submitted!</h3>
            <p className="text-gray-500 mt-2">
              Our team will get back with a quote shortly.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-2">
              Request Bulk Quote
            </h2>
            <p className="text-gray-500 mb-8">
              Product: <strong>{productName}</strong>
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              {/* COMPANY DETAILS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input {...register("companyName")} placeholder="Company Name *"
                  className="input" />
                <input {...register("contactName")} placeholder="Contact Person *"
                  className="input" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input {...register("email")} placeholder="Email *" className="input" />
                <input {...register("phone")} placeholder="Phone *" className="input" />
              </div>

              {/* QUANTITY */}
              <select {...register("quantity")} className="input">
                <option value="">Select Quantity *</option>
                <option value="50-100">50–100</option>
                <option value="100-300">100–300</option>
                <option value="300-500">300–500</option>
                <option value="500+">500+</option>
              </select>

              {/* SIZES */}
              <div>
                <p className="font-semibold mb-2">Size Breakup</p>
                <div className="grid grid-cols-5 gap-3">
                  <input {...register("sizeS")} placeholder="S" className="input" />
                  <input {...register("sizeM")} placeholder="M" className="input" />
                  <input {...register("sizeL")} placeholder="L" className="input" />
                  <input {...register("sizeXL")} placeholder="XL" className="input" />
                  <input {...register("sizeXXL")} placeholder="XXL" className="input" />
                </div>
              </div>

              {/* COLORS */}
              <div>
                <p className="font-semibold mb-2">Preferred Colors</p>
                <div className="flex flex-wrap gap-3">
                  {["White", "Navy", "Black", "Grey", "Red"].map((c) => (
                    <label key={c} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        value={c}
                        {...register("colors")}
                      />
                      {c}
                    </label>
                  ))}
                </div>
              </div>

              {/* LOGO UPLOAD */}
              <div>
                <p className="font-semibold mb-2">Upload Logo / Artwork</p>
                <label className="flex items-center gap-3 p-4 border border-dashed rounded-xl cursor-pointer">
                  <Upload />
                  <span>AI / PDF / PNG / JPG</span>
                  <input
                    type="file"
                    accept=".ai,.pdf,.png,.jpg,.jpeg"
                    hidden
                    onChange={(e) => setLogoFile(e.target.files[0])}
                  />
                </label>
                {logoFile && <p className="text-sm mt-1">{logoFile.name}</p>}
              </div>

              {/* PLACEMENT */}
              <textarea
                {...register("placementNotes")}
                rows="3"
                placeholder="Placement instructions (Eg: Left chest embroidery, back screen print)"
                className="input"
              />

              {/* SUBMIT */}
              <button
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                {submitting ? "Submitting..." : "Submit RFQ"}
                <Send />
              </button>

            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductRFQPopup;
