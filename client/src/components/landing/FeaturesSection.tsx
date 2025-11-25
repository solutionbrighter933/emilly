import { motion } from "framer-motion";
import { Battery, Clock, Shield, Rocket, Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Battery,
    title: "O Fim das Tomadas (100% Wireless)",
    description: "Bateria recarregável de 16.000 mAh. Ela não só esquenta sua comida por 90 minutos, como serve de Power Bank para carregar seu celular. Você se alimenta e seu negócio não para.",
    color: "from-green-400 to-emerald-500",
    iconColor: "text-green-400",
  },
  {
    icon: Clock,
    title: "Inteligência Automática (Timer)",
    description: "Você não serve a marmita, ela serve você. Programe o horário e, quando a fome bater, a comida estará fervendo. Sem espera.",
    color: "from-purple-400 to-violet-500",
    iconColor: "text-purple-400",
  },
  {
    icon: Shield,
    title: "Blindada e Segura",
    description: "Vedação de silicone à prova de vazamentos. Jogue na mala e esqueça. Aço inoxidável de grau alimentício, fácil de limpar (lava-louças) e zero gosto de plástico.",
    color: "from-blue-400 to-cyan-500",
    iconColor: "text-blue-400",
  },
  {
    icon: Rocket,
    title: "Capacidade de Respeito",
    description: "1 Litro de espaço. Cabe a refeição de quem trabalha pesado.",
    color: "from-orange-400 to-red-500",
    iconColor: "text-orange-400",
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
      
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium gradient-bg text-white mb-4">
            A ELITE DA PRATICIDADE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Por que isso é</span>{" "}
            <span className="text-foreground">a ELITE</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <Card className="bg-card/30 backdrop-blur-md border-border/50 overflow-hidden">
            <div className="absolute inset-0 gradient-bg opacity-5" />
            <CardContent className="p-6 sm:p-8 relative">
              <p className="text-lg sm:text-xl text-center leading-relaxed text-muted-foreground">
                Você está no <span className="text-foreground font-semibold">carro</span>? Na{" "}
                <span className="text-foreground font-semibold">obra</span>? No meio de uma{" "}
                <span className="text-foreground font-semibold">negociação</span>? Não importa. Com uma bateria monstruosa de{" "}
                <span className="gradient-text font-bold">16.000 mAh</span>, sua comida esquenta onde{" "}
                <span className="text-foreground font-semibold uppercase">VOCÊ</span> estiver, sem depender de nada e nem de ninguém.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 h-full"
                data-testid={`feature-card-${index}`}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-5`} />
                </div>
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${feature.color}`} />
                <CardContent className="p-6 relative">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className={`inline-flex p-3 rounded-md bg-gradient-to-br ${feature.color} bg-opacity-10 border border-border/30`}>
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 border-border/50 overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <div className="shrink-0">
                  <div className="inline-flex p-4 rounded-full gradient-bg">
                    <Package className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 gradient-text">
                    O PACOTE COMPLETO
                  </h3>
                  <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                    Vem com <span className="text-foreground font-semibold">bolsa térmica de transporte</span>,{" "}
                    <span className="text-foreground font-semibold">talheres</span> e a certeza de que você{" "}
                    <span className="gradient-text font-bold">nunca mais vai comer comida fria na vida</span>.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
