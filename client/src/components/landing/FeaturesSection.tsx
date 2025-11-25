import { motion } from "framer-motion";
import { Zap, Shield, Clock, Thermometer, Battery, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Aquecimento Rápido",
    description: "Aqueça sua refeição em apenas 15-20 minutos com nossa tecnologia avançada.",
    color: "text-yellow-400",
  },
  {
    icon: Shield,
    title: "100% Seguro",
    description: "Material livre de BPA e sistema de proteção contra superaquecimento.",
    color: "text-blue-400",
  },
  {
    icon: Clock,
    title: "Timer Inteligente",
    description: "Programe o tempo de aquecimento e desligamento automático.",
    color: "text-purple-400",
  },
  {
    icon: Thermometer,
    title: "Controle de Temperatura",
    description: "Ajuste a temperatura ideal para cada tipo de alimento.",
    color: "text-red-400",
  },
  {
    icon: Battery,
    title: "Baixo Consumo",
    description: "Eficiência energética para usar em qualquer lugar.",
    color: "text-green-400",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Materiais sustentáveis e duráveis para o meio ambiente.",
    color: "text-emerald-400",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-20 px-4 overflow-hidden"
      data-testid="features-section"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Recursos</span> Incríveis
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tecnologia de ponta para transformar sua experiência alimentar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="group relative overflow-visible bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300"
                data-testid={`feature-card-${index}`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 gradient-bg opacity-5 rounded-md" />
                </div>
                <CardContent className="p-6 relative">
                  <div className="mb-4">
                    <div className="inline-flex p-3 rounded-md bg-background/50 border border-border/50 group-hover:border-border transition-colors">
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
