import HeroSection from "../landing/HeroSection";
import ParticleBackground from "../landing/ParticleBackground";

export default function HeroSectionExample() {
  return (
    <div className="relative min-h-screen bg-background">
      <ParticleBackground />
      <HeroSection />
    </div>
  );
}
