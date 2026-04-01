import LogoIcon from "./LogoIcon";

const Footer = () => (
  <footer className="border-t bg-secondary/50">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <LogoIcon className="h-6 w-auto" />
            <span className="font-display text-base font-semibold text-foreground">
              Igreja Batista Reformada
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Um lugar para amar a Deus e as pessoas a ponto de nos tornarmos família.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="font-display text-sm font-semibold text-foreground">Navegação</h4>
          <nav className="flex flex-col gap-2">
            {[
              { label: "Início", href: "/" },
              { label: "Nossa Programação", href: "/#programacao" },
              { label: "Nossos Ministérios", href: "/#ministerios" },
              { label: "Quem Somos", href: "/#quem-somos" },
              { label: "Nossas Mensagens", href: "/#mensagens" },
            ].map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-accent transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="space-y-4">
          <h4 className="font-display text-sm font-semibold text-foreground">Contato</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>contato@ibr.org.br</p>
            <p>(11) 99999-0000</p>
            <p>São Paulo, SP — Brasil</p>
            <p>Culto de Celebração aos domingos e sextas-feiras</p>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Igreja Batista Reformada. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
