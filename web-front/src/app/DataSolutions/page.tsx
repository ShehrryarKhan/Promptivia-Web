"use client";

import Navbar from "@/Components/Navbar";
import Data from "@/Components/Data";
import ProjectGrid from "@/Components/ProjectGrid";
import Review from "@/Components/Review";
import Feature from "@/Components/Feature";
import Contact from "@/Components/ContactUs";
import Footer from "@/Components/Footer";
import SaaSProduct from "@/Components/SaaSProduct"
import ProcessSteps from "@/Components/ProcessSteps";
import WhyLeaderTrust from "@/Components/WhyLeaderTrust";

export default function DataPage() {
  return (
    <div className="bg-[#0f0030] min-h-screen flex flex-col">
      <Navbar />
      <Data />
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
