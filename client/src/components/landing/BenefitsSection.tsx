import { motion } from "framer-motion";
import { Briefcase, Car, GraduationCap, Dumbbell } from "lucide-react";

const benefits = [
  {
    icon: Briefcase,
    title: "No Trabalho",
    description: "Almoço quentinho na hora que você quiser, sem depender de restaurantes ou micro-ondas.",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: Car,
    title: "Em Viagens",
    description: "Conecte no carro ou em qualquer tomada. Perfeito para viagens longas e roadtrips.",
    gradient: "from-pink-500/20 to-orange-500/20",
  },
  {
    icon: GraduationCap,
    title: "Na Faculdade",
    description: "Economize dinheiro e coma melhor. Leve sua comida caseira para qualquer lugar.",
    gradient: "from-orange-500/20 to-yellow-500/20",
  },
  {
    icon: Dumbbell,
    title: "Na Academia",
    description: "Refeição pós-treino preparada e aquecida na hora. Nutrição na medida certa.",
    gradient: "from-yellow-500/20 to-purple-500/20",
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="relative py-20 px-4 overflow-hidden"
      data-testid="benefits-section"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Use <span className="gradient-text">Onde Quiser</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Versatilidade para acompanhar sua rotina em qualquer situação
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
              data-testid={`benefit-item-${index}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
              <div className="relative flex items-start gap-5 p-6 rounded-md bg-card/30 border border-border/50 backdrop-blur-sm group-hover:border-border/80 transition-colors">
                <div className="shrink-0">
                  <div className="p-3 rounded-md gradient-bg">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
