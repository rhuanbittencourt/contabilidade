import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { FileText, BarChart3, Shield, Users, Briefcase, LineChart } from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Contabilidade Consultiva",
    description: "Análise estratégica das suas demonstrações financeiras para tomada de decisões assertivas."
  },
  {
    icon: BarChart3,
    title: "Planejamento Tributário",
    description: "Otimização fiscal inteligente para reduzir custos e maximizar a rentabilidade do negócio."
  },
  {
    icon: Shield,
    title: "Compliance & Auditoria",
    description: "Garantia de conformidade com todas as obrigações legais e fiscais do seu segmento."
  },
  {
    icon: Users,
    title: "Departamento Pessoal",
    description: "Gestão completa de folha de pagamento, benefícios e relações trabalhistas."
  },
  {
    icon: Briefcase,
    title: "Abertura de Empresas",
    description: "Consultoria completa para constituição da sua empresa com a estrutura jurídica ideal."
  },
  {
    icon: LineChart,
    title: "BPO Financeiro",
    description: "Terceirização inteligente de processos financeiros com tecnologia e expertise."
  }
];

export const Services = () => {
  return (
    <section className="py-24 subtle-gradient">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl lg:text-5xl font-display font-bold">
            Soluções Contábeis Completas
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Serviços especializados para empresas que buscam crescimento sustentável e gestão financeira eficiente
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full hover:shadow-strong transition-all duration-300 group cursor-pointer border-border/50">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
