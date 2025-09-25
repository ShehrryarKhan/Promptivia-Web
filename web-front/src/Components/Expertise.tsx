export default function Expertise() {
  const services = [
    { title: "Web Development", desc: "Building responsive, scalable web solutions tailored to business needs." },
    { title: "SaaS Development", desc: "Developing SaaS platforms with secure, scalable architectures." },
    { title: "AI Solutions", desc: "Implementing AI-driven applications for automation and smart decisions." },
    { title: "Custom Tools", desc: "Crafting tools tailored to unique workflows and business processes." },
    { title: "Rebuild & Redesign", desc: "Revamping outdated platforms into modern, efficient systems." },
    { title: "Data Solutions", desc: "Managing and transforming data into actionable insights." },
    { title: "Cloud Services", desc: "Deploying secure and scalable cloud-based applications." },
    { title: "Mobile Development", desc: "Building modern mobile apps for iOS and Android." },
    { title: "Cybersecurity", desc: "Protecting digital products with advanced security practices." },
    { title: "UI/UX Design", desc: "Creating user-friendly and engaging product experiences." },
    { title: "Automation Tools", desc: "Improving workflows with smart automation." },
    { title: "Consulting", desc: "Guiding businesses with digital strategies and AI insights." },
  ];

  return (
    <section className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white py-16 px-6">
      <div className="text-center mb-12">
        <h3 className="text-sm uppercase tracking-wide text-blue-300">Why Promptiva?</h3>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Discover Our Expertise in Digital Innovation
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          As a full-service agency, we deliver application development, branding,
          and AI-powered digital solutions...
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-12 relative">
        {services.map((service, i) => (
          <div key={i} className="grid md:grid-cols-2 gap-6 items-center relative">
            {/* Center broken line */}
            <div className="absolute left-1/2 top-0 bottom-0 flex justify-center">
              <div className="w-1 bg-white rounded-full"></div>
            </div>

            {/* LEFT card if even */}
            {i % 2 === 0 ? (
              <>
                <div className="flex justify-end relative z-10">
                  <div className="bg-white/10 p-6 rounded-lg shadow hover:bg-white/20 transition w-4/5">
                    <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                    <p className="text-gray-300">{service.desc}</p>
                  </div>
                </div>
                <div></div>
              </>
            ) : (
              <>
                <div></div>
                <div className="flex justify-start relative z-10">
                  <div className="bg-white/10 p-6 rounded-lg shadow hover:bg-white/20 transition w-4/5">
                    <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                    <p className="text-gray-300">{service.desc}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
