import React, { useState, useEffect, useRef } from "react";
import {
    TruckIcon,
    BoltIcon,
    CurrencyDollarIcon,
    CheckBadgeIcon,
    GlobeAltIcon,
    UsersIcon,
    ChevronDownIcon,
    StarIcon,
    CursorArrowRaysIcon,
    ClipboardDocumentCheckIcon,
    ShieldCheckIcon,
    SparklesIcon,
    CheckCircleIcon,
    ArrowRightIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from "framer-motion";
import LeadForm from "./LeadForm";

// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import OrderButton from "../assets/Price-List.png";



// 🔥 Correct image imports for hosting
import champ1 from "../assets/Championlace/champ1.jpg";
import champ2 from "../assets/Championlace/champ2.jpg";
import champ3 from "../assets/Championlace/champ3.jpg";
import champ4 from "../assets/Championlace/champ4.jpg";
import champ5 from "../assets/Championlace/champ5.jpg";
import champ6 from "../assets/Championlace/champ6.jpg";
import champ7 from "../assets/Championlace/champ7.jpg";
import champv1 from "../assets/ChampionVelcro/champv1.jpg";
import champv2 from "../assets/ChampionVelcro/champv2.jpg";
import champv3 from "../assets/ChampionVelcro/champv3.jpg";
import champv4 from "../assets/ChampionVelcro/champv4.jpg";
import prol1 from "../assets/Prodigylace/Prol1.jpg";
import prol2 from "../assets/Prodigylace/Prol2.jpg";
import prol3 from "../assets/Prodigylace/Prol3.jpg";
import prol4 from "../assets/Prodigylace/Prol4.jpg";
import prol5 from "../assets/Prodigylace/Prol5.jpg";
import prol6 from "../assets/Prodigylace/Prol6.jpg";
import prov1 from "../assets/ProdigyVelcro/Prov1.jpg";
import prov3 from "../assets/ProdigyVelcro/Prov3.jpg";
import prov4 from "../assets/ProdigyVelcro/Prov4.jpg";
import prov5 from "../assets/ProdigyVelcro/Prov5.jpg";


// --- Data for Sizing Chart ---
const kidsSizes = [
    { us: '9C', age: '3-4 Years', cm: 15, euro: 25.5 },
    { us: '10C', age: '4-5 Years', cm: 16, euro: 26.5 },
    { us: '11C', age: '4-5 Years', cm: 17, euro: 27.5 },
    { us: '12C', age: '5-6 Years', cm: 18, euro: 29 },
    { us: '13C', age: '6-7 Years', cm: 19, euro: 30.5 },
    { us: '1', age: '7-8 Years', cm: 20, euro: 31.5 },
    { us: '2', age: '8-9 Years', cm: 21, euro: 32.5 },
    { us: '3', age: '9-10 Years', cm: 22, euro: 34 },
    { us: '4', age: '10-11 Years', cm: 23, euro: 35 },
    { us: '5', age: '11-12 Years', cm: 23.5, euro: 36.5 },
    { us: '6', age: '12-13 Years', cm: 24, euro: 38 },
];

const adultSizes = [
    { us: '7', cm: 25, euro: 39 },
    { us: '8', cm: 26, euro: 40.5 },
    { us: '9', cm: 27, euro: 42 },
    { us: '10', cm: 28, euro: 43 },
    { us: '11', cm: 29, euro: 44.5 },
    { us: '12', cm: 30, euro: 45.5 },
    { us: '13', cm: 31, euro: 47 },
    { us: '14', cm: 32, euro: 48.5 },
];

// Reusable Sizing Table Component
const SizingTable = ({ title, data, isKids }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300"
    >
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 border-b border-slate-200 flex items-center justify-between">
            <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2 font-poppins">
                <GlobeAltIcon className="w-5 h-5 text-indigo-600" />
                {title}
            </h4>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">
                {isKids ? 'Kids Collection' : 'Adult Collection'}
            </span>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
            <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider font-inter">US/India</th>
                        {isKids && <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider font-inter">Age</th>}
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider font-inter">Length (cm)</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider font-inter">Euro</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                    {data.map((row, index) => (
                        <tr key={index} className={`hover:bg-indigo-50/30 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-slate-900 font-inter">{row.us}</td>
                            {isKids && <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-600 font-inter">{row.age}</td>}
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-600 font-inter">{row.cm}</td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-600 font-inter">{row.euro}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </motion.div>
);

// Product Details Accordion
const ProductDetailsAccordion = () => {
    const details = [
        {
            title: "Material & Build Quality",
            content: "Upper: Premium Synthetic Leather and Mesh. Sole: Durable, non-marking TPR. Insole: Cushioned EVA foam for all-day comfort. Designed for maximum longevity.",
            icon: CheckBadgeIcon
        },
        {
            title: "Recommended Occasions",
            content: "Ideal for daily wear, school uniforms, light sports activities, and casual outings. The build ensures durability for active children.",
            icon: UsersIcon
        },
        {
            title: "Wholesale Packaging Details",
            content: "Packed in individual branded boxes. Cartons contain 12 pairs (mixed sizes). Custom packaging available for bulk orders.",
            icon: TruckIcon
        },
    ];

    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="space-y-4 pt-6">
            <h3 className="text-xl font-bold text-slate-800 font-poppins flex items-center gap-2">
                <StarIcon className="w-5 h-5 text-[#c9a759]" />
                Additional Product Details
            </h3>
            <div className="space-y-3">
                {details.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={false}
                        className="border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white hover:border-indigo-200 transition-colors duration-300"
                    >
                        <button
                            className="flex justify-between items-center w-full p-4 text-left font-semibold text-slate-700 bg-slate-50/50 hover:bg-slate-50 transition duration-200"
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        >
                            <span className='flex items-center font-inter gap-3'>
                                <div className={`p-2 rounded-lg ${openIndex === index ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'} transition-colors`}>
                                    <item.icon className='w-5 h-5' />
                                </div>
                                {item.title}
                            </span>
                            <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                <ChevronDownIcon className={`w-5 h-5 ${openIndex === index ? 'text-indigo-600' : 'text-slate-400'}`} />
                            </motion.div>
                        </button>

                        <AnimatePresence>
                            {openIndex === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="p-5 bg-white text-sm text-slate-600 border-t border-slate-100 font-inter leading-relaxed">
                                        {item.content}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

// Variety Popup Component
const VarietyPopup = ({ isOpen, onClose, data }) => {
    if (!isOpen || !data) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white rounded-3xl w-full max-w-5xl overflow-hidden relative shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button (Mobile) */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full md:hidden"
                        >
                            <span className="text-xl font-bold text-slate-800">×</span>
                        </button>

                        {/* Left: Slider */}
                        <div className="w-full md:w-3/5 bg-slate-50 relative flex flex-col justify-center p-4 sm:p-8">
                            <Swiper
                                modules={[Pagination, Autoplay]}
                                spaceBetween={20}
                                slidesPerView={1}
                                loop={true}
                                autoplay={{ delay: 3000, disableOnInteraction: false }}
                                pagination={{ clickable: true }}
                                className="w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl"
                            >
                                {data.images.map((img, idx) => (
                                    <SwiperSlide key={idx}>
                                        <div className="w-full h-full flex items-center justify-center">
                                            <img
                                                src={img}
                                                alt={`${data.name} ${idx + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                        {/* Right: Details */}
                        <div className="w-full md:w-2/5 p-6 sm:p-8 bg-white overflow-y-auto custom-scrollbar flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full mb-2">
                                        {data.tag}
                                    </span>
                                    <h3 className="text-2xl font-bold font-poppins text-slate-800">{data.name}</h3>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="hidden md:block p-2 hover:bg-slate-100 rounded-full transition-colors"
                                >
                                    <span className="text-2xl font-bold text-slate-400">×</span>
                                </button>
                            </div>

                            <p className="text-slate-600 font-inter leading-relaxed mb-6 text-sm sm:text-base text-justify">
                                {data.description}
                            </p>

                            <div className="space-y-4 mb-8">
                                <h4 className="font-bold text-slate-800 font-poppins flex items-center gap-2">
                                    <StarIcon className="w-5 h-5 text-orange-400" />
                                    Key Features
                                </h4>
                                <ul className="space-y-2">
                                    {data.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 font-inter">
                                            <CheckBadgeIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// Product Variety Showcase
const ProductVarietyShowcase = () => {
    const [selectedVariety, setSelectedVariety] = useState(null);

    const products = [
        {
            name: "Champion Lace",
            tag: "Best Seller",
            tagColor: "bg-orange-500",
            cover: champ1,
            images: [champ1, champ2, champ3, champ4, champ5, champ6, champ7],
            description: "The classic choice for active students. Champion Lace combines a traditional secure fit with modern durability. The reinforced toe cap and sturdy lace system ensure these shoes stay snug and intact through sports and daily wear.",
            features: [
                "Premium Synthetic Leather Upper",
                "Reinforced Eyelets for Durability",
                "Anti-Slip TPR Sole",
                "Breathable Mesh Lining"
            ]
        },
        {
            name: "Champion Velcro",
            tag: "New Arrival",
            tagColor: "bg-green-500",
            cover: champv1,
            images: [champv1, champv2, champv3, champv4],
            description: "Convenience meets durability. Designed for younger students, the Champion Velcro offers an easy-on, easy-off experience without compromising on the rugged build quality required for school environments.",
            features: [
                "Double Strap Velcro Closure",
                "Easy-to-Clean Surface",
                "Cushioned Ankle Support",
                "Lightweight Construction"
            ]
        },
        {
            name: "Prodigy Lace",
            tag: "Trending",
            tagColor: "bg-purple-500",
            cover: prol1,
            images: [prol1, prol2, prol3, prol4, prol5, prol6],
            description: "Engineered for performance. Prodigy Lace features an aerodynamic design with enhanced cushioning, making it ideal for students who are always on the move. A perfect blend of style and substance.",
            features: [
                "Dynamic Arch Support",
                "High-Traction Geometric Sole",
                "Moisture-Wicking Insole",
                "Scuff-Resistant Material"
            ]
        },
        {
            name: "Prodigy Velcro",
            tag: "Popular",
            tagColor: "bg-blue-500",
            cover: prov1,
            images: [prov1, prov3, prov4, prov5],
            description: "The ultimate in practical comfort. Prodigy Velcro provides the advanced support of the Prodigy line with the simplicity of strap fastening. Perfect for quick changes during PE classes.",
            features: [
                "Triple-Stitch Reinforcement",
                "Quick-Fasten Velcro Straps",
                "Shock-Absorbing Heel",
                "Flexible Sole for Natural Movement"
            ]
        },
    ];

    return (
        <>
            <div className="space-y-5 pt-8 pb-6 border-b border-slate-100">
                <div className="flex justify-between items-end">
                    <h3 className="text-xl font-bold text-slate-800 font-poppins">Available Varieties</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {products.map((product, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="flex flex-col group cursor-pointer"
                            onClick={() => setSelectedVariety(product)}
                        >
                            <div className="relative h-24 sm:h-28 w-full overflow-hidden rounded-xl shadow-md border border-slate-100">
                                <div className="absolute top-0 left-0 z-10">
                                    <span className={`${product.tagColor} backdrop-blur-sm text-white text-[10px] px-3 py-1 rounded-br-xl font-bold shadow-sm`}>
                                        {product.tag}
                                    </span>
                                </div>
                                <img
                                    src={product.cover}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="text-white text-xs font-bold bg-black/50 px-2 py-1 rounded-lg backdrop-blur-sm">
                                        View Gallery
                                    </span>
                                </div>
                            </div>
                            <p className="mt-3 text-xs sm:text-sm font-bold font-inter text-slate-700 text-center group-hover:text-indigo-600 transition-colors">
                                {product.name}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Popup */}
            <VarietyPopup
                isOpen={!!selectedVariety}
                onClose={() => setSelectedVariety(null)}
                data={selectedVariety}
            />
        </>
    );
};

// NEW: Institutional Benefits Component
const InstitutionalBenefits = ({ onOpenLeadForm }) => {
    const benefits = [
        { title: "Direct Reebok-authorised supply", icon: CheckBadgeIcon },
        { title: "Consistent size sets", icon: ClipboardDocumentCheckIcon },
        { title: "Standardised quality across all grades", icon: StarIcon },
        { title: "Institutional pricing & bulk discounts", icon: CurrencyDollarIcon },
        { title: "Fast delivery & replacement support", icon: TruckIcon },
    ];

    const BenefitCard = ({ item }) => (
        <div className="
            bg-white/80 backdrop-blur-xl border border-slate-200
            rounded-2xl p-6 sm:p-8 text-center shadow-sm
            hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)]
            hover:-translate-y-1 hover:border-indigo-200
            transition-all duration-300 flex flex-col items-center gap-5
            group h-full
        ">
            <div className="
                w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-green-800
                flex justify-center items-center shadow-lg shadow-green-200
                text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3
            ">
                <item.icon className="w-7 h-7 sm:w-9 sm:h-9" />
            </div>
            <p className="text-slate-700 font-semibold text-sm sm:text-[15px] leading-relaxed font-inter">
                {item.title}
            </p>
        </div>
    );

    return (
        <section className="py-20 bg-gradient-to-b from-slate-50 via-white to-indigo-50/40">
            <div className="max-w-7xl mx-auto px-4 text-center">

                {/* Title */}
                <motion.h3
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="text-3xl sm:text-4xl font-poppins font-bold text-indigo-800"
                >
                    Why Institutions Trust Us?
                </motion.h3>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-base sm:text-lg max-w-2xl mx-auto mt-3 font-inter leading-relaxed"
                >
                    By choosing us, institutions benefit from
                </motion.p>

                {/* ICON BOX GRID */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 mt-10 md:mt-14">
                    {benefits.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="
                                w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1.5rem)]
                            "
                        >
                            <BenefitCard item={item} />
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-12"
                >
                    <button
                        onClick={onOpenLeadForm}
                        className="px-8 py-3 rounded-full text-base font-bold bg-[#c9a759] text-white shadow-lg shadow-[#c9a759] hover:shadow-[#c9a759] transition-all hover:scale-105 active:scale-95"
                    >
                        Get Institutional Pricing
                    </button>
                </motion.div>
            </div>

        </section>
    );
};

// NEW: How It Works Section
const HowItWorks = () => {
    const steps = [
        {
            id: "01",
            title: "Browse Collection",
            desc: "Explore our catalog of Reebok school shoes designed for durability and comfort.",
            icon: CursorArrowRaysIcon
        },
        {
            id: "02",
            title: "Request Quote",
            desc: "Select your preferred models and quantities to receive a custom institutional proposal.",
            icon: ClipboardDocumentCheckIcon
        },
        {
            id: "03",
            title: "Fast Fulfillment",
            desc: "We process your order with priority logistics for timely delivery before school reopens.",
            icon: TruckIcon
        },
    ];

    // Mobile tabs state
    const [activeTab, setActiveTab] = useState(0);
    const tabsRef = useRef(null);
    const scroll = (offset) => tabsRef.current?.scrollBy({ left: offset, behavior: "smooth" });

    return (
        <section className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 mb-6">
                        Seamless Procurement Process
                    </h2>
                    <p className="text-lg text-slate-600 font-inter max-w-2xl mx-auto">
                        From selection to delivery, we've simplified every step to ensure a hassle-free experience for your institution.
                    </p>
                </div>

                {/* MOBILE TABS */}
                <div className="lg:hidden">
                    {/* TABS */}
                    <div className="relative mt-8 px-8">
                        <button
                            onClick={() => scroll(-150)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full border border-slate-100 text-slate-600 hover:text-green-600 transition-colors"
                        >
                            <ChevronLeftIcon className="w-5 h-5" />
                        </button>

                        <div
                            ref={tabsRef}
                            className="flex gap-3 border-b pb-3 text-sm overflow-x-auto custom-scrollbar scroll-smooth snap-x"
                        >
                            {steps.map((step, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveTab(idx)}
                                    className={`px-4 py-2 font-semibold rounded-full whitespace-nowrap snap-center transition-all duration-300 ${activeTab === idx
                                        ? "bg-green-600 text-white shadow-md shadow-green-200"
                                        : "bg-green-50 text-green-700 hover:bg-green-100"
                                        }`}
                                >
                                    {step.title}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => scroll(150)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full border border-slate-100 text-slate-600 hover:text-green-600 transition-colors"
                        >
                            <ChevronRightIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* TAB CONTENT */}
                    <div className="mt-6 bg-white p-6 rounded-xl border border-green-100 shadow-sm">
                        {steps.map((step, idx) =>
                            activeTab === idx && (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex flex-col items-center text-center"
                                >
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 relative">
                                        <step.icon className="w-8 h-8 text-green-600" />
                                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full border-2 border-green-50 flex items-center justify-center font-bold text-slate-900 shadow-sm text-sm">
                                            {step.id}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold font-poppins text-slate-900 mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-slate-600 font-inter leading-relaxed">
                                        {step.desc}
                                    </p>
                                </motion.div>
                            )
                        )}
                    </div>
                </div>

                {/* DESKTOP GRID */}
                <div className="hidden lg:grid md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-slate-200 via-green-200 to-slate-200 -z-10"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative group"
                        >
                            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-green-100 hover:-translate-y-2 transition-all duration-300 h-full flex flex-col items-center text-center">
                                {/* Icon Circle */}
                                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 group-hover:bg-green-600 transition-colors duration-300 relative">
                                    <step.icon className="w-10 h-10 text-green-600 group-hover:text-white transition-colors duration-300" />

                                    {/* Step Number Bubble */}
                                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full border-4 border-green-50 flex items-center justify-center font-bold text-slate-900 shadow-sm group-hover:border-green-600 transition-colors duration-300">
                                        {step.id}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold font-poppins text-slate-900 mb-4 group-hover:text-green-700 transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-slate-600 font-inter leading-relaxed">
                                    {step.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// NEW: Testimonials Section
const Testimonials = () => {
    const reviews = [
        { name: "Rajesh Kumar", role: "Retail Owner, Coimbatore", text: "The quality of Reebok shoes from Bulk Bridge is unmatched. My customers love the comfort and durability.", rating: 5 },
        { name: "Anitha", role: "Store Manager, Chennai", text: "Fast delivery and great margins. The bulk ordering process is so simple, it saves me hours every week.", rating: 5 },
        { name: "Vikram", role: "Distributor, Salem", text: "I've been working with them for a year now. Zero complaints. The inventory is always updated and authentic.", rating: 5 },
    ];

    return (
        <div className="py-12 border-t border-slate-100 bg-slate-50/50 -mx-4 sm:-mx-6 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center font-poppins text-slate-800 mb-10">What Our Partners Say</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between"
                        >
                            <div className="space-y-4">
                                <div className="flex text-[#c9a759]">
                                    {[...Array(5)].map((_, i) => (
                                        <StarIcon key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-slate-300'}`} />
                                    ))}
                                </div>
                                <p className="text-slate-600 font-inter italic">"{review.text}"</p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-800">{review.name}</p>
                                    <p className="text-xs text-slate-500">{review.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// NEW: Problem/Solution Section
const ProblemSolution = ({ onOpenLeadForm }) => {
    const problems = [
        "Shoes wearing out mid-year",
        "Frequent sole damage",
        "Uncomfortable fit for active kids",
        "Inconsistent sizes from different vendors",
        "Delayed supply during peak academic season"
    ];

    const solutions = [
        "Reinforced stitching",
        "High-grip soles",
        "Breathable mesh panels",
        "Soft-fit inner lining",
        "Uniform sizing for all grades",
        "Premium-grade materials tested for daily school use"
    ];

    return (
        <section className="relative py-16 bg-gradient-to-br from-red-50 via-white to-orange-50/30 w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                {/* Main Heading */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins text-slate-800 leading-tight">
                        Say Goodbye to <span className="text-red-600">Torn Shoes</span> & <span className="text-red-600">Parent Complaints</span>
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-10">

                    {/* LEFT: Problem List */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-3xl p-8 shadow-lg border-2 border-red-100"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                <span className="text-2xl">⚠️</span>
                            </div>
                            <h3 className="text-2xl font-bold font-poppins text-slate-800">Common Problems</h3>
                        </div>

                        <ul className="space-y-4">
                            {problems.map((problem, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start gap-3 text-slate-700 font-inter"
                                >
                                    <span className="text-red-500 text-xl flex-shrink-0 mt-0.5">✗</span>
                                    <span className="text-base leading-relaxed">{problem}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* RIGHT: Solution Block */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg border-2 border-green-200"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                                <CheckBadgeIcon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold font-poppins text-slate-800">Reebok Solutions</h3>
                        </div>

                        <p className="text-slate-700 font-inter mb-6 leading-relaxed">
                            Reebok school shoes solve these problems with:
                        </p>

                        <ul className="space-y-3">
                            {solutions.map((solution, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start gap-3 text-slate-700 font-inter"
                                >
                                    <CheckBadgeIcon className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-base leading-relaxed font-semibold">{solution}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                </div>

                {/* CTA - Centered Below Containers */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex justify-center"
                >
                    <motion.button
                        onClick={onOpenLeadForm}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="py-4 px-8 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold text-lg rounded-full shadow-lg shadow-green-300 hover:shadow-xl hover:shadow-green-400 transition-all duration-300"
                    >
                        Get a Sample Pair for Your School
                    </motion.button>
                </motion.div>
            </div>
        </section>

    );
};

// NEW: School Shoes Features Section - Split Gallery Layout
const SchoolShoesFeatures = ({ onOpenLeadForm }) => {
    const [selectedImg, setSelectedImg] = useState(champ1);
    const [visibleFeatures, setVisibleFeatures] = useState([]);

    const highlights = [
        { text: "Lightweight Design", icon: BoltIcon },
        { text: "Anti-Skid Sole", icon: ShieldCheckIcon },
        { text: "Cushioned Heel Support", icon: SparklesIcon },
        { text: "Premium Finish", icon: StarIcon },
        { text: "Uniform-Approved Black Colour", icon: CheckBadgeIcon },
        { text: "Long-Lasting Material", icon: CheckCircleIcon }
    ];

    const shoeImages = [
        champ2, champ3, champ4,
        champv1, champv2,
        prol1, prol2, prol3,
        prov1, prov3, prov4
    ];

    React.useEffect(() => {
        highlights.forEach((_, idx) => {
            setTimeout(() => {
                setVisibleFeatures(prev => [...prev, idx]);
            }, 100 + idx * 100);
        });
    }, []);

    return (
        <section className="relative py-16 sm:py-24 bg-white text-slate-900 min-h-screen">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight font-poppins">
                        <span className="text-blue-600">Reebok School Shoes</span> — Built for Daily Student Wear
                    </h2>
                    <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-medium font-inter">
                        Designed for comfort, performance, and all-day durability.
                    </p>
                </motion.div>

                {/* Main Split Content: Gallery (2/3) and Features (1/3) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 items-start">

                    {/* Left Column: Image Gallery */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-2 space-y-4"
                    >
                        {/* Featured Image */}
                        <div className="bg-slate-100 rounded-2xl shadow-2xl overflow-hidden border-4 border-[#2563EB]/60 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[4/3]">
                            <img
                                src={selectedImg}
                                alt="Featured Reebok Shoe Model"
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                        </div>

                        {/* Thumbnail Selector */}
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {shoeImages.slice(0, 12).map((img, idx) => (
                                <motion.button
                                    key={idx}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedImg(img)}
                                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer 
                                                border-2 transition-all duration-300 ${selectedImg === img
                                            ? 'border-blue-600 ring-2 ring-blue-600 shadow-md scale-105'
                                            : 'border-slate-200 hover:border-blue-300'
                                        }`}
                                >
                                    <img
                                        src={img}
                                        alt={`Thumbnail ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Key Features List */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-1 p-6 bg-white rounded-2xl shadow-xl border border-slate-200 lg:sticky lg:top-8"
                    >
                        <h3 className="text-2xl font-extrabold text-slate-900 mb-6 border-b border-[#c9a759]/50 pb-2 font-poppins">
                            Core Product Highlights
                        </h3>
                        <div className="space-y-2">
                            {highlights.map((item, idx) => {
                                const IconComponent = item.icon;
                                const isVisible = visibleFeatures.includes(idx);
                                return (
                                    <div
                                        key={idx}
                                        className={`flex items-start space-x-4 border-b border-slate-200 py-3 transition-all duration-500 transform 
                                            ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                                    >
                                        <IconComponent className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                                        <p className="text-lg font-medium text-slate-800 font-inter">{item.text}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-8">
                            <motion.button
                                onClick={onOpenLeadForm}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition duration-300 shadow-xl shadow-blue-500/30 flex items-center justify-center space-x-2 font-poppins"
                            >
                                <span>Request Sample Pair</span>
                                <ArrowRightIcon className="w-4 h-4" />
                            </motion.button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

// NEW: Why Schools Choose Us - Responsive Tabs (Mobile) & Grid (Desktop)
const WhySchoolsChooseUs = () => {
    const trustFeatures = [
        {
            title: "Official Reebok Partner",
            description: "Your school receives only original, authorised footwear directly from the source.",
            icon: CheckBadgeIcon,
        },
        {
            title: "Transparent Pricing",
            description: "Clear, consistent bulk rates with no hidden charges. What you see is what you pay.",
            icon: CurrencyDollarIcon,
        },
        {
            title: "Dedicated Support",
            description: "From size set to sample pair to final delivery — everything is managed by our team.",
            icon: UsersIcon,
        },
    ];

    // Mobile tabs state
    const [activeTab, setActiveTab] = useState(0);
    const tabsRef = useRef(null);
    const scroll = (offset) => tabsRef.current?.scrollBy({ left: offset, behavior: "smooth" });

    return (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6 font-poppins tracking-tight">
                        Why Hundreds of Parents & Schools Trust <span className="text-blue-600">BulkBridge</span>
                    </h2>
                    <p className="text-lg text-slate-600 font-inter leading-relaxed">
                        We simplify institutional footwear procurement with authenticity, transparency, and dedicated service.
                    </p>
                </div>

                {/* MOBILE TABS */}
                <div className="lg:hidden">
                    {/* TABS */}
                    <div className="relative mt-8 px-8">
                        <button
                            onClick={() => scroll(-150)}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full border border-slate-100 text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            <ChevronLeftIcon className="w-5 h-5" />
                        </button>

                        <div
                            ref={tabsRef}
                            className="flex gap-3 border-b pb-3 text-sm overflow-x-auto custom-scrollbar scroll-smooth snap-x"
                        >
                            {trustFeatures.map((t, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveTab(idx)}
                                    className={`px-4 py-2 font-semibold rounded-full whitespace-nowrap snap-center transition-all duration-300 ${activeTab === idx
                                        ? "bg-[#2563EB] text-white shadow-md shadow-blue-200"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                        }`}
                                >
                                    {t.title}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => scroll(150)}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full border border-slate-100 text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            <ChevronRightIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* TAB CONTENT */}
                    <div className="mt-6 bg-white p-6 rounded-xl border shadow">
                        {trustFeatures.map((t, idx) =>
                            activeTab === idx && (
                                <div key={idx}>
                                    <div className="flex items-center mb-3">
                                        {(() => { const IconComponent = t.icon; return <IconComponent className="w-6 h-6 text-blue-600 mr-3" />; })()}
                                        <h2 className="text-xl font-bold text-blue-700">{t.title}</h2>
                                    </div>
                                    <p className="text-gray-700">{t.description}</p>
                                </div>
                            )
                        )}
                    </div>
                </div>

                {/* DESKTOP GRID */}
                <div className="hidden lg:grid lg:grid-cols-3 gap-8">
                    {trustFeatures.map((feature, idx) => {
                        const IconComponent = feature.icon;
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                                    <IconComponent className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 font-poppins">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-600 font-inter leading-relaxed text-justify">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section >
    );
};

// NEW: Bulk Pricing - Clean Split Layout
const BulkPricingInfo = ({ onOpenLeadForm }) => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 font-poppins leading-tight">
                            Bulk Pricing for <br />
                            <span className="text-blue-600">Schools & Institutions</span>
                        </h2>
                        <p className="text-lg text-slate-600 font-inter mb-8 leading-relaxed">
                            Get exclusive institutional rates designed for volume orders. We offer a transparent tiered pricing structure to maximize your savings.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={onOpenLeadForm}
                                className="px-8 py-4 bg-[#2563EB] text-white font-bold rounded-xl hover:bg-[#c9a759] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                            >
                                <span>Get Your Institutional Quote</span>
                                <ArrowRightIcon className="w-5 h-5" />
                            </button>
                            <div className="flex items-center gap-2 text-slate-500 font-medium px-4">
                                <CheckCircleIcon className="w-5 h-5 text-green-500" />
                                <span>Response in 2 hours</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Tiers & Benefits */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {/* Volume Tiers */}
                        <div className="space-y-4">
                            {[
                                { qty: "100+ Pairs", label: "Special Institutional Rate", active: true },
                                { qty: "250+ Pairs", label: "Additional Volume Discount", active: false },
                                { qty: "500+ Pairs", label: "Maximum Savings Tier", active: false }
                            ].map((tier, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-center justify-between p-5 rounded-xl border-2 transition-all ${tier.active
                                        ? 'border-blue-600 bg-blue-50/50'
                                        : 'border-slate-100 bg-white hover:border-slate-200'
                                        }`}
                                >
                                    <div>
                                        <div className={`text-xl font-bold ${tier.active ? 'text-blue-700' : 'text-slate-800'}`}>
                                            {tier.qty}
                                        </div>
                                        <div className="text-sm text-slate-500 font-inter">{tier.label}</div>
                                    </div>
                                    {tier.active && <CheckBadgeIcon className="w-6 h-6 text-blue-600" />}
                                </div>
                            ))}
                        </div>

                        {/* Quick Benefits */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            {[
                                { icon: "📏", text: "Full-size set available on request" },
                                { icon: "⚡", text: "Sample pair in 24–48 hours" },
                                { icon: "🚚", text: "Delivery timeline: 60-120 days" },
                                { icon: "📅", text: "Support for academic year planning (2025–2026)" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 text-sm text-slate-600 font-medium bg-slate-50 p-3 rounded-lg">
                                    <span>{item.icon}</span>
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

// NEW: Reassurance & Trust Footer
const ReassuranceTrustFooter = ({ onOpenLeadForm }) => {
    return (
        <section className="py-16 bg-indigo-50 text-slate-900 w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] relative border-y border-indigo-100">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/60 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100/60 rounded-full blur-3xl -ml-16 -mb-16"></div>

            <div className="max-w-7xl mx-auto text-center relative z-10 px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl sm:text-4xl font-bold font-poppins mb-6 text-indigo-900">
                        We’re Here to Support Your School
                    </h2>
                    <p className="text-lg text-slate-600 font-inter leading-relaxed mb-10 max-w-2xl mx-auto">
                        Our team works directly with school management to ensure fast communication, timely delivery, and complete satisfaction for students and parents.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-16">
                        {[
                            { text: "Authorised Reebok Distributor", icon: CheckBadgeIcon },
                            { text: "Quality Verified", icon: ShieldCheckIcon },
                            { text: "BulkBridge — Coimbatore", icon: GlobeAltIcon }
                        ].map((badge, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-indigo-100 shadow-sm hover:shadow-md transition-shadow">
                                <badge.icon className="w-5 h-5 text-green-600" />
                                <span className="font-semibold text-sm sm:text-base text-indigo-600">{badge.text}</span>
                            </div>
                        ))}
                    </div>

                    {/* Final CTA Strip */}
                    <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-8 mt-12 text-center">
                        <div>
                            <h3 className="text-2xl font-bold font-poppins text-indigo-900 mb-2">
                                Ready to Standardise Your School Footwear?
                            </h3>
                            <p className="text-slate-600 font-inter">
                                Get a custom proposal for the 2025-2026 academic year.
                            </p>
                        </div>
                        <motion.button
                            onClick={onOpenLeadForm}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3.5 rounded-full text-base font-bold bg-[#2563EB] text-white shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all whitespace-nowrap"
                        >
                            Get Institutional Pricing
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const LandingHero = () => {
    const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

    // 🔥 Image grid for collage — now working in LIVE hosting
    const collegeImages = [
        champ7,
        champ2,
        champv1,
        champv2,
        prol4,
        prol5,
        prov1,
        prov3
    ];

    return (
        <div className="min-h-screen bg-white text-slate-900 relative overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-20 pb-0 space-y-20">

                {/* ========== 1. TOP SECTION (Hero) ========== */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* LEFT: IMAGE SLIDER */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200 relative"
                    >
                        <Swiper
                            modules={[Autoplay, EffectFade, Pagination]}
                            effect="fade"
                            spaceBetween={0}
                            slidesPerView={1}
                            loop={true}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            pagination={{
                                clickable: true,
                                dynamicBullets: true,
                            }}
                            className="w-full h-[300px] sm:h-[450px] md:h-[500px] lg:h-[600px]"
                        >
                            {collegeImages.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <div className="w-full h-full relative group">
                                        <img
                                            src={img}
                                            alt={`Showcase ${index + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-[4500ms] ease-out group-hover:scale-110"
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-black/20 pointer-events-none" />


                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </motion.div>


                    {/* RIGHT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="space-y-6">
                            <h1 className="text-md font-extrabold font-poppins leading-tight">
                                <span className="bg-clip-text text-transparent bg-indigo-800">
                                    Official Reebok School Shoe Distributor for Institutions in Tamil Nadu
                                </span>
                                <span className="block text-2xl text-slate-800 mt-2 font-bold">
                                    Premium durability. Trusted by schools. Bulk pricing for the 2025–2026 academic year.
                                </span>
                            </h1>


                            {/* Trust Badges */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 pt-2">
                                {[
                                    "Authorised Distributor",
                                    "Institutional Bulk Pricing",
                                    "Premium Child-Safe Materials",
                                    "Fast Delivery"
                                ].map((text, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                        <CheckBadgeIcon className="w-5 h-5 text-green-600 flex-shrink-0" />
                                        <span>{text}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="bg-[#f52d13]/10 text-[#f52d13] px-3 py-1 rounded-full text-sm font-bold font-inter border border-[#f52d13]/20">
                                    Authorized Reebok Distributor
                                </span>
                            </div>

                            <p className="text-base sm:text-lg text-slate-600 font-inter leading-relaxed text-justify">
                                BulkBridge is the Authorised Reebok School Shoe Distributor, supplying schools with premium-quality, long-lasting footwear designed specifically for daily student use.
                                Every pair is engineered for comfort, breathability, and durability, ensuring consistent performance throughout the school year.

                            </p>

                            <div className="flex flex-wrap gap-4 pt-2">
                                <motion.button
                                    onClick={() => setIsLeadFormOpen(true)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-3 rounded-full text-base font-bold bg-[#2563EB] text-white shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all"
                                >
                                    Get Your Institutional Price List
                                </motion.button>
                            </div>
                        </div>

                        <ProductVarietyShowcase />


                    </motion.div>
                </div>


                <InstitutionalBenefits onOpenLeadForm={() => setIsLeadFormOpen(true)} />

                {/* ========== PROBLEM/SOLUTION ========== */}
                <ProblemSolution onOpenLeadForm={() => setIsLeadFormOpen(true)} />

                {/* ========== SCHOOL SHOES FEATURES ========== */}
                <SchoolShoesFeatures onOpenLeadForm={() => setIsLeadFormOpen(true)} />

                {/* ========== WHY SCHOOLS CHOOSE US ========== */}
                <WhySchoolsChooseUs />

                {/* ========== BULK PRICING INFO ========== */}
                <BulkPricingInfo onOpenLeadForm={() => setIsLeadFormOpen(true)} />

                {/* ========== REASSURANCE & TRUST FOOTER ========== */}
                <ReassuranceTrustFooter onOpenLeadForm={() => setIsLeadFormOpen(true)} />



                {/* ========== 3. HOW IT WORKS ========== */}
                <HowItWorks />

                {/* ========== 4. SIZING GUIDE ========== */}
                <div className="space-y-10 pt-10 border-t border-slate-100">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 font-poppins">
                            Universal Shoe <span className="text-indigo-600">Sizing Guide</span>
                        </h2>
                        <p className="text-slate-600 max-w-2xl mx-auto font-inter text-base md:text-lg">
                            Ensure the perfect fit with our precise sizing charts for bulk stock planning.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        <SizingTable title="Kids & Youth Sizing" data={kidsSizes} isKids />
                        <SizingTable title="Adult Sizing" data={adultSizes} />
                    </div>

                    <p className="text-sm text-slate-400 text-center font-inter italic">
                        * Measurements are approximate and may vary slightly based on shoe design.
                    </p>
                </div>

                {/* ========== 5. WHY CHOOSE + HOT DEALS ========== */}
                <div className="space-y-10 pt-10 border-t border-slate-100">
                    <h2 className="text-3xl md:text-4xl font-bold text-center font-poppins text-slate-800">
                        Why Choose Bulk Bridge?
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[300px]"
                        >
                            <div className="relative z-10 space-y-4">
                                <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center">
                                    <CheckBadgeIcon className="w-6 h-6 text-indigo-300" />
                                </div>
                                <h3 className="text-2xl font-bold font-poppins">Streamlined B2B Experience</h3>
                                <p className="text-slate-300 font-inter leading-relaxed">
                                    Built for wholesalers — bulk selection, instant reordering,
                                    inventory visibility and automation ensures zero delays.
                                </p>
                                <button
                                    onClick={() => setIsLeadFormOpen(true)}
                                    className="mt-4 px-6 py-2 bg-white text-slate-900 rounded-full text-sm font-bold hover:bg-indigo-50 transition-colors"
                                >
                                    Enquire Now
                                </button>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl"></div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[300px]"
                        >
                            <div className="relative z-10 space-y-4">
                                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                                    <StarIcon className="w-6 h-6 text-orange-500" />
                                </div>
                                <h3 className="text-2xl font-bold font-poppins text-slate-800">Exclusive Hot Deals</h3>
                                <p className="text-slate-600 font-inter leading-relaxed">
                                    Access seasonal discounts and exclusive overstock deals on high-selling units
                                    to increase your profit margins further.
                                </p>
                                <button
                                    onClick={() => setIsLeadFormOpen(true)}
                                    className="mt-4 px-6 py-2 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-colors"
                                >
                                    Enquire Now
                                </button>
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/50 rounded-bl-full -mr-4 -mt-4"></div>
                        </motion.div>
                    </div>
                </div>

                {/* ========== 6. TESTIMONIALS ========== */}
                <Testimonials />

                {/* ========== 7. TRUSTED BY ========== */}
                <div className="py-12 border-t border-slate-100 text-center space-y-6">
                    <h2 className="text-2xl md:text-3xl font-bold font-poppins text-slate-800">
                        Trusted by Retailers Globally
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto font-inter">
                        Join 500+ successful retail partners who rely on Bulk Bridge to scale with confidence.
                    </p>

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center gap-4 bg-green-50 px-8 py-4 rounded-2xl border border-green-100"
                    >
                        <CheckBadgeIcon className="h-10 w-10 text-green-600" />
                        <div className="text-left">
                            <p className="text-3xl font-extrabold text-slate-900">500+</p>
                            <p className="text-sm font-semibold text-green-700 uppercase tracking-wide">Successful Partners</p>
                        </div>
                    </motion.div>
                </div>

            </div>

            {/* Floating Order Button */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, type: "spring" }}
                className="fixed bottom-24 right-6 z-50"
            >
                <button
                    onClick={() => setIsLeadFormOpen(true)}
                    className="relative group"
                >
                    {/* Glow */}
                    <div className="absolute inset-0 bg-[#2563EB] rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition duration-300 animate-pulse"></div>

                    {/* Bigger Button + Bounce */}
                    <img
                        src={OrderButton}
                        alt="Order Now"
                        className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 xl:w-44 xl:h-44
      object-contain drop-shadow-2xl hover:scale-110 transition-transform duration-300 ease-out
      animate-[bounce_2.2s_ease-in-out_infinite]"
                    />
                </button>
            </motion.div>





            {/* Lead Form */}
            <LeadForm open={isLeadFormOpen} onOpenChange={setIsLeadFormOpen} />
        </div>
    );
};

export default LandingHero;
export { ProblemSolution, SchoolShoesFeatures };
