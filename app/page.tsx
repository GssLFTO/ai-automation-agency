import { Section } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { ContactForm } from "@/components/ContactForm";
import {
  Bot,
  Brain,
  Workflow,
  BadgeDollarSign,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const YOUTUBE_EMBED_URL = "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ";

export default function Home() {
  return (
    <main className="pb-24">
      {/* Hero */}
      <Section id="hero" className="pt-20 md:pt-28">
        <div className="text-center md:text-left flex flex-col items-center md:items-start gap-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-balance">
            Escala con Automatización Inteligente
            <span className="text-gold-400"> impulsada por IA</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl">
            Implementamos el 20% que genera el 80% del resultado: Lead Gen Agents, Customer Support Agents y
            flujos con n8n. Resultados en semanas, no meses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <CTAButton href="#formulario">Agenda tu consulta</CTAButton>
            <a
              href="#proceso"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-gold-700/40 text-zinc-100 hover:text-gold-200 hover:border-gold-400 transition-colors"
            >
              Ver nuestro proceso
            </a>
          </div>
        </div>
      </Section>

      {/* Proceso con video */}
      <Section id="proceso" className="py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold">
              Nuestro proceso
              <span className="block text-gold-400">rápido, claro y medible</span>
            </h2>
            <p className="mt-4 text-zinc-300">
              Diagnóstico ágil, prototipos en días y despliegue con documentación. Transparencia total y
              foco en métricas: leads, tiempo de resolución y ahorro en costos.
            </p>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-gold-700/30 bg-black">
            <iframe
              className="w-full h-full"
              src={YOUTUBE_EMBED_URL}
              title="Video de proceso (placeholder)"
              loading="lazy"
              referrerPolicy="no-referrer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </Section>

      {/* Beneficios */}
      <Section id="beneficios" className="py-24">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Beneficios clave</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {beneficios.map((b) => (
            <div
              key={b.title}
              className="p-6 rounded-2xl border border-gold-700/30 bg-night/40 hover:bg-night/60 transition-colors shadow-gold/10 hover:shadow-gold"
            >
              <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 mb-4 text-black">
                {<b.icon className="h-6 w-6" />}
              </div>
              <h3 className="text-xl font-semibold">{b.title}</h3>
              <p className="mt-2 text-zinc-300">{b.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Formulario */}
      <Section id="formulario" className="py-24">
        <ContactForm />
      </Section>
    </main>
  );
}

const beneficios = [
  {
    title: "Lead Gen Agents",
    desc: "Prospección automática, calificada y en escala para llenar tu pipeline sin aumentar headcount.",
    icon: Bot,
  },
  {
    title: "Customer Support Agents",
    desc: "Atención 24/7 con respuestas precisas, integradas a tu base de conocimiento y CRM.",
    icon: Brain,
  },
  {
    title: "Automatizaciones con n8n",
    desc: "Orquestamos tus procesos entre apps para eliminar tareas repetitivas y errores humanos.",
    icon: Workflow,
  },
  {
    title: "ROI acelerado",
    desc: "Enfoque en entregables que mueven la aguja: más leads, menor CAC, mayor retención.",
    icon: BadgeDollarSign,
  },
  {
    title: "Operación 24/7",
    desc: "Tu negocio no duerme: automatizaciones que trabajan sin pausas ni fricciones.",
    icon: Clock3,
  },
  {
    title: "Calidad y seguridad",
    desc: "Trazabilidad y controles. Diseñamos con principios de privacidad y consistencia.",
    icon: ShieldCheck,
  },
] as const;
