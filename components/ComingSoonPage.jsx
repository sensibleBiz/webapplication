'use client';

import { useEffect, useState } from "react";

export default function ComingSoon() {
  const [loading, setloading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setloading(false)
    }, 3000);
  }, [])
  

  if (loading) {
    return (
      <div class="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 animate-pulse">
        <div class="max-w-3xl w-full bg-gray-200 rounded-2xl p-8 md:p-12 shadow-xl border border-gray-400 text-center">
          <div class="mb-8">
            <div class="h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-6"></div>
            <div class="h-6 w-1/2 bg-gray-300 rounded-full mx-auto mb-4"></div>
            <div class="h-6 w-3/4 bg-gray-300 rounded-full mx-auto"></div>
          </div>

          <div class="w-full max-w-xs mx-auto mb-8">
            <div class="h-2 w-full rounded-full overflow-hidden">
              <div class="h-full bg-gray-200 w-3/4 rounded-full"></div>
            </div>
            <div class="h-3 w-1/4 bg-gray-300 rounded mx-auto mt-2"></div>
          </div>

          <div class="h-3 w-1/3 bg-gray-300 rounded mx-auto mt-12"></div>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-12 shadow-xl border border-white/20 text-center">
        <div className="mb-8">
          <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-white"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Coming Soon
          </h1>
          <p className="text-xl text-white/80 max-w-lg mx-auto">
            We are working hard to bring you something amazing. Our new site is
            under construction.
          </p>
        </div>

        <div className="w-full max-w-xs mx-auto mb-8">
          <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white w-3/4 rounded-full"></div>
          </div>
          <p className="text-white/60 text-sm mt-2">75% Complete</p>
        </div>

        <p className="text-white/60 mt-12 text-sm">
          © {new Date().getFullYear()}Sensible Connect Solution Pvt Ltd All
          rights reserved.
        </p>
      </div>
    </div>
  );
}
