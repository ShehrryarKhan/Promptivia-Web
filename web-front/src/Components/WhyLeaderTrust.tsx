"use client";

import { ArrowRight } from "lucide-react";

export default function WhyLeaderTrust() {
  return (
    <section className="bg-[#0f0030] text-white px-6 py-20">
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          Why Leaders <span className="text-sky-400">Trust</span> US
        </h2>
      </div>

      {/* Two-column section */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        {/* Left Content */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-snug">
            Promptivia's Unique Value In
            <br /> SaaS Product Engineering & <br /> Digital Experiences
          </h3>

          <p className="text-lg mb-6 leading-relaxed">
            Innovation. Transparency. Impact.
          </p>

          <button className="inline-flex items-center bg-gradient-to-r from-sky-400 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform duration-300">
            Start Project
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        {/* Right Box */}
        <div className="w-full h-64 bg-white rounded-lg shadow-lg"></div>
      </div>

      {/* Bottom Paragraph */}
      <div className="max-w-4xl mx-auto text-center text-gray-300 leading-relaxed">
        <p>
          At Promptivia, we understand that true leadership demands more than
          just keeping up with trends — it’s about staying ahead of them.
          That’s why leaders across industries trust us to deliver web
          development and digital solutions that combine innovation,
          transparency, and measurable impact. From concept to execution, we
          take full ownership of every project, ensuring clear communication,
          tailored strategies, and results that drive growth. With Promptivia
          as your partner, you don’t just get a service provider — you gain a
          dedicated team committed to turning your vision into lasting digital
          success.
        </p>
      </div>
    </section>
  );
}
