import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Truck, Shield, CreditCard } from "lucide-react";

export default function CTASection() {
  const handleBuyClick = () => {
    console.log("Buy button clicked");
  };

  return (
    <section
      id="cta"
      className="relative py-24 px-4 overflow-hidden"
      data-testid="cta-section"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-background" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] gradient-bg rounded-full blur-3xl opacity-10" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="secondary" className="mb-6 px-4 py-2">
            <span className="mr-2">Oferta Especial</span>
          </Badge>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Garanta a <span className="gradient-text">Sua</span> Agora
          </h2>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Transforme suas refeições com a marmita elétrica mais tecnológica do mercado
          </p>

          <div className="flex flex-col items-center gap-6 mb-10">
            <div className="flex items-baseline gap-2">
              <span className="text-muted-foreground line-through text-xl">R$ 299,90</span>
              <span className="text-5xl font-bold gradient-text">R$ 199,90</span>
            </div>
            <p className="text-muted-foreground">
              ou 12x de R$ 18,99 sem juros
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Button
              size="lg"
              className="gradient-bg glow-effect text-white font-bold px-12 py-7 text-xl hover:scale-105 transition-transform"
              onClick={handleBuyClick}
              data-testid="button-cta-buy"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Comprar Agora
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-green-400" />
              <span>Frete Grátis</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              <span>Garantia de 1 Ano</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-purple-400" />
              <span>Pagamento Seguro</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
