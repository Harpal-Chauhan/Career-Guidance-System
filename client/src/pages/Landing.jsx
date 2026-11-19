import CTA from "../components/landing/CTA";
import DashboardPreview from "../components/landing/DashboardPreview";
import Features from "../components/landing/Features";
import Footer from "../components/landing/Footer";
import HeroA from "../components/landing/HeroA";
import HowItWorks from "../components/landing/HowItWorks";
import Navbar from "../components/landing/Navbar";
import Testimonials from "../components/landing/Testimonials";

function Landing() {
  return (
    <>
      <Navbar />

      <HeroA />

      <Features />

      <DashboardPreview />

      <HowItWorks />

      <Testimonials />

      <CTA />

      <Footer />
    </>
  );
}

export default Landing;
