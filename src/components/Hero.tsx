import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-dentist.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'left',
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-start pt-20">
        <div className="max-w-4xl space-y-8 fade-in">
          {/* Logo placeholder */}
          <div className="inline-block mb-4">
            <div className="w-16 h-1 bg-accent" />
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Excelência que forma especialistas em{" "}
            <span className="text-accent">Reabilitação Oral</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 max-w-3xl font-light tracking-wide">
            {/* mx-auto removido. */}
            Instituto voltado ao aperfeiçoamento clínico e científico de profissionais da odontologia estética
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-start items-start pt-8">
            <Button
              onClick={() => scrollToSection("cursos")}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-8 py-6 text-lg gold-glow"
            >
              Conheça os cursos
            </Button>
            <Button
              onClick={() => scrollToSection("sobre")}
              size="lg"
              variant="outline"
              className="border-2 border-white text-primary hover:text-accent hover:bg-white font-medium px-8 py-6 text-lg"
            >
              Sobre o Professor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;