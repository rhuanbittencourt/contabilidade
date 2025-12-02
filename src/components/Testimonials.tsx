import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ricardo Silva",
    company: "Tech Solutions Ltda",
    text: "A consultoria da Andrielly transformou completamente nossa gestão financeira. Conseguimos reduzir custos em 30% e aumentar nossa lucratividade significativamente.",
    rating: 5
  },
  {
    name: "Marina Costa",
    company: "Boutique Elegance",
    text: "Profissionalismo e atenção aos detalhes impecáveis. Sinto que tenho uma verdadeira parceira cuidando da saúde financeira do meu negócio.",
    rating: 5
  },
  {
    name: "Carlos Mendes",
    company: "Construmais Engenharia",
    text: "O planejamento tributário foi fundamental para nossa expansão. Economia real e segurança jurídica que precisávamos para crescer.",
    rating: 5
  }
];

export const Testimonials = () => {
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
            O Que Dizem Nossos Clientes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Resultados reais de empresas que transformaram suas finanças
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full hover:shadow-medium transition-all duration-300 border-border/50">
                <div className="space-y-6">
                  <Quote className="w-10 h-10 text-accent/20" />
                  
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  <div className="pt-4 border-t border-border/50">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
