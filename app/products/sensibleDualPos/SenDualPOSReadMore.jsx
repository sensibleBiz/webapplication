import React from "react";
import DualPosFAQ from "./DualPosFAQ";
import Link from "next/link";

const SenDualPOSReadMore = () => {
  return (
    <div className="container mx-auto px-6 py-8">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-center text-[#154275] mb-6">
        Best POS System for Food Malls in India | Sensible Connect Solutions Pvt. Ltd.
      </h1>

      {/* Intro */}
      <p className="text-lg leading-relaxed mb-8">
        Looking for a powerful POS system for food malls in{" "}
        <Link href={"https://www.wikidata.org/wiki/Q668"} className="text-orange-700 underline">
          India
        </Link>? Food malls operate in a fast-paced environment where managing multiple vendors,
        high order volumes, and seamless billing is critical. Our advanced POS solutions are
        designed to streamline operations, improve customer experience, and increase revenue.
        <br /><br />
        With features like multi-vendor integration, kiosk ordering, online delivery support,
        and real-time reporting, our POS systems help food malls operate efficiently while
        delivering a modern dining experience.
      </p>

      {/* Features */}
      <h2 className="text-2xl font-semibold text-[#154275] mb-4">
        Why Choose Our POS System for Food Malls?
      </h2>

      <p className="text-lg leading-relaxed mb-4">
        As trusted providers of POS systems for food malls in{" "}
        <Link href={"https://www.wikidata.org/wiki/Q1797336"} className="text-orange-700 underline">
          Pune
        </Link>, we offer solutions tailored specifically for food courts and multi-vendor setups.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Multi-Vendor Management:</strong> Centralized billing and order handling for all vendors.</li>
        <li><strong>Kiosk Integration:</strong> Enable self-ordering to reduce queues and improve speed.</li>
        <li><strong>Online Ordering & Delivery:</strong> Integrate with online platforms to increase sales.</li>
        <li><strong>Real-Time Inventory Tracking:</strong> Monitor stock across all vendors efficiently.</li>
        <li><strong>Advanced Analytics:</strong> Track sales, vendor performance, and customer trends.</li>
      </ul>

      {/* Billing */}
      <h3 className="text-xl font-semibold text-[#154275] mb-4">
        Billing Software for Food Malls
      </h3>

      <p className="text-lg leading-relaxed mb-4">
        Our billing software for food malls ensures accurate, fast, and centralized billing across
        multiple vendors.
      </p>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li><strong>Centralized Billing:</strong> Manage all vendor transactions in one system.</li>
        <li><strong>Automated Revenue Sharing:</strong> Easily calculate commissions and payouts.</li>
        <li><strong>Payment Gateway Integration:</strong> Accept cards, UPI, wallets, and more.</li>
        <li><strong>Tax & Sales Reports:</strong> Generate GST-compliant reports instantly.</li>
      </ul>

      {/* Local SEO */}
      <h4 className="text-lg font-semibold text-[#154275] mb-4">
        POS System for Food Mall Near Me
      </h4>

      <p className="text-lg leading-relaxed mb-8">
        Searching for a POS system for food mall near me? We provide reliable local support in{" "}
        <Link href={"https://www.wikidata.org/wiki/Q1797336"} className="text-orange-700 underline">
          Pune
        </Link>{" "}
        along with nationwide service across{" "}
        <Link href={"https://www.wikidata.org/wiki/Q668"} className="text-orange-700 underline">
          India
        </Link>. Our team ensures smooth installation, training, and ongoing technical support.
      </p>

      {/* Services */}
      <h5 className="text-lg font-semibold text-[#154275] mb-4">
        Our Services
      </h5>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li>POS System Installation & Setup</li>
        <li>Software Customization & Integration</li>
        <li>Vendor Training & Support</li>
        <li>Maintenance & Troubleshooting</li>
        <li>Cloud-Based Reporting</li>
      </ul>

      {/* Closing */}
      <h6 className="text-lg font-semibold text-[#154275] mb-4">
        Our Commitment
      </h6>

      <p className="text-lg leading-relaxed mb-4">
        We are committed to delivering scalable and reliable POS solutions for food malls.
        Our systems help streamline operations, improve vendor coordination, enhance customer
        satisfaction, and drive revenue growth.
      </p>

      <DualPosFAQ />
    </div>
  );
};

export default SenDualPOSReadMore;