import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "What are the benefits of self-ordering kiosks for restaurants?",
    answer: "Self-ordering kiosks speed up the ordering process, reduce long queues, and minimize human error. They also free up staff to focus on customer service and improve order accuracy. Additionally, kiosks can increase upselling opportunities by suggesting items, enhancing overall revenue.",
  },
  {
    id: 2,
    question: "How to choose the right kiosk software for my business?",
    answer: "When choosing kiosk software, look for features like user-friendly design, easy integration with your POS system, and the ability to handle your restaurant's specific needs (e.g., menu customization, payment options). Also, ensure the software is secure, scalable, and supported by good customer service.",
  },
  {
    id: 3,
    question: "What are the key features of a self-ordering system?",
    answer: "Key features include a customizable menu display, easy navigation for customers, integrated payment options, order tracking, and real-time syncing with the kitchen and POS systems. Some systems also allow customers to modify their orders and make special requests directly.",
  },
  {
    id: 4,
    question: "How can kiosks improve customer satisfaction?",
    answer: "Kiosks provide a fast, hassle-free ordering experience with no waiting in line. They allow customers to personalize their orders, reduce human errors, and offer upsell options without feeling pressured. A smoother, faster experience leads to happier, more satisfied customers.",
  },
  {
    id: 5,
    question: "How to integrate payment systems with self-ordering kiosks?",
    answer: "To integrate payment systems, the kiosk software should support various payment methods like credit/debit cards, mobile wallets, or cash. The system must be securely linked with your payment gateway and POS system to ensure flawless transactions and real-time updates in your financial records.",
  },
];

const KioskFAQComp = () => {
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

export default KioskFAQComp;
