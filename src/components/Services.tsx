import { Card } from "@/components/ui/card";
import { Smile, Users, Award, Sparkles } from "lucide-react";
import implantImage from "@/assets/implantodontia.jpg";
import proteseImage from "@/assets/protese.jpg";
import perioImage from "@/assets/periodontia.jpg";
import esteticaImage from "@/assets/estetica.jpg";

const services = [
  {
    title: "Implantodontia",
    description: "Técnicas avançadas em reabilitação com implantes dentários",
    image: implantImage,
    icon: Smile,
  },
  {
    title: "Prótese Dentária",
    description: "Especialização em próteses fixas, removíveis e sobre implantes",
    image: proteseImage,
    icon: Award,
  },
  {
    title: "Periodontia",
    description: "Tratamento e prevenção de doenças periodontais",
    image: perioImage,
    icon: Users,
  },
  {
    title: "Estética Avançada",
    description: "Odontologia estética com protocolos exclusivos",
    image: esteticaImage,
    icon: Sparkles,
  },
];

const Services = () => {
  return (
    <section id="cursos" className="section-spacing bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 fade-in">
          <div className="w-16 h-1 bg-accent mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Cursos e Especializações
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Programas de excelência para profissionais que buscam o próximo nível
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group overflow-hidden bg-card border-border hover:border-accent transition-all duration-300 cursor-pointer fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Icon className="w-8 h-8 text-accent mb-2" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-serif font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                  <button className="mt-4 text-accent font-medium hover:underline inline-flex items-center gap-2">
                    Saiba Mais
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
