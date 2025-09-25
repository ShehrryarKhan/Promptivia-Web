export default function Industries() {
  const industries = [
    "Healthcare", "MedTech", "Education", "E-Learning",
    "Real Estate", "Property Tech", "Travel", "Hospitality",
    "SaaS", "Government", "Public Sector", "NGOs",
    "Media", "Entertainment", "Logistics", "Transportation",
    "Finance", "FinTech", "E-Commerce", "Retail", "Technology"
  ];

  return (
    <section className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-16 text-center overflow-hidden relative">
      <h2 className="uppercase text-sm tracking-wider">Clients Across Industries</h2>
      <h1 className="text-3xl md:text-4xl font-bold mt-2">
        Full-Service Digital Innovation Agency
      </h1>
      <p className="mt-4 max-w-2xl mx-auto">
        From startups to enterprises, we build applications, brands, and AI solutions that drive growth.
      </p>

      {/* 3 Marquee Rows */}
      <div className="mt-10 space-y-6">
        {/* Row 1 - left */}
        <div className="overflow-hidden">
          <div className="flex gap-4 marquee-left whitespace-nowrap">
            {[...industries, ...industries].map((industry, i) => (
              <span
                key={`row1-${i}`}
                className="bg-white/10 px-4 py-2 rounded-full text-sm hover:bg-white/20 cursor-pointer transition inline-block"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        {/* Row 2 - right */}
        <div className="overflow-hidden">
          <div className="flex gap-4 marquee-right whitespace-nowrap">
            {[...industries, ...industries].map((industry, i) => (
              <span
                key={`row2-${i}`}
                className="bg-white/10 px-4 py-2 rounded-full text-sm hover:bg-white/20 cursor-pointer transition inline-block"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>

        {/* Row 3 - left */}
        <div className="overflow-hidden">
          <div className="flex gap-4 marquee-left whitespace-nowrap">
            {[...industries, ...industries].map((industry, i) => (
              <span
                key={`row3-${i}`}
                className="bg-white/10 px-4 py-2 rounded-full text-sm hover:bg-white/20 cursor-pointer transition inline-block"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>

      <button className="mt-10 bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        Explore All Services
      </button>
    </section>
  );
}
