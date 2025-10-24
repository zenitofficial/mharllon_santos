import logo from "../assets/slim_logo-removebg-preview.png";

const Footer = () => {

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>

              <div>
                <button onClick={() => scrollToSection("hero")}>
                  <img
                    src={logo}
                    alt="Logo IMS"
                    className={`transition-all duration-500 h-24 w-24 hover:scale-110 m-5`}
                  />
                </button>
              </div>

              <p className="text-sm text-primary-foreground/80">
                Excelência em Reabilitação Oral
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-accent">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#cursos" className="hover:text-accent transition-colors">
                    Cursos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-accent transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#diferenciais" className="hover:text-accent transition-colors">
                    Diferenciais
                  </a>
                </li>
                <li>
                  <a href="#contato" className="hover:text-accent transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-accent">Legal</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Política de Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Termos de Uso
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-accent/30 mb-8" />

          {/* Bottom Section */}
          <div className="text-center">
            <p className="text-sm text-primary-foreground/70">
              © {currentYear} Instituto Professor Mharlhon Santos — Excelência em Reabilitação Oral
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
