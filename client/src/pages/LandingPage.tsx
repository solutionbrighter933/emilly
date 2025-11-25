import ParticleBackground from "@/components/landing/ParticleBackground";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import SpecificationsSection from "@/components/landing/SpecificationsSection";
import BenefitsSection from "@/components/landing/BenefitsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background" data-testid="landing-page">
      <ParticleBackground />
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <SpecificationsSection />
        <BenefitsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
