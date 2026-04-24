"use client";

import { motion } from "framer-motion";
import { Store, UtensilsCrossed, ShoppingBag, Tv2, Scissors } from "lucide-react";
import { CategoryCard } from "./CategoryCard";

const categories = [
  {
    icon: Store,
    title: "Retail",
    description: "Scale your retail business with smart POS tools",
    color: "from-[#ff3228] to-[#ff3228]",
    subcategories: ["Fashion", "Cosmetics", "Footwear", "Gift Shops","Flower Shops"],
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    description: "Faster orders, better dining experience",
    color: "from-[#0a3750] to-[#0a3750]",
    subcategories: ["QSR", "Fine Dine", "Bakery", "Cloud Kitchen","Food Trucks","Bars & Pubs","Pizzaeria"],
  },
  {
    icon: ShoppingBag,
    title: "Grocery",
    description: "Handle bulk inventory with ease",
    color: "from-[#ff3228] to-[#ff3228]",
    subcategories: ["Kirana", "Supermarket", "FMCG", "Vegetables","Hypermarket","Dry Fruits","Fruits & Vegetables"],
  },
  {
    icon: Tv2,
    title: "Electronics",
    description: "Track stock & manage warranties",
    color: "from-[#000000] to-[#ff3228]",
    subcategories: ["Mobiles", "Appliances", "Hardware", "Gaming"],
  },
  {
    icon: Scissors,
    title: "Salon & Spa",
    description: "Appointments & billing in one place",
    color: "from-[#0a3750] to-[#0a3750]",
    subcategories: ["Salon", "Spa", "Gym"],
  },
];

export default function CategoriesGrid() {
  return (
    <div className="container mx-auto px-6 py-16">
      
      {/* Heading */}
      <div className="text-center mb-12">
      </div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          show: {
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
      >
        {categories.map((cat) => (
          <CategoryCard key={cat.title} {...cat} />
        ))}
      </motion.div>
    </div>
  );
}