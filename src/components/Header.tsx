import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import LogoIcon from "./LogoIcon";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Programação", href: "/#programacao" },
  { label: "Ministérios", href: "/#ministerios" },
  { label: "Quem Somos", href: "/#quem-somos" },
  { label: "Mensagens", href: "/#mensagens" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2.5">
          <LogoIcon className="h-7 w-auto" />
          <span className="font-display text-lg font-semibold tracking-tight text-foreground">
            IBR
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                location.pathname === "/" && link.href === "/" ? "text-accent" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
          <Button asChild variant="outline" size="sm" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            <a href="/#visite">Planeje sua visita</a>
          </Button>
        </nav>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b">
          <nav className="flex flex-col items-center gap-4 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium ${
                  location.pathname === "/" && link.href === "/" ? "text-accent" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button asChild variant="outline" size="sm" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <a href="/#visite" onClick={() => setOpen(false)}>Planeje sua visita</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
