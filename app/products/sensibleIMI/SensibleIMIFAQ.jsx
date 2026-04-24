import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "How can a POS system improve inventory accuracy in a general store?",
    answer: "A POS system improves inventory accuracy by automatically updating stock levels in real-time with each sale or return. It eliminates manual tracking errors and provides accurate, up-to-date reports on inventory movement. By integrating with barcode scanners or RFID technology, the POS make sure accurate product tracking, minimizes stock discrepancies, and helps prevent overstocking or stockouts.",
  },
  {
    id: 2,
    question: "What are the benefits of integrating CRM with a POS system for general stores?",
    answer: "Integrating CRM with a POS system allows you to track customer preferences, purchase history, and contact details in one place. This integration enables personalized marketing, targeted promotions, and loyalty programs. It also helps improve customer service by giving your staff quick access to customer data, making interactions more efficient and tailored to individual needs."
  },

  {
    id: 3,
    question: "How to choose a POS machine that suits the needs of a small general store?",
    answer: "When choosing a POS machine for a small general store, focus on simplicity, ease of use, and scalability. The system should support basic functions like sales tracking, inventory management, and multiple payment options. It should also be able to integrate with other tools like accounting software. Look for a solution that is affordable, has a small footprint, and can grow with your business as it expands."
  },
  {
    id: 4,
    question: "What are the essential features of billing software for a general store?",
    answer: "Essential features for billing software in a general store include:Support for multiple payment methods (cash, card, digital wallets).Easy invoice generation and tax calculation.Integration with inventory to update stock levels automatically.Reporting and analytics to track sales and customer trends.Customer management capabilities (loyalty programs, discounts, etc.).Barcode scanning support for quick item entry."
  },
  {
    id: 5,
    question: "How to track sales and customer data using a POS system?",
    answer: "A POS system tracks sales by recording each transaction in real-time and linking it to the corresponding customer (if their details are saved). It can store detailed data on each sale, including items purchased, time of purchase, and payment method. The system can generate sales reports and customer analytics, showing purchase history and preferences, which can be used for targeted marketing or improving customer service.",
  },
];
const SensibleIMIFAQ = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };
  return (
    <section className="py-16">
      <div className="container mx-auto px-1">
        {/* <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">Frequently Asked Questions</h2> */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow ${
                expandedFaq === index ? "bg-slate-200" : ""
              }`}
            >
              <button
                className="flex justify-between items-center w-full px-4 py-4 sm:px-6 text-left"
                onClick={() => toggleFaq(index)}
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
                {expandedFaq === index ? (
                  <ChevronUp className="h-6 w-6 text-gray-500" />
                ) : (
                  <ChevronDown className="h-6 w-6 text-gray-500" />
                )}
              </button>
              {expandedFaq === index && (
                <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SensibleIMIFAQ;
