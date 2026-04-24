import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "What are the benefits of using a POS machine for a small business?",
    answer: "A POS machine helps small businesses streamline sales, track transactions, and manage inventory more efficiently. It reduces human error, speeds up checkout, and provides valuable insights into sales trends. It also integrates with other systems like inventory and accounting, saving time and reducing operational costs",
  },
    {
    id: 2,
    question: "How to choose the right POS machine for my business?",
    answer: "When choosing a POS machine, consider factors like ease of use, integration with other tools (inventory, accounting), payment options supported (credit/debit, mobile wallets), and the specific needs of your business. Look for a system that is scalable, secure, and offers good customer support.",
  },
    {
    id: 3,
    question: "What features should I look for in billing software for businesses?",
    answer: "Look for features like customizable invoices, tax calculation, inventory tracking, and payment processing. The software should integrate easily with your POS system, provide detailed sales reports, and offer customer management tools. Security and ease of use are also critical for smooth operations.",
  },
    {
    id: 4,
    question: "How can a POS system improve inventory management?",
    answer: "A POS system tracks real-time inventory levels as sales are made, reducing the chances of stockouts or overstocking. It can generate automatic reorder alerts when inventory is low and provide reports on product performance, helping you make informed decisions about your stock.",
  },
    {
    id: 5,
    question: "How to use a POS system to improve customer loyalty?",
    answer: "A POS system can store customer data, track purchase history, and offer personalized promotions or discounts based on their preferences. It can also enable loyalty programs, where customers earn points or rewards, encouraging repeat business and promoting long-term relationships.",
  },    
];

const EliteProFAQ = () => {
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

export default EliteProFAQ;
