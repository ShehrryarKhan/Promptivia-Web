'use client';

import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Product = () => {
  const slidesCount = 3; // number of slides

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slidesCount);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slidesCount - 1 : prev - 1));
  };

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#150044] to-[#001f3f] flex items-center justify-center px-6 py-20 text-white relative overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-16 relative">

        {/* SCROLL Vertical Indicator */}
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 hidden md:flex flex-col items-center space-y-2 z-10">
          <div className="text-xs tracking-widest text-gray-400 flex flex-col items-center justify-center leading-3">
            {'SCROLL'.split('').map((letter, index) => (
              <span key={index}>{letter}</span>
            ))}
          </div>

          <div className="flex flex-col items-center mt-2">
            <div className="w-px h-24 bg-[#00ffff]" />
            <div className="mt-1 animate-bounce">
              <svg
                className="w-4 h-4 text-[#00ffff]"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Left Content */}
        <div className="flex-1 md:ml-24 md:pl-16 z-10">
          <div className="text-sm text-sky-300 mb-2">
            Services &gt; Data Solutions
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Data Strategy & <br className="hidden md:block" /> Intelligence Solutions
          </h1>

          <h2 className="text-md md:text-lg font-semibold text-white mb-6">
            Transforming Businesses with Intelligence Data Solutions
          </h2>

          <p className="text-sm text-gray-300 mb-6 max-w-xl">
            At Promptivia, we transform data into intelligence with pipelines and analytics that empower decisions, reveal insights, and fuel growth.
          </p>

          <ul className="list-disc list-inside text-sm space-y-2 text-white">
            <li className="text-[#00e6e6]">End-to-end data lifecycle management & governance</li>
            <li className="text-[#00e6e6]">Scalable pipelines for structured & unstructured data</li>
            <li className="text-[#00e6e6]">Advanced analytics & visualization for smarter decisions</li>
            <li className="text-[#00e6e6]">AI-powered insights to predict & optimize outcomes</li>
          </ul>

          <div className="mt-8">
            <button className="bg-white text-[#4b0082] font-semibold px-6 py-3 rounded-lg text-sm shadow-lg border-2 border-transparent hover:border-[#d48aff] transition-all">
              <span className="bg-gradient-to-r from-sky-400 to-purple-500 text-transparent bg-clip-text">
                Request a Consultation
              </span>
            </button>
          </div>
        </div>

        {/* Right Content (Empty Box with arrow controls) */}
        <div className="flex-1 flex flex-col items-center justify-center z-10">
          <div className="w-72 h-72 bg-gray-200 rounded-md mb-6" />

          <div className="flex items-center space-x-6">
            <button onClick={handlePrev} className="text-[#00ffff] hover:text-white transition">
              <FaArrowLeft />
            </button>

            {/* Dots indicating current slide */}
            <div className="flex items-center space-x-2">
              {[...Array(slidesCount)].map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full ${i === currentIndex ? 'bg-[#00ffff]' : 'bg-gray-500'}`}
                />
              ))}
            </div>

            <button onClick={handleNext} className="text-[#00ffff] hover:text-white transition">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
