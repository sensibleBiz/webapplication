import React from "react";
import KioskFAQComp from "./KioskFAQComp";
import Link from "next/link";

const KioskReadMore = () => {
  return (
    <div className="container mx-auto px-6 py-8">

      {/* ✅ MAIN HEADING */}
      <h1 className="text-3xl font-bold text-center text-[#154275] mb-6">
        Kiosk Software for Self Ordering System | Fast Billing & Orders
      </h1>

      {/* ✅ INTRO */}
      <p className="text-lg leading-relaxed mb-6">
        Looking for advanced <strong>kiosk software for self ordering system</strong>? 
        Our solution helps restaurants and businesses deliver faster service, 
        improve accuracy, and enhance customer experience. In today’s fast-paced 
        environment, automation is key to staying competitive.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        By enabling customers to place orders independently, our self ordering 
        system reduces wait times, eliminates human errors, and improves 
        operational efficiency. With a user-friendly interface, integrated 
        payments, and real-time order tracking, our kiosk software transforms 
        traditional ordering into a modern digital experience.
      </p>

      {/* ✅ WHY CHOOSE */}
      <h2 className="text-2xl font-semibold text-[#154275] mb-4">
        Why Choose Our Kiosk Software for Self Ordering System?
      </h2>

      <p className="text-lg leading-relaxed mb-6">
        As trusted <strong>kiosk manufacturers in Pune</strong> and leading{" "}
        <strong>kiosk manufacturers in India</strong>, we provide complete 
        solutions combining high-quality hardware with powerful software.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>User-Friendly Interface:</strong> Easy navigation for all customers.</li>
        <li><strong>Customizable Menus:</strong> Adapt menus to your brand and offerings.</li>
        <li><strong>Integrated Payments:</strong> Accept cards, UPI, wallets, and more.</li>
        <li><strong>Real-Time Order Tracking:</strong> Track orders with accurate timing.</li>
        <li><strong>Analytics & Reports:</strong> Understand customer behavior and sales trends.</li>
      </ul>

      {/* ✅ SELF ORDERING SECTION */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Self Ordering System for Better Efficiency
      </h3>

      <p className="text-lg leading-relaxed mb-6">
        Our <strong>self ordering system</strong> is designed to streamline 
        operations and improve customer satisfaction. By automating order 
        placement, businesses can:
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Reduce Wait Time:</strong> Faster service and shorter queues.</li>
        <li><strong>Improve Accuracy:</strong> No manual order errors.</li>
        <li><strong>Enhance Engagement:</strong> Interactive and modern UI.</li>
        <li><strong>Increase Sales:</strong> Smart upselling and cross-selling.</li>
      </ul>

      {/* ✅ RESTAURANT SECTION */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Kiosk for Restaurants
      </h3>

      <p className="text-lg leading-relaxed mb-8">
        Our kiosk for restaurants is built specifically for the food industry. 
        With features like menu customization, order modifiers, and kitchen 
        display integration, our system helps restaurants operate efficiently 
        while delivering a seamless dining experience.
      </p>

      {/* ✅ COMMITMENT */}
      <h4 className="text-lg font-semibold text-[#154275] mb-4">
        Our Commitment to Innovation
      </h4>

      <p className="text-lg leading-relaxed mb-8">
        We are committed to delivering innovative kiosk solutions tailored to 
        modern business needs. Our focus on quality, reliability, and customer 
        support ensures that your business gets the best performance and long-term value.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        By choosing our <strong>kiosk software for self ordering system</strong>, 
        you invest in a solution that improves efficiency, enhances customer 
        experience, and drives business growth.
      </p>

      {/* ✅ FAQ */}
      <KioskFAQComp />

    </div>
  );
};

export default KioskReadMore;