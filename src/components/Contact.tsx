import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Mail, Phone, Instagram } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contato" className="section-spacing bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 fade-in">
            <div className="w-16 h-1 bg-accent mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Entre em Contato
            </h2>
            <p className="text-lg text-muted-foreground">
              Estamos prontos para responder suas dúvidas e apresentar nossos programas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card p-8 rounded-xl border border-border fade-in">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nome Completo
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-background border-border focus:border-accent rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    E-mail
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-background border-border focus:border-accent rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Telefone
                  </label>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="bg-background border-border focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Mensagem
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-background border-border focus:border-accent resize-none rounded-lg"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gold-glow rounded-lg"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8 fade-in" style={{ animationDelay: "0.2s" }}>
              <div>
                <h3 className="text-2xl font-serif font-semibold text-primary mb-6">
                  Informações de Contato
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:contato@institutomharlhon.com.br"
                    className="flex items-center gap-4 p-4 bg-card rounded-sm border border-border hover:border-accent transition-colors group rounded-xl"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center ">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground group-hover:text-accent transition-colors">
                        E-mail
                      </div>
                      <div className="text-sm text-muted-foreground">
                        contato@institutomharlhon.com.br
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+5511999999999"
                    className="flex items-center gap-4 p-4 bg-card rounded-sm border border-border hover:border-accent transition-colors group rounded-xl"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground group-hover:text-accent transition-colors">
                        WhatsApp
                      </div>
                      <div className="text-sm text-muted-foreground">
                        +55 (11) 99999-9999
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/institutomharlhon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-card rounded-sm border border-border hover:border-accent transition-colors group rounded-xl"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                      <Instagram className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground group-hover:text-accent transition-colors">
                        Instagram
                      </div>
                      <div className="text-sm text-muted-foreground">
                        @institutomharlhon
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-primary text-primary-foreground p-6 rounded-xl">
                <h4 className="font-serif font-semibold text-accent mb-3">
                  Horário de Atendimento
                </h4>
                <p className="text-sm text-primary-foreground/90">
                  Segunda a Sexta: 9h às 18h<br />
                  Sábados: 9h às 13h
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
