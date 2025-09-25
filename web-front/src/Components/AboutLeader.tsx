// components/AboutLeader.tsx
import React from 'react';

const AboutLeader = () => {
  return (
    <section className="bg-[#0C122B] text-white py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-[#00E0FF] mb-6">
          Meet The Leadership Team
        </h2>
        <p className="text-base text-gray-300 mb-12">
          Top industry with proven experience who are hands-on in managing projects
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 justify-center">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-[#1F2A48] h-48 rounded-xl shadow-md flex items-center justify-center text-gray-300 text-sm"
            >
              {/* Placeholder Text */}
              Leader {i + 1}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutLeader;
