import Navigation from "@/components/portfolio/Navigation";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import WhoIAm from "@/components/portfolio/WhoIAm";
import Skills from "@/components/portfolio/Skills";
import Tools from "@/components/portfolio/Tools";
import Services from "@/components/portfolio/Services";
import Projects from "@/components/portfolio/Projects";
import GitHub from "@/components/portfolio/GitHub";
import Education from "@/components/portfolio/Education";
import Journey from "@/components/portfolio/Journey";
import Experience from "@/components/portfolio/Experience";
import Achievements from "@/components/portfolio/Achievements";
import Testimonials from "@/components/portfolio/Testimonials";
import Ratings from "@/components/portfolio/Ratings";
import SkillsMarquee from "@/components/portfolio/SkillsMarquee";
import FAQ from "@/components/portfolio/FAQ";
import Contact from "@/components/portfolio/Contact";
import Newsletter from "@/components/portfolio/Newsletter";
import SharePortfolio from "@/components/portfolio/SharePortfolio";
import CVSection from "@/components/portfolio/CVSection";
import Blogs from "@/components/portfolio/Blogs";
import Footer from "@/components/portfolio/Footer";
import FloatingButtons from "@/components/portfolio/FloatingButtons";
import LoadingScreen from "@/components/portfolio/LoadingScreen";
import CustomCursor from "@/components/portfolio/CustomCursor";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <SkillsMarquee />
        <About />
        <WhoIAm />
        <Skills />
        <Tools />
        <Services />
        <Projects />
        <GitHub />
        <Education />
        <Journey />
        <Experience />
        <Achievements />
        <Testimonials />
        <Ratings />
        <Blogs />
        <FAQ />
        <CVSection />
        <Contact />
        <SharePortfolio />
        <Newsletter />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}