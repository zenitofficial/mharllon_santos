import { Award, Users, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "+500", label: "Profissionais Formados" },
  { icon: Award, value: "98%", label: "Aprovação dos Alunos" },
  { icon: TrendingUp, value: "12 anos", label: "Experiência Clínica" },
];

const Differentials = () => {
  return (
    <section id="diferenciais" className="section-spacing bg-background">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="max-w-6xl mx-auto mb-24">
          <div className="text-center mb-16 fade-in">
            <div className="w-16 h-1 bg-accent mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Resultados que Comprovam Excelência
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="text-center p-8 bg-card border border-accent/20 rounded-sm fade-in hover:border-accent transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <div className="text-5xl font-serif font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Section */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-primary text-primary-foreground rounded-sm overflow-hidden shine">
            <div className="p-12 md:p-16 text-center relative z-10">
              <div className="w-32 h-32 border-2 border-accent rounded-full flex items-center justify-center mx-auto mb-8">
                <Award className="w-16 h-16 text-accent" />
              </div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-accent">
                Mais que cursos, uma experiência imersiva em excelência odontológica
              </h3>
              <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
                Ambiente de aprendizado completo com laboratórios modernos, acompanhamento personalizado e metodologia exclusiva desenvolvida ao longo de anos de prática clínica.
              </p>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 border border-accent/10 rounded-full transform translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 border border-accent/10 rounded-full transform -translate-x-1/2 translate-y-1/2" />
          </div>
        </div>

        {/* Mentorship CTA */}
        <div className="max-w-4xl mx-auto mt-16 text-center fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="bg-card border-2 border-accent p-12 rounded-sm relative overflow-hidden">
            <div className="absolute inset-0 shine" />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                Mentoria Exclusiva
              </h3>
              <p className="text-xl text-muted-foreground mb-8">
                Para poucos. Para quem busca o próximo nível.
              </p>
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-sm font-medium transition-all duration-300 gold-glow">
                Solicite Participação
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
