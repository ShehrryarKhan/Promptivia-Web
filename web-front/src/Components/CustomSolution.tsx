import React from "react";

const CustomSolutionsSection: React.FC = () => {
  return (
    <section
      className="relative w-full py-20 px-6 sm:px-12 text-white bg-cover bg-center"
      style={{
        backgroundImage: "url('/Office.jpg')", 
      }}
    >
      {/* Dark blue shade overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-900/80 to-purple-900/70 -z-10" />

      {/* Content container */}
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight drop-shadow-lg">
          Custom Solutions Tailored to Your <br />
          <span className="text-teal-400">Goals</span>
        </h2>
        <p className="max-w-3xl mx-auto mb-8 text-lg text-gray-200 opacity-95 drop-shadow-sm">
          Every project comes with unique challenges and requirements that
          influence its scope and cost. From small-scale applications to
          enterprise-grade systems, we provide solutions that match your
          business objectives and budget.
        </p>

        <button className="bg-teal-500 hover:bg-teal-600 transition-colors text-white font-semibold px-8 py-3 rounded-md mb-12 shadow-lg">
          Schedule a Free Consultation
        </button>

        {/* Info boxes grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="backdrop-blur-sm bg-white/10 p-6 rounded-md text-left text-sm leading-relaxed shadow-md">
            <p>
              The complexity of features, integrations, and design elements was
              offset by consistent execution. Advanced setups, AI-driven tools,
              or custom branding resulted in major wins and development time
              reductions.
            </p>
          </div>

          <div className="backdrop-blur-sm bg-white/10 p-6 rounded-md text-left text-sm leading-relaxed shadow-md">
            <p>
              After launch, we focus on optimization—ensuring performance,
              security, and scalability as your solution stays future-ready and
              competitive.
            </p>
          </div>

          <div className="backdrop-blur-sm bg-white/10 p-6 rounded-md text-left text-sm leading-relaxed shadow-md">
            <p>
              As a full-service digital innovation agency, Promptivia delivers
              application development, designing, and services to clients of all
              sizes. Schedule a free consultation with us or begin to build your
              project needs and get a tailored estimate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomSolutionsSection;
