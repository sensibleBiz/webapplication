import React, { useState } from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "How to manage multiple vendors with a POS system in a food mall?",
    answer:"A POS system helps manage multiple vendors in a food mall by allowing each vendor to have their own interface, inventory tracking, and sales reporting while being integrated into one central system. You can track sales per vendor, handle multiple payment options, and generate separate invoices. The system can also provide consolidated reports for the entire mall, making it easier to manage finances and inventory across all vendors.",
  },
  {
    id: 2,
    question: "What are the benefits of integrating online ordering with a food mall POS system?",
    answer:"Integrating online ordering with a POS system smooth operations by syncing in-store and online orders in real-time. This eliminates manual data entry, reduces errors, and speeds up order fulfillment. It provides a unified view of inventory, so stock levels are automatically updated when an online order is placed. Additionally, it enables a better customer experience by offering convenience, expanding your reach, and increasing overall sales.",
  },
  {
    id: 3,
    question: "How to improve customer flow in a food mall with a POS system?",
    answer:"A POS system can improve customer flow by speeding up the checkout process, reducing wait times at counters, and offering multiple payment options (e.g. mobile wallets, contactless payments). It can also perfect seating arrangements in food courts through integrated table management systems, allowing customers to find available seats easily. Real-time tracking of orders and customer preferences can help anticipate demand and smooth service.",
  },
  {
    id: 4,
    question: "How does a kiosk system increase sales in a food mall?",
    answer:"A kiosk system increases sales in a food mall by allowing customers to place orders quickly without waiting in long lines, improving the overall customer experience. Kiosks can suggest upsells and promote special offers, encouraging customers to add more items to their cart. By reducing reliance on human staff, kiosks can operate 24/7, increase order volume, and reduce labor costs. The self-ordering feature also speeds up transactions, allowing more customers to be served in less time.",
  },
  {
    id: 5,
    question: "What are the key features of a billing software for food malls?",
    answer:"Key features of billing software for food malls include: - Multi-vendor support to handle transactions for different food stalls or restaurants.Real-time inventory management to track stock levels across all vendors.Order tracking and reporting for both online and in-person orders.Flexible payment options, including split payments, mobile wallets, and credit cards. Discounts and promotions management to handle mall-wide deals or vendor-specific offers. Tax compliance and invoicing for accurate billing and regulatory requirements. Customer loyalty programs integration for repeat business incentives.",
  },
  
];
const DualPosFAQ = () => {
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

export default DualPosFAQ