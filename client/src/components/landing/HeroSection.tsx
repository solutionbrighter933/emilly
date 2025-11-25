import { Button } from "@/components/ui/button";
import { ChevronDown, Zap } from "lucide-react";
import { motion } from "framer-motion";
import productImage from "@assets/generated_images/modern_electric_lunchbox_product.png";

export default function HeroSection() {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-16 pb-8 overflow-hidden"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10 pointer-events-none" />
      
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 text-center max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-border mb-6 backdrop-blur-sm"
        >
          <Zap className="w-4 h-4 text-orange-400" />
          <span className="text-sm text-muted-foreground">Tecnologia Premium</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight"
        >
          <span className="gradient-text text-glow">Emilly</span>
          <br />
          <span className="text-foreground">Achadinhos</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          A marmita elétrica que revoluciona suas refeições.
          <br className="hidden sm:block" />
          Tecnologia, praticidade e sabor em qualquer lugar.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="relative z-20 my-8"
      >
        <div className="relative">
          <div className="absolute inset-0 gradient-bg rounded-full blur-3xl opacity-30 scale-110 animate-pulse-glow" />
          <img
            src={productImage}
            alt="Marmita Elétrica Premium"
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain animate-float drop-shadow-2xl"
            data-testid="hero-product-image"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-20 flex flex-col sm:flex-row gap-4 items-center"
      >
        <Button
          size="lg"
          className="gradient-bg glow-effect text-white font-semibold px-8 py-6 text-lg hover:scale-105 transition-transform"
          data-testid="button-buy-now"
        >
          Comprar Agora
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="px-8 py-6 text-lg border-border/50 backdrop-blur-sm"
          data-testid="button-learn-more"
          onClick={scrollToFeatures}
        >
          Saiba Mais
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <button
          onClick={scrollToFeatures}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-scroll-down"
        >
          <span className="text-sm">Explorar</span>
          <ChevronDown className="w-6 h-6 animate-scroll-indicator" />
        </button>
      </motion.div>
    </section>
  );
}
