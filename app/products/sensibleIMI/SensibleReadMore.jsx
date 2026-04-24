import React from "react";
import SensibleIMIFAQ from "./SensibleIMIFAQ";
import Link from "next/link";

const SensibleReadMore = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-[#154275] mb-6">
        Best POS Machines for General Stores in India | Sensible Connect Solutions Pvt. Ltd.
      </h1>

      {/* Intro */}
      <p className="text-lg leading-relaxed mb-8">
        Looking for a reliable POS machine for general stores in{" "}
        <Link href={"https://www.wikidata.org/wiki/Q668"} className="text-orange-700 underline">
          India
        </Link>? Sensible Connect Solutions provides advanced POS systems designed 
        to streamline operations, improve billing accuracy, and enhance customer experience. 
        In today’s competitive retail environment, a powerful POS system is essential for 
        managing inventory, tracking sales, and growing your business efficiently.
      </p>

      {/* Features */}
      <h2 className="text-2xl font-semibold text-[#154275] mb-4">
        Why Choose Our POS Machines for General Stores?
      </h2>

      <p className="text-lg leading-relaxed mb-4">
        As trusted suppliers of POS machines for general stores in{" "}
        <Link href={"https://www.wikidata.org/wiki/Q1797336"} className="text-orange-700 underline">
          Pune
        </Link>, we offer customized solutions tailored for small and medium retail businesses.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Fast Billing System:</strong> Speed up checkout and reduce waiting time.</li>
        <li><strong>Smart Inventory Management:</strong> Track stock in real-time and avoid stockouts.</li>
        <li><strong>Customer Loyalty Programs:</strong> Increase repeat customers with offers and rewards.</li>
        <li><strong>Sales Reports & Analytics:</strong> Get insights into daily, monthly, and yearly sales.</li>
        <li><strong>Multiple Payment Options:</strong> Accept cash, cards, UPI, and digital wallets.</li>
      </ul>

      {/* Billing Software */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Billing Software for General Stores
      </h3>

      <p className="text-lg leading-relaxed mb-4">
        Our billing software for general stores is designed to simplify invoicing 
        and ensure accuracy in every transaction.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Automated Billing:</strong> Generate invoices instantly with minimal errors.</li>
        <li><strong>Easy Price Updates:</strong> Update product pricing and discounts quickly.</li>
        <li><strong>Tax Compliance:</strong> Automatic GST calculation and reporting.</li>
        <li><strong>Detailed Reports:</strong> Track sales, profit, and inventory performance.</li>
        <li><strong>User-Friendly Interface:</strong> Easy for staff to learn and operate.</li>
      </ul>

      {/* Local SEO */}
      <h4 className="text-lg font-semibold text-[#154275] mb-4">
        POS Machines for General Stores Near Me
      </h4>

      <p className="text-lg leading-relaxed mb-8">
        Searching for POS machines for general stores near me? We provide local 
        support in{" "}
        <Link href={"https://www.wikidata.org/wiki/Q1797336"} className="text-orange-700 underline">
          Pune
        </Link>{" "}
        along with nationwide service. Our expert team ensures smooth installation, 
        training, and ongoing support for your business.
      </p>

      {/* Closing */}
      <h5 className="text-lg font-semibold text-[#154275] mb-4">
        Our Commitment
      </h5>

      <p className="text-lg leading-relaxed mb-4">
        We are committed to delivering reliable and scalable POS solutions for general stores. 
        Our systems are designed to improve efficiency, enhance customer satisfaction, and 
        help your business grow faster.
      </p>

      <SensibleIMIFAQ />
    </div>
  );
};

export default SensibleReadMore;