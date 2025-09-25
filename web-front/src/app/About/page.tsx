"use client";

import Navbar from "@/Components/Navbar";
import ContactUs from "@/Components/ContactUs";
import Footer from "@/Components/Footer";
import AboutHero from "@/Components/AboutHero";
import AboutChoose from "@/Components/AboutChoose";
import AboutLeader from "@/Components/AboutLeader";
export default function ContactPage() {
  return (
    <div className="bg-[#0f0030] min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />
      <AboutHero/>
      <AboutLeader/>
      <AboutChoose/>

      {/* Contact Section */}
      <ContactUs />

      {/* Footer */}
      <Footer />
    </div>
  );
}
