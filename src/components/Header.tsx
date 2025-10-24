import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import logo from "../assets/slim_logo-removebg-preview.png";

// Lista dos itens de navegação
const navItems = [
  { id: "cursos", label: "Cursos" },
  { id: "sobre", label: "Sobre" },
  { id: "diferenciais", label: "Diferenciais" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Variável isMobileMenuOpen e sua lógica foram removidas

  useEffect(() => {
    const handleScroll = () => {
      // O scroll é detectado para o efeito de "floating"
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      // Remoção da chamada setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500
                ${!isScrolled
          ? "top-0 bg-gradient-to-b from-black/80 to-transparent border-transparent backdrop-blur/0"
          : "top-5 left-5 right-5 md:left-12 md:right-12 bg-primary/20 backdrop-blur-lg shadow-2xl border border-black/10 rounded-full"
        }
            `}
    >
      <nav
        className={`container mx-auto px-6 lg:px-8 transition-all duration-500 flex items-center justify-between 
                    ${isScrolled ? "py-3" : "py-6"}
                    ${isScrolled ? "" : ""} 

                `}
      >
        {/* Logo */}
        <div>
          <button onClick={() => scrollToSection("hero")}>
            <img
              src={logo}
              alt="Logo IMS"
              className={`transition-all duration-500 ${isScrolled ? "h-8" : "h-10"}`}
            />
          </button>
        </div>

        {/* Desktop Navigation (lg e acima) */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-base font-medium transition-colors duration-300 relative group text-white hover:text-accent`}
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}

          <Button
            onClick={() => scrollToSection("contato")}
            className="font-medium px-6 py-2 transition-all duration-300 rounded-full bg-accent hover:bg-accent/90 shadow-lg text-accent-foreground hover:scale-[1.02] border-none"
          >
            Contato
          </Button>
        </div>

        {/* Mobile Button (Botão de Contato Único no Mobile - md e abaixo) */}
        <div className="lg:hidden">
          <Button
            onClick={() => scrollToSection("contato")}
            className="font-medium px-4 py-2 transition-all duration-300 rounded-full bg-accent hover:bg-accent/90 shadow-lg text-accent-foreground hover:scale-[1.02] border-none text-sm"
          >
            Contato
          </Button>
        </div>
      </nav>
    </header>
  );
}
export default Header;