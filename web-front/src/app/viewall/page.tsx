import Navbar from "@/Components/Navbar";
import ContactUs from "@/Components/ContactUs";
import Footer from "@/Components/Footer";

const services = [
  {
    title: "Web Development and Digital Experiences",
    desc: "Build responsive websites and digital experiences that captivate your audience and drive results.",
  },
  {
    title: "SaaS Product Engineering",
    desc: "Design and develop scalable SaaS products that empower businesses to grow and innovate.",
  },
  {
    title: "Custom Software & Workflow Automation",
    desc: "Automate repetitive tasks and streamline workflows with tailor-made software solutions.",
  },
  {
    title: "AI Automation & Smart Solutions",
    desc: "Leverage AI and smart technologies to optimize operations and drive smarter decisions.",
  },
  {
    title: "Data Strategy & Intelligence Solutions",
    desc: "Transform raw data into actionable insights with advanced data analytics and intelligence solutions.",
  },
  {
    title: "Application Rebuild & Redesign",
    desc: "Revamp and modernize legacy applications for improved performance and user experience.",
  },
  {
    title: "Creative Video Editing & Motion Design",
    desc: "Deliver visually stunning videos and motion graphics that engage and inspire.",
  },
  {
    title: "Logo & Brand Identity Design",
    desc: "Create memorable brand identities and logos that communicate your brand story effectively.",
  },
];

export default function ViewAll() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0f0030]">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center flex-1 px-6 py-20">
        {/* Medium heading */}
        <h3 className="text-lg md:text-xl text-sky-400 font-medium mb-4">
          Where ideas became reality
        </h3>

        {/* Bigger heading */}
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-snug mb-8 max-w-3xl">
          Transforming <span className="text-purple-400">bold ideas</span> into
          powerful digital experiences that spark growth.
        </h1>

        {/* Button */}
        <button className="bg-gradient-to-r from-sky-400 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
          Start Your Journey With Us
        </button>
      </main>

      {/* Services Section */}
      <section className="px-6 py-20 max-w-7xl mx-auto space-y-12">
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`flex flex-col md:flex-row items-center bg-[#1a0033] rounded-lg overflow-hidden shadow-lg ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Left square */}
            <div className="w-full md:w-1/2 h-48 md:h-64 bg-white"></div>

            {/* Right text content */}
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-center text-center md:text-left">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {service.title}
              </h1>
              <p className="text-white mb-6">{service.desc}</p>
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 w-max mx-auto md:mx-0">
                Explore
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Contact Us & Footer */}
      <ContactUs />
      <Footer />
    </div>
  );
}
