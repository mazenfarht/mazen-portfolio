import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import CaseStudy from "./components/CaseStudy";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import WhySection from "./components/WhySection";
import ProcessSection from "./components/ProcessSection";
import About from "./components/About";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import RevealObserver from "./components/RevealObserver";
import { getPublishedProjects } from "@/lib/projects-public";

// New projects appear without a deploy: the admin API revalidates "/" on save,
// and this is the fallback for edits made directly in Supabase.
export const revalidate = 60;

export default async function Page() {
  const projects = await getPublishedProjects();

  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <CaseStudy />
      <Services />
      <Projects projects={projects} />
      <Testimonials />
      <WhySection />
      <ProcessSection />
      <About />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <RevealObserver />
    </>
  );
}
