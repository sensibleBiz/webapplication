import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "What products and services does your company offer?",
    answer:
      "We manufacture POS billing machines and develop POS billing software compatible with Android, iOS, and Windows applications. Additionally, we provide 24/7 onsite support and offer self-ordering kiosk systems for direct customer orders.",
  },
  {
    id: 2,
    question:
      "What operating systems are supported by your POS billing software?",
    answer:
      "Our POS billing software is supported on Android, iOS, and Windows operating systems.",
  },
  {
    id: 3,
    question:
      " Do you provide technical support for your POS billing machines?",
    answer:
      " Yes, we provide 24/7 onsite support for all our POS billing machines.",
  },
  {
    id: 4,
    question: "What is a self-ordering kiosk?",
    answer:
      "A self-ordering kiosk is a system that allows customers to place orders directly through the kiosk without the need for staff assistance.",
  },
  {
    id: 5,
    question: "How can self-ordering kiosks benefit my business?",
    answer:
      "Self-ordering kiosks can reduce wait times, improve order accuracy, and enhance the overall customer experience by allowing customers to place orders at their convenience.",
  },
  {
    id: 6,
    question: " Are your kiosks customizable?",
    answer:
      " Yes, our kiosks can be customized to meet the specific needs of your business, including branding, menu configuration, and payment options.",
  },
  {
    id: 7,
    question: "What kind of support do you offer for your products?",
    answer:
      "We offer 24/7 onsite support to ensure that your POS systems and kiosks are always operational and running smoothly.",
  },
  {
    id: 8,
    question: "How do I request onsite support?",
    answer:
      "You can request onsite support by contacting our customer service team via phone or email. We have dedicated support teams ready to assist you at any time.",
  },
  {
    id: 9,
    question: " Do you offer training for using your POS systems and kiosks?",
    answer:
      "Yes, we provide comprehensive training for your staff to ensure they are proficient in using our POS systems and kiosks.",
  },
  {
    id: 10,
    question: "How can I get in touch with your company for more information?",
    answer:
      "You can contact us through our website, email, or phone. Our customer service team is available to answer any questions and provide additional information about our products and services.",
  },
  {
    id: 11,
    question: "Do you offer demonstrations of your products?",
    answer:
      "Yes, we offer product demonstrations to give you a firsthand look at how our POS systems and kiosks work. Please contact us to schedule a demo.",
  },
  {
    id: 12,
    question: "Can I customize the POS software for my business needs?",
    answer:
      "Yes, our POS software is highly customizable to fit the specific requirements of your business. Our development team can work with you to tailor the software to your needs.",
  },
];

const FAQ = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };
  return (
    <section className="py-16">
      <div className="container mx-auto px-6">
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

export default FAQ;
