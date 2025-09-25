// components/SaaSProduct.tsx

import React from 'react';

const SaaSProduct: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#0a0a23] to-[#1a1a40] flex flex-col md:flex-row items-center justify-center px-6 py-12 text-white">
      {/* Left Section */}
      <div className="md:w-1/2 max-w-xl space-y-6">
        <h1 className="text-4xl font-bold">
          SaaS Product <br /> Engineering
        </h1>
        <p className="text-sm text-gray-300">
          We build intelligent, scalable, and future-ready SaaS solutions tailored to your business needs.
          From product strategy and architecture to development and deployment, our services include:
        </p>

        <div>
          <h2 className="text-lg font-semibold text-[#00ffcc]">Custom SaaS Development</h2>
          <p className="text-sm text-gray-300 mt-1">
            We craft intelligent, scalable, and future-ready digital solutions tailored to your brand.
            From custom web platforms to immersive digital experiences, our development services include:
          </p>

          <ul className="mt-4 space-y-2 text-sm font-semibold text-[#00ffff]">
            <li>• Cloud-Native Architecture</li>
            <li>• Third-Party Integrations</li>
            <li>• User Experience & Interface Design</li>
            <li>• Maintenance & Continuous Scaling</li>
          </ul>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="md:w-1/2 mt-10 md:mt-0 md:pl-16">
        <div className="bg-white text-black rounded-xl shadow-2xl p-8 w-full max-w-md">
          <h3 className="text-lg font-bold text-[#00cc99]">Request A Quote</h3>
          <h2 className="text-xl font-semibold mb-6">
            Unlock Next-Gen Digital Solutions with Promptivia
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name*"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00cc99]"
              required
            />
            <input
              type="text"
              placeholder="Company Name*"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00cc99]"
              required
            />
            <input
              type="email"
              placeholder="Email*"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00cc99]"
              required
            />
            <input
              type="tel"
              placeholder="Phone*"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00cc99]"
              required
            />
            <textarea
              placeholder="Your Message*"
              rows={4}
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00cc99]"
              required
            />
            <button
              type="submit"
              className="bg-white border border-[#a64aff] text-[#a64aff] px-6 py-2 rounded-md font-bold text-sm hover:bg-[#f3e8ff] transition"
            >
              SUBMIT ▸
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SaaSProduct;
