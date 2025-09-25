import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

const DigitalInsight: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const headings = [
    "AI Automation Trends",
    "App Development Best Practices",
    "Branding in the Digital Era",
    "SaaS Growth Strategies",
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start text-white px-6 py-12 bg-[#0f172a]">
      {/* Main Heading */}
      <h1 className="text-5xl font-extrabold text-center mb-8">
        Digital Insights
      </h1>

      {/* Headings Row */}
      <div className="flex items-center justify-center gap-12 relative pb-4 border-b-4 border-white font-bold text-lg cursor-pointer">
        {headings.map((heading, index) => (
          <span
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`transition-colors duration-300 ${
              activeIndex === index ? "text-sky-400" : "text-white"
            } hover:text-sky-400`}
          >
            {heading}
          </span>
        ))}
      </div>

      {/* Big Container */}
      <div className="relative w-full max-w-6xl mt-12">
        {/* Top Div with 3 Boxes */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="h-40 bg-white rounded-2xl shadow-md"></div>
          <div className="h-40 bg-white rounded-2xl shadow-md"></div>
          <div className="h-40 bg-white rounded-2xl shadow-md"></div>
        </div>

        {/* Bottom Div with 3 Boxes */}
        <div className="grid grid-cols-3 gap-6">
          <div className="h-40 bg-white rounded-2xl shadow-md"></div>
          <div className="h-40 bg-white rounded-2xl shadow-md"></div>
          <div className="h-40 bg-white rounded-2xl shadow-md"></div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="flex items-center justify-center gap-6 mt-10">
        <div className="flex gap-4">
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              onClick={() => setActiveIndex(num - 1)}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition ${
                activeIndex === num - 1
                  ? "bg-sky-400 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              {num}
            </button>
          ))}
        </div>
        <button className="w-10 h-10 rounded-full bg-sky-400 text-white flex items-center justify-center shadow-lg hover:bg-sky-500">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default DigitalInsight;
