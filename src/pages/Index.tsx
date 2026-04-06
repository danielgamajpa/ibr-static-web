import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Handshake,
  Heart,
  Monitor,
  Music,
  PlayCircle,
  Radio,
  Users,
  Wrench,
  Youtube,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import LogoIcon from "@/components/LogoIcon";
import { useYoutubeVideos } from "@/hooks/use-youtube-videos";
import { Skeleton } from "@/components/ui/skeleton";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const schedule = [
  {
    day: "Domingos",
    summary: "Manhã de formação bíblica e noite de celebração comunitária.",
    items: [
      "Escola Bíblica Dominical — Didaquê e Adolescentes pela manhã",
      "Culto de Celebração às 10h",
      "Culto de Celebração às 18h",
    ],
  },
  {
    day: "Sextas-feiras",
    summary: "Encontros de oração, adoração reverente e vigília em família.",
    items: ["Culto de Celebração e Vigília às 19:30h"],
  },
];

const ministries = [
  { title: "Assistência Pastoral", description: "Cuidado, aconselhamento e acompanhamento espiritual com mansidão.", icon: Heart },
  { title: "Louvor", description: "Música a serviço da verdade, da reverência e da congregação.", icon: Music },
  { title: "Multimídia", description: "Som, transmissão e apoio visual para servir a igreja com excelência.", icon: Monitor },
  { title: "Infraestrutura", description: "Ordem, hospitalidade e preparo dos espaços para receber pessoas.", icon: Wrench },
  { title: "Recepção / Diaconia", description: "Acolhimento atento e serviço prático nos encontros da comunidade.", icon: Handshake },
  { title: "Mulheres e Casais", description: "Discipulado, comunhão e cuidado mútuo em cada estação da vida.", icon: Users },
];

const solas = [
  {
    title: "Sola Scriptura",
    description: "Recebemos as Escrituras como nossa autoridade suficiente, segura e final para fé e prática.",
  },
  {
    title: "Solus Christus",
    description: "Cristo é o único mediador, o centro da pregação e a esperança viva do seu povo.",
  },
  {
    title: "Sola Gratia",
    description: "A salvação é dom imerecido de Deus, do começo ao fim, para pecadores necessitados.",
  },
  {
    title: "Sola Fide",
    description: "Somos justificados somente pela fé, descansando inteiramente na obra perfeita de Jesus.",
  },
  {
    title: "Soli Deo Gloria",
    description: "Toda a vida da igreja existe para a glória de Deus, em adoração, comunhão e missão.",
  },
];

