import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import LogoIcon from "@/components/LogoIcon";

interface Evento {
  id: string; title: string; date: string; time: string; location: string; description: string; spots?: number; registrable: boolean;
}

const eventos: Evento[] = [
  { id: "1", title: "Culto Dominical", date: "Todo Domingo", time: "10h00", location: "Templo Principal", description: "Momento de adoração, pregação expositiva e comunhão. Escola Bíblica Dominical às 9h.", registrable: false },
  { id: "2", title: "Seminário de Casais", date: "12 de Abril, 2026", time: "19h00 — 21h30", location: "Salão de Eventos", description: "Um encontro especial para casais refletirem sobre o propósito bíblico do casamento.", spots: 40, registrable: true },
  { id: "3", title: "Estudo Bíblico Semanal", date: "Toda Quarta-feira", time: "19h30", location: "Sala de Estudos", description: "Estudo expositivo aprofundado das Escrituras, aberto a todos.", registrable: false },
  { id: "4", title: "Retiro da Juventude", date: "25–27 de Maio, 2026", time: "Sexta 18h — Domingo 14h", location: "Sítio Monte Hermom", description: "Fim de semana de comunhão, louvor e aprofundamento na Palavra para jovens de 15 a 30 anos.", spots: 60, registrable: true },
  { id: "5", title: "Conferência de Teologia", date: "14 de Junho, 2026", time: "09h00 — 17h00", location: "Templo Principal", description: "Dia inteiro de palestras sobre teologia reformada aplicada ao contexto brasileiro contemporâneo.", spots: 120, registrable: true },
];

const Agenda = () => {
  const [selectedEvent, setSelectedEvent] = useState<Evento | null>(null);
  const [formData, setFormData] = useState({ nome: "", email: "", telefone: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.email.trim()) { toast({ title: "Preencha os campos obrigatórios", variant: "destructive" }); return; }
    setSubmitting(true);
    setTimeout(() => {
      toast({ title: "Inscrição realizada!", description: `Você foi inscrito(a) em "${selectedEvent?.title}".` });
      setSelectedEvent(null);
      setFormData({ nome: "", email: "", telefone: "" });
      setSubmitting(false);
    }, 800);
  };

  return (
    <div>
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
            <LogoIcon className="h-12 mx-auto" />
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">Agenda</h1>
            <p className="text-muted-foreground max-w-md mx-auto">Confira nossos cultos, eventos e programações.</p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-4 max-w-3xl space-y-5">
          {eventos.map((evento, i) => (
            <motion.div key={evento.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground">{evento.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{evento.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-accent" />{evento.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-accent" />{evento.time}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-accent" />{evento.location}</span>
                    {evento.spots && <span className="flex items-center gap-1.5"><Users size={14} className="text-accent" />{evento.spots} vagas</span>}
                  </div>
                </div>
                {evento.registrable && (
                  <Button onClick={() => setSelectedEvent(evento)} className="bg-accent text-accent-foreground hover:bg-accent/90 shrink-0">Inscrever-se</Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Inscrição</DialogTitle>
            <DialogDescription>{selectedEvent?.title} — {selectedEvent?.date}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-2"><Label htmlFor="nome">Nome completo *</Label><Input id="nome" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} placeholder="Seu nome" required /></div>
            <div className="space-y-2"><Label htmlFor="email">E-mail *</Label><Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="seu@email.com" required /></div>
            <div className="space-y-2"><Label htmlFor="telefone">Telefone</Label><Input id="telefone" value={formData.telefone} onChange={(e) => setFormData({ ...formData, telefone: e.target.value })} placeholder="(11) 99999-0000" /></div>
            <Button type="submit" disabled={submitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">{submitting ? "Enviando..." : "Confirmar Inscrição"}</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Agenda;
