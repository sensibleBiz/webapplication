import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "How can a POS system help manage perishable inventory in a vegetable shop?",
    answer:"A POS system helps manage perishable inventory by tracking the shelf life of each item and alerting you when products are nearing their expiration. It updates inventory in real-time as items are sold, ensuring accurate stock levels. By generating reports on sales trends, you can identify which vegetables sell quickly and which ones need promotional offers before they spoil, reducing waste.",
  },
  {
    id: 2,
    question: "What are the key features of a good billing software for vegetable shops?",
    answer:"Good billing software for vegetable shops should include:Inventory tracking for perishable items with automatic updates.Barcode scanning for quick item identification and pricing.Price flexibility to adjust prices based on weight, promotions, or market rates.Customer management to track purchases and offer loyalty rewards.Sales reports and analytics to help with stock planning and pricing strategies.Tax calculation to makes sure compliance with local tax regulations.",
  },
  {
    id: 3,
    question: "How to integrate a weight scale with a POS system?",
    answer:"To integrate a weight scale with a POS system, the scale must be compatible with the POS software, often through a USB or Bluetooth connection. When a customer selects a product, the scale automatically records the weight and sends this information to the POS system, which calculates the price based on weight and updates the total. This integration reduces human errors, speeds up transactions, and makes sure accurate billing.",
  },
  {
    id: 4,
    question: "How to manage fluctuating prices with a POS system?",
    answer:"A POS system can manage fluctuating prices by allowing you to update prices in real-time, either manually or automatically based on external factors (like market rates). For instance, if vegetable prices fluctuate daily, the system can quickly reflect these changes across all affected items. Some POS systems can also schedule price updates or offer promotional discounts to help manage pricing during certain times of the day or season.",
  },
  {
    id: 5,
    question: "How can a POS system improve customer loyalty in a vegetable shop?",
    answer:"A POS system improves customer loyalty by tracking purchase history and offering personalized promotions based on past buying behavior. It can also integrate with a loyalty program where customers earn points or discounts for regular purchases. Additionally, quick and accurate checkout times improve the shopping experience, encouraging repeat visits. You can also use the system to send follow-up emails or reminders about discounts on frequently purchased items.",
  },
];

const SensibleTRpFAQ = () => {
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
  )
}

export default SensibleTRpFAQ