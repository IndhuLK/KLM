import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What does Bulk Bridge do?",
      answer:
        "Bulk Bridge is a B2B bulk sourcing platform that enables corporates, institutions, and organizations to procure physical apparel products in large quantities. We act as a bridge between manufacturers and buyers for uniforms, workwear, and corporate apparel.",
    },
    {
      question: "Do you provide services or only products?",
      answer:
        "Bulk Bridge deals exclusively in physical products. We do not offer consultancy or professional services. All enquiries and transactions relate only to sourcing, production, and supply of apparel products.",
    },
    {
      question: "Who can place a bulk order?",
      answer:
        "Bulk orders can be placed by corporates, institutions, businesses, resellers, HR departments, procurement teams, and administrative heads with bulk apparel requirements.",
    },
    {
      question: "How do I place a bulk order?",
      answer:
        "You can submit a Request for Quotation (RFQ) through our website. Share details such as product category, quantity, sizes, colours, branding instructions, and delivery timeline. Our team will review the requirement and share a quotation.",
    },
    {
      question: "Is there a minimum order quantity (MOQ)?",
      answer:
        "There is no fixed MOQ across the platform. MOQ varies based on product type, category, and manufacturing requirements. The applicable MOQ will be communicated during the quotation process.",
    },
    {
      question: "What products can I source through Bulk Bridge?",
      answer:
        "You can source apparel products including corporate uniforms, institutional uniforms, workwear, jackets & coats, socks & accessories, fabric, sportswear, institutional shoes, and corporate gifting apparel.",
    },
    {
      question: "Can products be customised?",
      answer:
        "Yes. Products can be customised based on requirements such as logo embroidery or printing, colour matching, sizing specifications, and branding placement. Customisation details must be approved before production begins.",
    },
    {
      question: "What is the payment process?",
      answer:
        "Payment terms are defined in the quotation. Typically, an advance payment is required to initiate production, with the remaining balance payable before dispatch or delivery unless otherwise agreed in writing.",
    },
    {
      question: "How does delivery work?",
      answer:
        "Delivery timelines depend on order volume and customisation. Logistics may be managed through in-house teams or third-party partners. Delivery terms and timelines are shared as part of the quotation.",
    },
    {
      question: "Can I cancel or modify an order after confirmation?",
      answer:
        "Once specifications are approved and production has started, cancellations or modifications may not be permitted. Any changes are subject to feasibility and cost implications.",
    },
    {
      question: "What is your return or replacement policy?",
      answer:
        "Returns or replacements are accepted only in the case of verified manufacturing defects. Customised products are non-returnable unless a defect is confirmed. Issues must be reported within the communicated inspection period after delivery.",
    },
    {
      question: "How does Bulk Bridge ensure product quality?",
      answer:
        "Products are manufactured based on approved specifications and agreed quality standards. Quality alignment is ensured before dispatch to maintain consistency across bulk orders.",
    },
    {
      question: "Which locations do you supply to?",
      answer:
        "Bulk Bridge supports bulk apparel sourcing and delivery across India. Delivery locations and logistics details are finalized during the quotation stage.",
    },
    {
      question: "How can I contact Bulk Bridge?",
      answer: (
        <>
          <p>You can reach us via:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>
              Email:{" "}
              <a
                href="mailto:info@bulkbridge.co.in"
                className="text-blue-600 hover:underline"
              >
                info@bulkbridge.co.in
              </a>
            </li>
            <li>
              Phone:{" "}
              <a
                href="tel:+919585299988"
                className="text-blue-600 hover:underline"
              >
                +91 95852 99988
              </a>
            </li>
          </ul>
          <p className="mt-2">
            Our team assists with RFQs, quotations, and bulk procurement
            enquiries.
          </p>
        </>
      ),
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 text-lg">
            Answers to common questions about bulk apparel sourcing, RFQs, and
            order processes.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left"
                >
                  <span className="font-semibold text-gray-900 text-lg">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-blue-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 border-t border-gray-100 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
