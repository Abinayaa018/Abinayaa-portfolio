import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Timeline from "@/components/Timeline/Timeline";
import Internship from "@/components/Internship/Internship";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import Achievements from "@/components/Achievements/Achievements";
import Leadership from "@/components/Leadership/Leadership";
import Certifications from "@/components/Certifications/Certifications";
import CodingProfiles from "@/components/CodingProfiles/CodingProfiles";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Internship />
      <Skills />
      <Projects />
      <Achievements />
      <Leadership />
      <Certifications />
      <CodingProfiles />
      <Contact />
      <Footer />
    </main>
  );
}
