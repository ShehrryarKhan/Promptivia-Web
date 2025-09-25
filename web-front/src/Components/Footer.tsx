export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white py-16 px-6">
      {/* Top Heading */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold">
          Let’s Build Something Great{" "}
          <span className="text-cyan-400">Together</span>
        </h2>
      </div>

      {/* Footer Columns */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-sm border-t border-white/20 pt-10">
        {/* Main Services */}
        <div>
          <h4 className="font-bold mb-4">MAIN SERVICES</h4>
          <ul className="space-y-2">
            <li>SaaS Development</li>
            <li>Web/Desktop Application Development</li>
            <li>AI & Software Solutions</li>
            <li>Data Solutions</li>
            <li>Custom Tools & Automations</li>
            <li>Video Editing & Logo Designing</li>
          </ul>
        </div>

        {/* Company */}
        <div className="border-l border-white/20 pl-6">
          <h4 className="font-bold mb-4">COMPANY</h4>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Case Studies</li>
            <li>Blog / Insights</li>
            <li>Reviews</li>
            <li>Careers</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Socials */}
        <div className="border-l border-white/20 pl-6">
          <h4 className="font-bold mb-4">SOCIALS</h4>
          <ul className="space-y-2">
            <li>LinkedIn</li>
            <li>Twitter</li>
            <li>Instagram</li>
            <li>Facebook</li>
          </ul>
        </div>

        {/* Locations */}
        <div className="border-l border-white/20 pl-6">
          <h4 className="font-bold mb-4">LOCATIONS</h4>
          <ul className="space-y-2">
            <li>Islamabad, Pakistan</li>
            <li>Karachi, Pakistan</li>
            <li>Serving Clients Worldwide</li>
          </ul>
        </div>
      </div>

      {/* Contact Info */}
      <div className="max-w-6xl mx-auto mt-10 text-center text-sm text-gray-300">
        <p className="mb-2">
          Got a Project? Speak With Our Experts at{" "}
          <span className="text-cyan-400">Promptivia</span>
        </p>
        <p>work.promptivia@gmail.com | +92 333 265 8129</p>
        <p className="mt-6 text-gray-400 text-xs">
          ©2025 Promptivia. All rights reserved
        </p>
      </div>
    </footer>
  );
}
