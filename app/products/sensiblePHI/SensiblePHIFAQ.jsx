import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "How to efficiently manage perishable goods with a POS system?",
    answer: "A POS system helps manage perishable goods by tracking their shelf life and automatically alerting when items are approaching expiration. The system can update inventory in real-time, helping you monitor stock levels and adjust pricing or promotions to sell these products before they spoil. It can also generate reports to analyze perishable goods' sales trends and perfect stock replenishment.",
  },
  {
    id: 2,
    question: "What are the benefits of integrated weight scale functionality in a grocery POS system?",
    answer: "Integrated weight scale functionality allows the POS system to automatically capture the weight of bulk items (like fruits, vegetables, or meats) and calculate the price in real-time. This reduces manual input errors, speeds up checkout, and improves accuracy in billing. It also allows for better tracking of items by weight, making inventory management easier.",
  },
  {
    id: 3,
    question: "How can POS systems improve customer loyalty in grocery stores?",
    answer: "POS systems can improve customer loyalty by tracking purchasing history and offering personalized discounts or promotions based on past purchases. Integration with loyalty programs lets customers earn points or rewards for their purchases. The system also makes sure a quicker checkout experience, reducing wait times and enhancing customer satisfaction.",
  },
  {
    id: 4,
    question: "What are the key features to look for in grocery store billing software?",
    answer: "Key features of grocery store billing software include multi-product handling (to accommodate different types of goods), barcode scanning, real-time inventory updates, integration with payment gateways (for various payment methods), and detailed reporting for sales and expenses. It should also have support for discounts, promotions, and loyalty programs.",
  },
  {
    id: 5,
    question: "How to optimize inventory management with a POS system in a grocery shop?",
    answer: "A POS system improves inventory management by tracking product movements in real-time, alerting when stock levels are low, and providing automatic reorder suggestions. It can generate reports on product performance and help you identify slow-moving or popular items. With this data, you can fine-tune your stock levels to avoid overstocking or running out of popular items, improving both inventory and cost management.",
  },
  
];
const SensiblePHIFAQ = () => {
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
}

export default SensiblePHIFAQ