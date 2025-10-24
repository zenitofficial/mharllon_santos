import backgroundVideoUrl from '../assets/videoplayback.mp4';

const About = () => {
  return (
    <section id="sobre" className="section-spacing bg-primary relative overflow-hidden">

      {/* 1. VÍDEO E GRADIENTE DE FUNDO (Background Total) */}
      <div className="absolute inset-0 z-0">

        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster="/caminho/para/imagem-fallback.jpg"
        >
          <source src={backgroundVideoUrl} type="video/mp4" />
        </video>

        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(to left, rgba(0, 0, 0, 0.9) 30%, rgba(0, 0, 0, 0) 70%)',
          }}
        >
          {/* Partículas sutis agora dentro do bloco de fundo */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse" />
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
            <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
          </div>
        </div>

      </div>

      {/* 2. Conteúdo (Alinhado à Direita, Sobreposto ao Vídeo Escurecido) */}
      <div className="container mx-auto px-4 relative z-10 text-white">
        {/* text-white adicionado para garantir o contraste */}

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

          {/* Espaçador Vazio (Ocupa a coluna da esquerda no Desktop) */}
          {/* No mobile, esta div será ignorada graças à ordem de leitura */}
          <div className="hidden md:block"></div>

          {/* Bloco de Conteúdo (Forçado para a direita no Desktop) */}
          <div className="space-y-6 fade-in md:col-start-2" style={{ animationDelay: "0.2s" }}>

            <div className="w-16 h-1 bg-accent" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-accent">
              Mais de uma década formando profissionais de excelência
            </h2>

            <div className="space-y-4 text-white/90 text-lg leading-relaxed">
              <p>
                Professor <span className="font-semibold text-accent">Mharlhon Santos</span> é especialista em Implantodontia, Prótese e Periodontia, e referência em reabilitação oral estética.
              </p>
              <p>
                Com experiência clínica e acadêmica, desenvolveu um método exclusivo que combina precisão científica e arte aplicada à odontologia.
              </p>
              <p>
                Seu compromisso é formar profissionais capazes de transformar sorrisos e vidas através da excelência técnica e visão humanizada.
              </p>
            </div>

            {/* Digital Signature Placeholder */}
            <div className="pt-4">
              <div className="inline-block">
                <div className="font-serif text-3xl text-accent italic">Mharlhon Santos</div>
                <div className="h-px bg-accent/50 mt-2" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
