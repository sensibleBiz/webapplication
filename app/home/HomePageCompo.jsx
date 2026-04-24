'use client';

import React from 'react';
import CountUp from "react-countup";
import Enquiry from "./Enquiry";
import FAQ from "./FAQ";
import CategoriesGrid from './CategoriesGrid';
import Link from 'next/link';
import SponsparScroller from './SponsparScroller';

// ✅ SWIPER
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

// ✅ ANIMATION
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const imageAnim = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const HomePageCompo = () => {

  const slides = [
    {
      title: "Best POS System Manufacturers in India & Pune",
      subtitle: "Smart POS Billing Software for Retail & Restaurants",
      desc: "Looking for reliable POS system manufacturers in India or POS billing software in Pune? We provide advanced cloud-based POS software to streamline billing, manage inventory, and improve customer experience.",
      img: "/image/home/softwareOne.png",
      isH1: true
    },
    {
      title: "Easy 2-Click POS Billing",
      subtitle: "Fast & Accurate Transactions",
      desc: "Our POS billing software ensures fast, error-free transactions for retail stores and restaurants, reducing wait time and improving customer satisfaction.",
      img: "/image/home/softwareTwo.png",
    },
    {
      title: "Real-Time Inventory Management",
      subtitle: "Stay in Control of Your Stock",
      desc: "Monitor stock levels in real-time, reduce wastage, and avoid stockouts with smart inventory tracking and supplier management.",
      img: "/image/home/softwareThree.png",
    },
    {
      title: "Business Reports Anytime",
      subtitle: "Access Reports on Mobile",
      desc: "Track sales, monitor performance, and make data-driven decisions anytime with real-time POS analytics.",
      img: "/image/home/softwareFour.png",
    },
  ];

  return (
    <div>

      {/* ✅ HERO SLIDER */}
      <div className="bg-[#F0F5FB]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          autoplay={{
            delay: 1000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          pagination={{ clickable: true }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="transform-gpu will-change-transform px-[10%] max-[640px]:px-[5%] py-12 md:py-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                  {/* LEFT CONTENT */}
                  <motion.div
                    initial="hidden"
                    animate="show"
                    variants={fadeUp}
                    key={index} // 🔥 re-trigger animation on slide change
                  >
                    <div className="space-y-6">

                      {/* SEO H1 */}
                      {slide.isH1 ? (
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
                          {slide.title}
                          <span className="block mt-2 text-3xl">
                            {slide.subtitle}
                          </span>
                        </h1>
                      ) : (
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                          {slide.title}
                          <span className="block mt-2 text-3xl">
                            {slide.subtitle}
                          </span>
                        </h2>
                      )}

                      <p className="text-lg text-slate-600 max-w-xl">
                        {slide.desc}
                      </p>

                      <div className="mt-5">
                        <Link href={"/home#enquiry"}>
                          <button className="bg-[#154275] hover:bg-[#3272bb] text-white px-12 py-2 rounded-xl transition-all duration-300">
                            Book Free Demo
                          </button>
                        </Link>
                      </div>

                    </div>
                  </motion.div>

                  {/* RIGHT IMAGE */}
                  <div className="flex justify-center">
                    <motion.img
                      src={slide.img}
                      alt={slide.title}
                      loading="lazy"
                      className="h-[300px] md:h-[450px] object-contain"
                      initial="hidden"
                      animate="show"
                      variants={imageAnim}
                      key={slide.img}
                    />
                  </div>

                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ✅ CATEGORIES */}
      <div className="bg-[#ffffff] py-4 px-[10%] max-[640px]:px-[0%]">
        <h2 className="mt-10 k2d-bold text-center text-2xl lg:text-3xl font-semibold pb-5">
          Categories where our POS fits your business
        </h2>
         <p className="text-gray-500 mt-2 text-center">
                  Choose your industry and explore tailored POS solutions
                </p>
        <CategoriesGrid />
      </div>

      {/* ✅ COUNTER */}
     {/* ✅ COUNTER - MODERN UI */}
<div className="relative w-full py-20">

  {/* Background Image */}
  <div className="absolute inset-0 bg-cover bg-center bg-fixed" />

  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-[#000000]" />

  <div className="relative container mx-auto px-6">

    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.2 }
        }
      }}
      className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"
    >

      {/* CARD 1 */}
      <motion.div
        variants={fadeUp}
        whileHover={{ y: -6, scale: 1.02 }}
        className="rounded-2xl p-6 bg-white/10 backdrop-blur-lg border border-white/10 shadow-lg"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          <CountUp end={10000} duration={3} suffix="+" enableScrollSpy />
        </h2>
        <p className="mt-2 text-gray-300">Happy Customers</p>
      </motion.div>

      {/* CARD 2 */}
      <motion.div
        variants={fadeUp}
        whileHover={{ y: -6, scale: 1.02 }}
        className="rounded-2xl p-6 bg-white/10 backdrop-blur-lg border border-white/10 shadow-lg"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          <CountUp end={400000} duration={3} suffix="+" enableScrollSpy />
        </h2>
        <p className="mt-2 text-gray-300">Bills Processed Daily</p>
      </motion.div>

      {/* CARD 3 */}
      <motion.div
        variants={fadeUp}
        whileHover={{ y: -6, scale: 1.02 }}
        className="rounded-2xl p-6 bg-white/10 backdrop-blur-lg border border-white/10 shadow-lg"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-white">
          <CountUp end={4.3} duration={3} decimals={1} suffix="+" enableScrollSpy />
        </h2>
        <p className="mt-2 text-gray-300">Google Rating</p>
      </motion.div>

    </motion.div>

  </div>
</div>

      {/* ✅ CLIENTS */}
      <section className="mt-16 mb-16">
        <h2 className="text-center text-xl lg:text-3xl font-semibold pb-5">
          Our Prestigious Clients
        </h2>
        <div className="max-w-[1024px] m-auto">
          <SponsparScroller />
        </div>
      </section>

      {/* ✅ FAQ */}
      <section className="mt-16 mb-16">
        <h2 className="text-center text-xl lg:text-3xl font-semibold pb-5">
          Frequently Asked Questions (FAQ)
        </h2>
        <div className="max-w-[1024px] m-auto">
          <FAQ />
        </div>
      </section>

      {/* ✅ ENQUIRY */}
      <div id="enquiry">
        <Enquiry />
      </div>

    </div>
  );
};

export default HomePageCompo;