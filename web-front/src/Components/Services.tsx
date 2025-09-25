export default function Services() {
  return (
    <section className="bg-[#0F0F1F] text-white px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
      {/* Left Content */}
      <div>
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
          Innovative Agency <br />
          Delivering Smart <br />
          Digital Solutions
        </h2>
        <ul className="space-y-3 text-lg">
          <li>✔️ Application Development & AI</li>
          <li>✔️ Website & Software Development</li>
          <li>✔️ Branding & Creative Solutions</li>
        </ul>
      </div>

      {/* Right Box */}
      <div className="bg-gray-700 h-72 w-72 md:h-96 md:w-80 rounded-xl mx-auto"></div>
    </section>
  );
}
