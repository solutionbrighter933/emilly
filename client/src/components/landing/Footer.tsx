import { motion } from "framer-motion";
import { SiInstagram, SiWhatsapp, SiFacebook } from "react-icons/si";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative py-12 px-4 border-t border-border/50"
      data-testid="footer"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <h3 className="text-2xl font-bold mb-2">
            <span className="gradient-text">Emilly</span> Achadinhos
          </h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-md">
            Os melhores produtos tecnológicos selecionados especialmente para você.
          </p>

          <div className="flex items-center gap-4 mb-8">
            <a
              href="#"
              className="p-3 rounded-md bg-card/50 border border-border/50 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all"
              data-testid="link-instagram"
              aria-label="Instagram"
            >
              <SiInstagram className="w-5 h-5 text-pink-400" />
            </a>
            <a
              href="#"
              className="p-3 rounded-md bg-card/50 border border-border/50 hover:border-green-500/50 hover:bg-green-500/10 transition-all"
              data-testid="link-whatsapp"
              aria-label="WhatsApp"
            >
              <SiWhatsapp className="w-5 h-5 text-green-400" />
            </a>
            <a
              href="#"
              className="p-3 rounded-md bg-card/50 border border-border/50 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all"
              data-testid="link-facebook"
              aria-label="Facebook"
            >
              <SiFacebook className="w-5 h-5 text-blue-400" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>contato@emillyachadinhos.com</span>
            </div>
            <span className="hidden sm:block">•</span>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Brasil</span>
            </div>
          </div>

          <div className="w-full pt-6 border-t border-border/30">
            <p className="text-xs text-muted-foreground">
              © 2024 Emilly Achadinhos. Todos os direitos reservados.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
