import { motion } from "framer-motion";
import LogoIcon from "@/components/LogoIcon";

const Sobre = () => (
  <div>
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
          <LogoIcon className="h-12 mx-auto" />
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">Sobre Nós</h1>
          <p className="text-lg text-muted-foreground italic font-display">Mesma missão, novo momento</p>
        </motion.div>
      </div>
    </section>

    <section className="pb-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="prose prose-lg mx-auto space-y-6 text-foreground/80">
          <p className="text-lg leading-relaxed">A <strong className="text-foreground">Igreja Batista Reformada</strong> é uma comunidade de fé comprometida com a pregação fiel das Escrituras Sagradas e a vivência prática do evangelho da graça.</p>
          <p className="leading-relaxed">Fundada sobre os princípios da Reforma Protestante e da tradição batista, nossa igreja busca unir a solidez teológica reformada com o calor da vida comunitária.</p>
          <p className="leading-relaxed">Nossa visão é ser uma igreja que glorifica a Deus através da adoração reverente, do discipulado intencional, da comunhão genuína entre os membros e do serviço compassivo à comunidade ao nosso redor.</p>
          <p className="leading-relaxed">Vivemos um novo momento — com a mesma missão de sempre: proclamar a Cristo e fazer discípulos de todas as nações, ancorados na soberania de Deus e na suficiência da Sua graça.</p>
        </motion.div>
      </div>
    </section>

    <section className="pb-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground text-center">Documentário</h2>
          <p className="text-center text-muted-foreground max-w-md mx-auto">Conheça a história e o coração da nossa comunidade.</p>
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted shadow-lg">
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 rounded-full border-2 border-accent/30 flex items-center justify-center mx-auto">
                  <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-t-transparent border-b-transparent border-l-accent/50 ml-1" />
                </div>
                <p className="text-sm">Adicione a URL do vídeo do documentário</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-display text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
          Nossos Pilares
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Sola Scriptura", desc: "A Bíblia como única regra de fé e prática, suficiente para nos guiar em toda verdade." },
            { title: "Comunhão Genuína", desc: "Vida em comunidade com transparência, cuidado mútuo e crescimento conjunto na fé." },
            { title: "Missão Integral", desc: "Proclamação do evangelho aliada ao serviço compassivo, transformando vidas e comunidades." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="text-center space-y-3">
              <LogoIcon className="h-8 mx-auto opacity-40" />
              <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Sobre;
