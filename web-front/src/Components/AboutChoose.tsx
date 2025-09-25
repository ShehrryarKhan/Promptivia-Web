
import React from 'react';

const AboutChoose = () => {
  return (
    <section className="bg-[#101630] text-white py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-8">
          WHY <span className="text-[#00E0FF]">CHOOSE US</span>
        </h2>
        <ul className="text-left text-base space-y-5 text-gray-200 max-w-lg mx-auto leading-relaxed">
          <li>
            <span className="text-[#00E0FF] mr-2">•</span>
            Transform ideas into actionable, impactful solutions.
          </li>
          <li>
            <span className="text-[#00E0FF] mr-2">•</span>
            Combine creativity with technical expertise.
          </li>
          <li>
            <span className="text-[#00E0FF] mr-2">•</span>
            Focus on user-centered, scalable, and reliable products.
          </li>
          <li>
            <span className="text-[#00E0FF] mr-2">•</span>
            Guide you from concept to full execution.
          </li>
          <li>
            <span className="text-[#00E0FF] mr-2">•</span>
            Ensure your vision becomes a solution that truly works.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default AboutChoose;
