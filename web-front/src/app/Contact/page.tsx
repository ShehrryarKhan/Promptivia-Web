"use client";

import Navbar from "@/Components/Navbar";
import ContactUs from "@/Components/ContactUs";
import Footer from "@/Components/Footer";

export default function ContactPage() {
  return (
    <div className="bg-[#0f0030] min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Contact Section */}
      <ContactUs />

      {/* Footer */}
      <Footer />
    </div>
  );
}
