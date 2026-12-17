import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FacilitiesSection from "./components/FacilitiesSection";
import AboutStepsSection from "./components/AboutStepsSection";
import ServicesSection from "./components/ServicesSection";
import ClubBannerSection from "./components/ClubBannerSection";
import TrainersSection from "./components/TrainersSection";
import TestimonialsSection from "./components/TestimonialsSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <main>
        <HeroSection />
        <FacilitiesSection />
        <AboutStepsSection />
        <ServicesSection />
        <ClubBannerSection />
        <TrainersSection />
        <TestimonialsSection />
        <BlogSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
