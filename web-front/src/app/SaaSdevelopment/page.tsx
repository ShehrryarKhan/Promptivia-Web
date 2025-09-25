"use client";

import Navbar from "@/Components/Navbar";
import ContactUs from "@/Components/ContactUs";
import Footer from "@/Components/Footer";
import ProcessSteps from "@/Components/ProcessSteps";
import FAQ from "@/Components/FAQ";
import Review from "@/Components/Review"; // import your Review component
import ProjectGrid from "@/Components/ProjectGrid"; // import your ProjectGrid component
import SaaSProduct from "@/Components/SaaSProduct";
import Featured from "@/Components/Feature";
import WhyLeaderTrust from "@/Components/WhyLeaderTrust";
import Product from "@/Components/Product";

export default function SaaSDevelopmentPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0f0030]">
      {/* Navbar */}
      <Navbar />

     <Product/>

      {/* Project Grid Section */}
      <ProjectGrid />
      <Featured/>

      {/* Review Section */}
      <Review />

      <SaaSProduct/>

      {/* Process Steps */}
      <ProcessSteps />

        <WhyLeaderTrust/>
      {/* FAQ Section */}
      <FAQ />

      {/* Contact & Footer */}
      <ContactUs />
      <Footer />
    </div>
  );
}
