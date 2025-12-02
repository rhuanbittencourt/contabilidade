import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calculator, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-accounting.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--background)) 0%, hsl(var(--background) / 0.95) 40%, hsl(var(--background) / 0.7) 70%, transparent 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20"
            >
              <Calculator className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-foreground">Contabilidade Moderna</span>
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight">
                Transforme suas{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  finanças
                </span>
                {" "}em resultados
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                Assessoria contábil estratégica que impulsiona o crescimento do seu negócio. 
                Gestão financeira inteligente com foco em resultados reais.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" variant="hero" className="group">
                Agendar Consultoria Gratuita
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Conhecer Serviços
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-8 pt-8"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  <span className="text-3xl font-bold text-foreground">98%</span>
                </div>
                <p className="text-sm text-muted-foreground">Clientes satisfeitos</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="space-y-1">
                <span className="text-3xl font-bold text-foreground">+500</span>
                <p className="text-sm text-muted-foreground">Empresas atendidas</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          />
        </div>
      </div>
    </section>
  );
};
