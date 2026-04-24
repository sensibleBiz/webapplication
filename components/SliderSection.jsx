'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import Link from 'next/link';

const HeroSlider = () => {
  const slides = [
    {
      title: "Best POS System Manufacturers in India & Pune",
      subtitle: "Smart POS Billing Software for Retail & Restaurants",
      desc: "Advanced cloud-based POS software to streamline billing, manage inventory, and improve customer experience.",
      img: "/image/home/softwareOne.png",
    },
    {
      title: "Easy 2-Click POS Billing",
      subtitle: "Fast & Accurate Transactions",
      desc: "Reduce billing time and eliminate errors with our lightning-fast POS system.",
      img: "/image/home/softwareTwo.png",
    },
    {
      title: "Real-Time Inventory Management",
      subtitle: "Stay in Control of Stock",
      desc: "Track inventory, avoid stockouts, and manage suppliers efficiently.",
      img: "/image/home/softwareThree.png",
    },
    {
      title: "Business Reports Anytime",
      subtitle: "Access Reports on Mobile",
      desc: "Get real-time analytics and insights anywhere, anytime.",
      img: "/image/home/softwareFour.png",
    },
  ];

  return (
    <div className="bg-[#F0F5FB]">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000 }}
        loop={true}
        pagination={{ clickable: true }}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="px-[10%] max-[640px]:px-[5%] py-12 md:py-24">
              <div className="grid md:grid-cols-2 gap-10 items-center">

                {/* LEFT */}
                <div className="space-y-6">
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                    {slide.title}
                    <span className="block mt-2 text-2xl md:text-3xl">
                      {slide.subtitle}
                    </span>
                  </h2>

                  <p className="text-lg text-slate-600">
                    {slide.desc}
                  </p>

                  <Link href="/home#enquiry">
                    <button className="bg-[#154275] hover:bg-[#3272bb] text-white px-10 py-2 rounded-xl">
                      Book Free Demo
                    </button>
                  </Link>
                </div>

                {/* RIGHT */}
                <div className="flex justify-center">
                  <img
                    src={slide.img}
                    className="h-[300px] md:h-[450px] object-contain"
                    alt={slide.title}
                  />
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;