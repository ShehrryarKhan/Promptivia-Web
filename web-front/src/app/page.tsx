import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import Services from "@/Components/Services";
import WorkSection from "@/Components/Worksection";
import ProjectsGrid from "@/Components/ProjectGrid";
import Industries from "@/Components/Industries";   
import Expertise from "@/Components/Expertise"; 
import Reviews from "@/Components/Review";
import ProcessSteps from '@/Components/ProcessSteps';
import CustomSolution from '@/Components/CustomSolution'
import Featured from "@/Components/Feature";
import WhyPartner from "@/Components/Partner";
import Locations from "@/Components/Locations";
import FAQ from "@/Components/FAQ";
import Contact from "@/Components/ContactUs";
import Footer from "@/Components/Footer";



export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WorkSection />
      <ProjectsGrid />
       <Industries />  
      <Expertise /> 
      <Reviews/>
      <ProcessSteps/>
      <CustomSolution/>
      
      <Featured/>
      <WhyPartner/>
      <Locations/>
      <FAQ/>
      <Contact/>
      <Footer/>

      
    </>
  );
}
