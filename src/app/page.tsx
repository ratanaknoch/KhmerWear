import Navbar from "@/components/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import EraSection from "@/components/landing/EraSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <EraSection />
      <FeaturesSection />
      <TestimonialSection />
      <Footer />
    </main>
  );
}
