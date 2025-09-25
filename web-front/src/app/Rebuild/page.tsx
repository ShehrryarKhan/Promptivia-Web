"use client";

import Navbar from "@/Components/Navbar";
import Rebuild from "@/Components/Rebuild";
import ProjectGrid from "@/Components/ProjectGrid";
import Review from "@/Components/Review";
import Feature from "@/Components/Feature";
import Contact from "@/Components/ContactUs";
import Footer from "@/Components/Footer";
import SaaSProduct from "@/Components/SaaSProduct"
import ProcessSteps from "@/Components/ProcessSteps";
import WhyLeaderTrust from "@/Components/WhyLeaderTrust";

export default function RebuildPage() {
  return (
    <div className="bg-[#0f0030] min-h-screen flex flex-col">
      <Navbar />
      <Rebuild />
      <ProjectGrid />
      <Review />
      <SaaSProduct/>
      <Feature />
      <ProcessSteps/>
      <WhyLeaderTrust/>
      <Contact />
      <Footer />
    </div>
  );
}
