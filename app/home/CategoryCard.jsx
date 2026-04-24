"use client";

import { motion } from "framer-motion";

export function CategoryCard({ icon: Icon, title, description, color, subcategories }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-20 blur-xl transition duration-300"></div>

      {/* Card */}
      <div className="relative h-full rounded-2xl p-6 bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden">

        {/* Gradient Top Bar */}
        <div className={`h-1 w-full bg-gradient-to-r ${color} absolute top-0 left-0`}></div>

        {/* Icon */}
        <div className={`w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r ${color} text-white mb-4 group-hover:scale-110 transition`}>
          <Icon className="w-6 h-6" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-4">
          {description}
        </p>

        {/* Subcategories as Chips */}
        <div className="flex flex-wrap gap-2 mb-5">
          {subcategories.map((item) => (
            <span
              key={item}
              className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600 group-hover:bg-gray-200 transition"
            >
              {item}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button className={`w-full py-2 rounded-lg text-sm font-medium bg-gradient-to-r ${color} text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300`}>
          Explore Solutions →
        </button>
      </div>
    </motion.div>
  );
}