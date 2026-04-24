import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "How to implement license plate recognition in a parking lot?",
    answer: "To implement license plate recognition (LPR) in a parking lot, you need specialized cameras installed at entry and exit points. These cameras capture images of vehicle plates, which are processed by LPR software that converts the images into readable text. The software then compares the license plate data with your parking system to grant or deny access and track the vehicle's time in the lot. Integration with payment and billing systems can also automate the exit process.",
  },
  {
    id: 2,
    question: "What are the benefits of using a mobile app for parking?",
    answer: "A mobile app for parking makes it easy for customers to find, reserve, and pay for parking spaces directly from their smartphones. It reduces the need for cash payments and long queues, offering convenience and real-time availability updates. Customers can also extend their parking time remotely, and businesses can gather valuable data on user behavior to improves parking management.",
  },
  {
    id: 3,
    question: "How to improve parking lot revenue with automated billing?",
    answer: "Automated billing improves revenue by streamlining payment processes and reducing the chance of errors or fraud. With automated systems, customers can pay via mobile apps, kiosks, or online, offering different pricing models (e.g., hourly, daily, subscription-based). Automated systems also reduce the need for staff, lower operational costs, and increase efficiency, ultimately boosting profits.",
  },
  {
    id: 4,
    question: "What features should a parking bill software have?",
    answer: "Parking bill software should have features like integration with payment gateways (credit/debit cards, mobile wallets), real-time pricing updates, detailed transaction logs, automatic invoicing, and tax calculation. It should also be able to handle different payment models (e.g., hourly, monthly, subscription), and provide reports for financial tracking. Additionally, compatibility with license plate recognition and parking management systems improves its functionality.",
  },
  {
    id: 5,
    question: "How to reduce parking lot congestion with technology?",   
    answer: "Technology can reduce parking congestion by using real-time data to guide drivers to available spots via apps or digital signage. Automated systems that track space occupancy and allow pre-booking or reservations can also prevent overcrowding. License plate recognition and mobile payments help speed up entry and exit, while dynamic pricing can encourage drivers to park in less crowded areas.",
  },
      
];

const ParkingFAQ = () => {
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

export default ParkingFAQ