const Index = () => {
  const { videos, loading, error } = useYoutubeVideos(4);

  return (
    <div>
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover">
          <source src="/video_de_fundo.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.45)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/90" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="space-y-8">
            <div className="flex justify-center">
              <LogoIcon className="h-16 w-auto" />
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.06] tracking-tight text-primary md:text-7xl">
              Igreja Batista <br /> Reformada
            </h1>

            <p className="mx-auto max-w-3xl font-display text-lg italic tracking-wide text-primary/90 md:text-2xl">
              Amar a Deus, Amar as Pessoas e Ser Uma Família
            </p>

            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
              <Button asChild size="lg" className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#programacao">
                  Conheça nossa programação
                  <ArrowRight size={16} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/40 bg-background/10 text-primary hover:bg-background/20 hover:text-primary">
                <a href="#mensagens">Assista às mensagens</a>
              </Button>
            </div>

          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section id="programacao" className="scroll-mt-24 bg-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <motion.div {...reveal} className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Nossa Programação</h2>
            <p className="mt-3 text-muted-foreground">
              Ritmos simples, reverentes e consistentes para adorar, aprender e caminhar juntos.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {schedule.map((day, i) => (
                <motion.div key={day.day} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                  <Card className="h-full border-border/70 bg-card/90 shadow-sm">
                    <CardContent className="space-y-6 p-7">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-accent">
                          <CalendarDays size={16} />
                          <span>{day.day}</span>
                        </div>
                        <h3 className="font-display text-2xl text-foreground">Encontros que formam nossa vida comunitária</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{day.summary}</p>
                      </div>
                      <div className="space-y-3">
                        {day.items.map((item) => (
                          <div key={item} className="flex gap-3 rounded-lg border border-border/60 bg-secondary/40 px-4 py-3">
                            <Clock3 size={16} className="mt-0.5 shrink-0 text-accent" />
                            <p className="text-sm leading-relaxed text-foreground">{item}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }}>
              <Card className="overflow-hidden border-border/70 bg-background shadow-sm">
                <CardContent className="p-0">
                  <div className="border-b border-border/60 px-7 py-6">
                    <p className="text-xs uppercase tracking-[0.22em] text-accent">Bem-vindo à rotina da casa</p>
                    <h3 className="mt-3 font-display text-3xl text-foreground">Cultos, ensino e comunhão com centralidade em Cristo</h3>
                  </div>
                  <div className="space-y-5 p-7">
                    {[
                      "Escola Bíblica para formação doutrinária e discipulado prático.",
                      "Cultos de celebração com reverência, louvor congregacional e exposição bíblica.",
                      "Vigílias e encontros que fortalecem oração, serviço e vínculo comunitário.",
                    ].map((item) => (
                      <div key={item} className="flex gap-3">
                        <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                        <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
                      </div>
                    ))}
                    <Button asChild variant="link" className="px-0 text-accent">
                      <Link to="/agenda">Ver agenda institucional completa</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="ministerios" className="scroll-mt-24 py-24">
        <div className="container mx-auto px-4">
          <motion.div {...reveal} className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Nossos Ministérios</h2>
            <p className="mt-3 text-muted-foreground">
              Servimos o corpo de Cristo com dons diferentes, mas com o mesmo coração: amor, ordem e edificação.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ministries.map((ministry, i) => (
              <motion.div key={ministry.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}>
                <Card className="h-full border-border/70 bg-card/80 shadow-sm transition-colors hover:bg-card">
                  <CardContent className="space-y-5 p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/12 text-accent">
                        <ministry.icon size={20} />
                      </div>
                      <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Serviço</span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl text-foreground">{ministry.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{ministry.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="quem-somos" className="scroll-mt-24 bg-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <motion.div {...reveal} className="space-y-6">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.24em] text-accent">Quem Somos</p>
                <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                  Nossa identidade é reformada, devocional e comprometida com a vida da igreja local.
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Queremos formar discípulos que amem a verdade, sirvam com humildade e permaneçam juntos na graça de Deus.
                </p>
              </div>

              <div className="rounded-2xl border border-accent/30 bg-surface p-7 text-surface-foreground shadow-sm">
                <p className="text-xs uppercase tracking-[0.22em] text-accent">Afirmação central</p>
                <p className="mt-4 font-display text-2xl leading-relaxed">
                  “Deus nos salva pela graça e nos planta em um corpo; por isso, servimos com os dons recebidos e restauramos o irmão com mansidão.”
                </p>
              </div>
            </motion.div>

            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
              <Card className="border-border/70 bg-card/90 shadow-sm">
                <CardContent className="p-7">
                  <Accordion type="single" collapsible defaultValue="Sola Scriptura" className="w-full">
                    {solas.map((item) => (
                      <AccordionItem key={item.title} value={item.title} className="border-border/60">
                        <AccordionTrigger className="text-left font-display text-xl text-foreground hover:no-underline">
                          {item.title}
                        </AccordionTrigger>
                        <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="mensagens" className="scroll-mt-24 py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <motion.div {...reveal} className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">Nossas Mensagens</h2>
            <p className="mt-3 text-muted-foreground">
              Um espaço pensado para refletir a presença do canal @ibreformada, destacando transmissões, exposições bíblicas e mensagens recentes.
            </p>
          </motion.div>

          <motion.div {...reveal} className="overflow-hidden rounded-[2rem] border border-border/70 bg-card/90 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="flex min-h-[360px] flex-col justify-between bg-gradient-to-br from-accent/20 via-secondary to-background p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-destructive/90 px-3 py-1 text-xs font-medium text-destructive-foreground">
                    <Radio size={14} /> Ao Vivo
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs text-foreground">
                    <Youtube size={14} className="text-accent" /> @ibreformada · Atualizado agora
                  </span>
                </div>

                <div className="max-w-xl space-y-4">
                  <h3 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
                    Culto de Celebração — Cristo no centro da nossa esperança e comunhão.
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Quando a transmissão estiver ativa, este espaço assume protagonismo com destaque visual, chamada imediata e acesso rápido ao conteúdo ao vivo.
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button asChild className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                    <a href="https://www.youtube.com/@ibreformada" target="_blank" rel="noreferrer">
                      Assistir no YouTube
                      <ArrowRight size={16} />
                    </a>
                  </Button>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <PlayCircle size={18} className="text-accent" />
                    Exposição bíblica, louvor congregacional e participação da igreja.
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-6 border-t border-border/60 bg-background/40 p-8 lg:border-l lg:border-t-0">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-accent">Canal em destaque</p>
                  <h4 className="mt-3 font-display text-2xl text-foreground">Mensagens recentes, séries expositivas e transmissões especiais</h4>
                </div>
                <div className="space-y-4">
                  {[
                    "Pregações expositivas direto do canal @ibreformada no YouTube.",
                    "Transmissões ao vivo dos cultos de domingo e sexta-feira.",
                    "Séries bíblicas, estudos e mensagens especiais disponíveis gratuitamente."
                  ].map((item) => (
                    <div key={item} className="flex gap-3">
                      <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                      <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {loading && Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="h-full overflow-hidden border-border/70">
                <Skeleton className="aspect-video w-full" />
                <CardContent className="space-y-2 p-5">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}

            {error && (
              <p className="col-span-4 text-center text-sm text-muted-foreground">{error}</p>
            )}

            {!loading && !error && videos.map((video, i) => (
              <motion.a
                key={video.id}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.06 }}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noreferrer"
                className="group"
              >
                <Card className="h-full overflow-hidden border-border/70 bg-card/90 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                <div className="relative aspect-video overflow-hidden">
                    <img src={video.thumbnail} alt={video.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 flex items-center justify-center bg-background/30">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-background/45 text-primary backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                        <PlayCircle size={24} />
                      </div>
                    </div>
                    {/* ✅ Duração sobreposta no canto inferior direito */}
                    {video.duration && (
                      <span className="absolute bottom-2 right-2 rounded bg-background/80 px-1.5 py-0.5 text-xs font-medium text-foreground backdrop-blur-sm">
                        {video.duration}
                      </span>
                    )}
                  </div>
                  <CardContent className="space-y-2 p-5">
                    <h3 className="font-display text-xl leading-snug text-foreground transition-colors group-hover:text-accent line-clamp-2">
                      {video.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">{video.publishedAt}</p>
                      {video.duration && (
                        <span className="flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                          <Clock3 size={12} />
                          {video.duration}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section id="visite" className="scroll-mt-24 bg-surface py-24 text-surface-foreground">
        <div className="container mx-auto max-w-2xl px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
            <LogoIcon className="mx-auto h-10 opacity-30" />
            <h2 className="font-display text-3xl font-bold text-surface-foreground md:text-4xl">Venha nos visitar</h2>
            <p className="leading-relaxed text-surface-foreground/70">
              Se você procura uma comunidade para ouvir a Palavra, caminhar em comunhão e encontrar um lar espiritual, queremos receber você com alegria.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
              <Button asChild size="lg" className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/sobre">Saiba mais sobre a IBR</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="mt-4 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                <Link to="/agenda">Ver agenda</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;