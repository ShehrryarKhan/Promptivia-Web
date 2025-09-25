
import React from 'react';

const AboutHero = () => {
  return (
    <section className="bg-[#101630] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-4 md:gap-10">
        {/* Left: Heading and Paragraph */}
        <div className="text-left space-y-4 md:space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            We Build Digital <br /> Experiences That Matter
          </h1>
          <p className="text-gray-300 text-base md:text-lg max-w-md">
            Lost in ideas? We shape them into solutions that make an impact.
          </p>
        </div>

        {/* Right: PNG Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/AboutrightImg.png"
            alt="About illustration"
            className="w-60 h-60 md:w-72 md:h-72 object-contain"
          />
        </div>
      </div>

      {/* "Our Story" Box */}
      <div
        className="bg-[#154AC7] mt-16 p-8 rounded-2xl shadow-lg text-white text-center max-w-4xl mx-auto"
        style={{ boxShadow: '0 12px 24px rgba(0, 0, 0, 0.4)' }}
      >
        <h2 className="text-2xl font-semibold mb-4">OUR STORY</h2>
        <p className="text-base leading-relaxed max-w-2xl mx-auto">
          Promptive exists to turn ideas into clear, impactful solutions. We help startups and businesses
          transform uncertainty into scalable, user-focused products.
          <br /><br />
          Driven by curiosity, creativity, and problem-solving, our team brings ideas to life with clarity and
          purpose—creating solutions that truly make a difference.
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
