import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <img src={logo} alt="Andrielly Pontes Contabilidade" className="h-12 w-auto brightness-0 invert" />
            <p className="text-sm text-primary-foreground/80">
              Contabilidade estratégica para empresas que buscam crescimento sustentável e resultados reais.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Serviços</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contabilidade Consultiva</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Planejamento Tributário</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Compliance & Auditoria</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">BPO Financeiro</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Empresa</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#sobre" className="hover:text-primary-foreground transition-colors">Sobre</a></li>
              <li><a href="#depoimentos" className="hover:text-primary-foreground transition-colors">Depoimentos</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Trabalhe Conosco</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contato</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(11) 9999-9999</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@andriellypontes.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>São Paulo, SP</span>
              </li>
            </ul>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Andrielly Pontes Contabilidade. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
