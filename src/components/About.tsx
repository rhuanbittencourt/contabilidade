import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Award, Target, Heart } from "lucide-react";

const benefits = [
  "Atendimento personalizado e humanizado",
  "Tecnologia de ponta para maior eficiência",
  "Equipe especializada e atualizada",
  "Relatórios gerenciais estratégicos"
];

const values = [
  {
    icon: Award,
    title: "Excelência",
    description: "Compromisso com a qualidade em cada entrega"
  },
  {
    icon: Target,
    title: "Foco em Resultados",
    description: "Soluções orientadas para o seu crescimento"
  },
  {
    icon: Heart,
    title: "Parceria",
    description: "Relacionamento de confiança e longo prazo"
  }
];

export const About = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-display font-bold">
                Andrielly Pontes
              </h2>
              <p className="text-2xl text-accent font-semibold">
                Contadora & Consultora Financeira
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Com mais de uma década de experiência em contabilidade estratégica, 
                especializo-me em transformar números em insights valiosos para empresas 
                que desejam crescer de forma sustentável e inteligente.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Minha missão é simplificar a complexidade financeira e tributária, 
                permitindo que você foque no que realmente importa: fazer seu negócio prosperar.
              </p>
            </div>

            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <Card key={index} className="p-6 border-border/50 hover:shadow-medium transition-all duration-300">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg accent-gradient flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
