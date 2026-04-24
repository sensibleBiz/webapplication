import React from "react";
import SensibleTenFAQ from "./SensibleTenFAQ";
import Link from "next/link";

const SensibleTenReadMore = () => {
  return (
    <div className="container mx-auto px-6 py-8">

      {/* ✅ MAIN HEADING */}
      <h1 className="text-3xl font-bold text-center text-[#154275] mb-6">
        POS Machine for Restaurants | Sensible Connect Solutions Pvt. Ltd.
      </h1>

      {/* ✅ INTRO */}
      <p className="text-lg leading-relaxed mb-8">
        Looking for a reliable <strong>POS machine for restaurants</strong>? 
        At Sensible Connect Solutions Pvt. Ltd., we provide advanced POS systems 
        designed to streamline restaurant operations, improve customer experience, 
        and boost profitability. In the fast-paced restaurant industry, speed, 
        accuracy, and efficiency are critical—and our POS solutions deliver exactly that.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        Our systems are built to handle high transaction volumes, multiple order types, 
        and complex workflows. From table management to kitchen integration, 
        our POS machines empower restaurant owners to run their business smoothly and efficiently.
      </p>

      {/* ✅ WHY CHOOSE */}
      <h2 className="text-2xl font-semibold text-[#154275] mb-4">
        Why Choose Our POS Machine for Restaurants?
      </h2>

      <p className="text-lg leading-relaxed mb-6">
        As trusted <strong>POS machine manufacturers in Pune</strong> and leading 
        <strong> POS machine manufacturers in India</strong>, we offer durable, 
        scalable, and high-performance POS systems tailored for restaurants of all sizes.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Efficient Order Management:</strong> Fast and accurate order processing with seamless kitchen communication.</li>
        <li><strong>Table Management:</strong> Manage seating, reservations, and table status in real-time.</li>
        <li><strong>Order Customization:</strong> Easily handle special requests and dietary preferences.</li>
        <li><strong>Kitchen Display Integration:</strong> Reduce errors and improve kitchen efficiency.</li>
        <li><strong>Detailed Sales Reports:</strong> Gain insights into sales trends and customer behavior.</li>
      </ul>

      {/* ✅ LOCAL SEO */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Restaurant Billing Software Near Me
      </h3>

      <p className="text-lg leading-relaxed mb-8">
        Searching for <strong>restaurant billing software near me</strong>? 
        We provide reliable local support across{" "}
        <Link href={"https://www.wikidata.org/wiki/Q1797336"} className="text-orange-700 underline">
          Pune
        </Link>{" "}
        and across{" "}
        <Link href={"https://www.wikidata.org/wiki/Q668"} className="text-orange-700 underline">
          India
        </Link>.
        Our strong service network ensures quick installation, training, 
        and ongoing support whenever you need it.
      </p>

      {/* ✅ SOFTWARE SECTION */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Restaurant Billing Software Features
      </h3>

      <p className="text-lg leading-relaxed mb-6">
        Our <strong>restaurant billing software</strong> is designed to simplify operations 
        and improve billing accuracy. Key features include:
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Automated Billing:</strong> Reduce manual errors and save time.</li>
        <li><strong>Split Billing:</strong> Easily divide bills for groups.</li>
        <li><strong>Tip Management:</strong> Track and manage tips efficiently.</li>
        <li><strong>Inventory Tracking:</strong> Monitor stock levels in real-time.</li>
        <li><strong>Online Ordering Integration:</strong> Seamless integration with delivery platforms.</li>
      </ul>

      {/* ✅ FINAL SECTION */}
      <h4 className="text-lg font-semibold text-[#154275] mb-4">
        Our Commitment to Your Restaurant’s Success
      </h4>

      <p className="text-lg leading-relaxed mb-8">
        We are experienced developers of restaurant POS and billing software, 
        committed to delivering reliable and scalable solutions. Our focus on 
        innovation and customer satisfaction ensures your restaurant stays ahead 
        in a competitive market.
      </p>

      <p className="text-lg leading-relaxed mb-8">
        By choosing our POS machine for restaurants, you invest in a system that 
        improves efficiency, enhances customer experience, and drives long-term growth.
      </p>

      {/* ✅ FAQ */}
      <SensibleTenFAQ />

    </div>
  );
};

export default SensibleTenReadMore;