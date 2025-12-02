import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MessageSquare } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient opacity-5" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-12 lg:p-16 border-2 border-primary/10 shadow-strong">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-display font-bold">
                  Pronto para Transformar suas Finanças?
                </h2>
                <p className="text-xl text-muted-foreground">
                  Agende uma consultoria gratuita e descubra como podemos impulsionar o crescimento do seu negócio
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="hero" className="group">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Falar no WhatsApp
                </Button>
                <Button size="lg" variant="outline">
                  <Mail className="mr-2 h-5 w-5" />
                  Enviar E-mail
                </Button>
              </div>

              <div className="pt-8 border-t border-border/50">
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">Telefone</p>
                      <p className="font-semibold text-foreground">(11) 9999-9999</p>
                    </div>
                  </div>

                  <div className="hidden sm:block h-10 w-px bg-border" />

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full accent-gradient flex items-center justify-center">
                      <Mail className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">E-mail</p>
                      <p className="font-semibold text-foreground">contato@andriellypontes.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
