import React from "react";
import EliteProFAQ from "./EliteProFAQ";
import Link from "next/link";

const EliteProReadMore = () => {
  return (
    <div className="container mx-auto px-6 py-8">

      {/* ✅ MAIN HEADING */}
      <h1 className="text-3xl font-bold text-center text-[#154275] mb-6">
        POS Machine for Businesses | Smart Billing & POS Solutions
      </h1>

      {/* ✅ INTRO */}
      <p className="text-lg leading-relaxed mb-6">
        Looking for a reliable <strong>POS machine for businesses</strong>? 
        Sensible Connect Solutions Pvt. Ltd. provides advanced POS systems 
        designed to streamline operations, improve customer experience, 
        and drive business growth.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        In today’s competitive market, efficiency and accuracy are essential. 
        Our POS machines are built to support retail stores, restaurants, 
        and service businesses with powerful features like inventory tracking, 
        CRM, and real-time reporting.
      </p>

      {/* ✅ WHY CHOOSE */}
      <h2 className="text-2xl font-semibold text-[#154275] mb-4">
        Why Choose Our POS Machines for Your Business?
      </h2>

      <p className="text-lg leading-relaxed mb-6">
        As trusted <strong>POS machines manufacturers near you</strong>, 
        we deliver high-quality, durable, and scalable POS systems tailored 
        to your business needs.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Fast Transactions:</strong> Speed up billing and reduce checkout time.</li>
        <li><strong>Inventory Management:</strong> Track stock levels and avoid stockouts.</li>
        <li><strong>Customer Management (CRM):</strong> Build loyalty and improve retention.</li>
        <li><strong>Detailed Reports:</strong> Analyze sales trends and performance.</li>
        <li><strong>Flexible Payments:</strong> Accept cash, cards, UPI, and digital wallets.</li>
      </ul>

      {/* ✅ LOCAL SEO */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        POS Machines Suppliers in Pune
      </h3>

      <p className="text-lg leading-relaxed mb-8">
        As reliable <strong>POS machines suppliers in Pune</strong>, we offer 
        personalized support and tailored solutions for local businesses. 
        Our expertise combined with nationwide quality standards ensures 
        you get the best POS system for your requirements.
      </p>

      {/* ✅ BILLING SOFTWARE */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Billing Software for Businesses
      </h3>

      <p className="text-lg leading-relaxed mb-6">
        Our <strong>billing software for businesses</strong> simplifies 
        financial operations and improves accuracy. Key features include:
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Automated Billing:</strong> Generate invoices quickly and reduce errors.</li>
        <li><strong>Price Management:</strong> Update pricing and manage offers easily.</li>
        <li><strong>Tax Compliance:</strong> Ensure accurate tax calculation and reporting.</li>
        <li><strong>Advanced Reports:</strong> Track financial performance in real time.</li>
        <li><strong>User-Friendly Interface:</strong> Easy to use with minimal training.</li>
      </ul>

      {/* ✅ COMMITMENT */}
      <h4 className="text-lg font-semibold text-[#154275] mb-4">
        Our Commitment to Your Business Success
      </h4>

      <p className="text-lg leading-relaxed mb-8">
        We are committed to delivering reliable and scalable POS solutions 
        for businesses of all sizes. Our focus on innovation and customer 
        satisfaction ensures you receive the best support and technology.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        By choosing our POS machine for businesses, you invest in a solution 
        that improves efficiency, enhances customer experience, and drives 
        long-term growth.
      </p>

      {/* ✅ FAQ */}
      <EliteProFAQ />

    </div>
  );
};

export default EliteProReadMore;