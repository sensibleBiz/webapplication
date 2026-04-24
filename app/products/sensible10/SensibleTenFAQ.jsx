import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question:
      "How can a POS system improve kitchen efficiency in a restaurant’s?",
    answer:
      "A POS system can smooth kitchen operations by sending orders directly from the front desk to the kitchen, reducing human error and wait times. It helps prioritize orders, tracks cooking times, and improves communication, allowing the kitchen staff to work more efficiently and serve customers faster.",
  },
  {
    id: 2,
    question:
      "What are the benefits of table management features in a restaurant’s POS system?",
    answer:
      "Table management features help improves seating, manage reservations, and track table status in real-time. This leads to better customer flow, minimizes wait times, and maximizes the use of available seating, enhancing the overall dining experience.",
  },
  {
    id: 3,
    question:
      "How to choose the right restaurant billing software for my business?",
    answer:
      "To choose the right billing software, consider factors like ease of use, integration with other tools, ability to handle high volumes of transactions, security features, and customer support. Make sure the software is customizable to fit your restaurants specific needs and budget.",
  },
  {
    id: 4,
    question: "How can a POS system improve customer service in a restaurant’s?",
    answer:
      "A POS system speeds up order processing, minimizes errors, and provides real-time updates, which results in faster and more accurate service. It also helps staff personalize customer interactions, track preferences, and provide a smoother overall experience, leading to higher customer satisfaction.",
  },
  {
    id: 5,
    question: "How to use a POS system to track inventory in a restaurant’s?",
    answer:
      "A POS system can automatically update inventory levels in real-time as orders are placed. It tracks ingredient usage, generates reports on stock levels, and alerts you when supplies are low, helping you maintain optimal inventory and reduce waste.",
  },
];

const SensibleTenFAQ = () => {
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

export default SensibleTenFAQ;
