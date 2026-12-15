import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  House,
  MapPin,
  MessageSquareText,
  PhoneCall,
  ShieldCheck,
  Siren,
  Wrench,
} from "lucide-react";

import { Brand } from "./brand";
import { ContactButtons } from "./contact-buttons";
import { useRepairRequest } from "./repair-request-provider";

const faqs = [
  {
    question: "¿Trabajáis en todo Barcelona?",
    answer: "Sí, atendemos Barcelona ciudad y su área metropolitana. Al enviar la solicitud, indícanos la dirección para poder organizar la visita.",
  },
  {
    question: "¿Y si no sé qué avería tiene?",
    answer: "No pasa nada. Elige “No lo sé, que lo revise el técnico” dentro del servicio y cuéntanos dónde está el aparato o la reparación.",
  },
  {
    question: "¿Necesito crear una cuenta?",
    answer: "No. Solo te pedimos el nombre, un teléfono, la dirección y cuándo te viene bien. Sin contraseñas ni registro.",
  },
  {
    question: "¿Atendéis urgencias por la noche?",
    answer: "Sí, las urgencias están disponibles las 24 horas. El horario general de atención es de 8:00 a 20:00.",
  },
  {
    question: "¿Qué ocurre después de enviar la solicitud?",
    answer: "Verás una confirmación con el resumen y el teléfono que has escrito. Usaremos ese número para ponernos en contacto contigo.",
  },
];

export function TrustStrip() {
  return (
    <section className="border-b border-border bg-card" aria-label="Información de atención">
      <div className="mx-auto grid max-w-[1440px] sm:grid-cols-3 sm:px-8 lg:px-12">
        {[
          { icon: House, title: "En tu domicilio", text: "Barcelona y área metropolitana" },
          { icon: Clock3, title: "De 8:00 a 20:00", text: "Horario general de atención" },
          { icon: Siren, title: "Urgencias 24 horas", text: "Cuando no puede esperar" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-4 border-b border-border px-5 py-6 last:border-b-0 sm:border-r sm:border-b-0 sm:px-6 sm:last:border-r-0">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><item.icon className="size-5" /></span>
            <div><h2 className="font-extrabold">{item.title}</h2><p className="mt-1 text-sm text-muted-foreground">{item.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { openRequest } = useRepairRequest();
  const steps = [
    { icon: Wrench, title: "Cuéntanos qué pasa", text: "Elige el servicio y el problema. Si no lo sabes, también puedes decirlo." },
    { icon: PhoneCall, title: "Hablamos contigo", text: "Dejas tu teléfono y dirección para que podamos contactar y organizar la visita." },
    { icon: ClipboardCheck, title: "Revisamos la avería", text: "El técnico revisa el problema y te explica el trabajo que necesita." },
  ];
  return (
    <section id="como-funciona" className="scroll-mt-8 bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div><p className="section-eyebrow">Sin complicaciones</p><h2 className="section-title mt-5">Tres pasos.<br />Y ya está.</h2></div>
          <button type="button" onClick={() => openRequest()} className="inline-flex min-h-14 items-center justify-center gap-3 self-start rounded-full bg-espresso px-6 font-extrabold text-primary-foreground transition-colors hover:bg-espresso-light md:self-auto">
            Empezar ahora <ArrowUpRight className="size-5" />
          </button>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-7 sm:p-9">
              <span className="absolute top-3 right-6 font-display text-[7rem] leading-none text-primary/10" aria-hidden="true">0{index + 1}</span>
              <span className="relative grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground"><step.icon className="size-7" /></span>
              <h3 className="relative mt-10 font-display text-4xl tracking-tight">{step.title}</h3>
              <p className="relative mt-4 max-w-sm text-lg leading-relaxed text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EmergencySection() {
  const { openRequest } = useRepairRequest();
  return (
    <section id="urgencias" className="bg-espresso py-20 text-primary-foreground sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-12">
        <div>
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.2em] text-primary uppercase"><Siren className="size-5" /> Urgencias 24 horas</p>
          <h2 className="mt-6 max-w-4xl font-display text-6xl leading-[0.9] tracking-tight sm:text-8xl">Hay averías que no entienden de horarios.</h2>
        </div>
        <div className="lg:pl-8">
          <p className="text-xl leading-relaxed text-primary-foreground/70">Una fuga, una puerta que no se puede abrir o una nevera parada. Marca “Sí, es urgente” en tu solicitud para dejarlo claro desde el principio.</p>
          <button type="button" onClick={() => openRequest()} className="mt-8 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl bg-primary px-7 text-lg font-extrabold text-primary-foreground transition-colors hover:bg-primary-strong sm:w-auto">
            Pedir una urgencia <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function CoverageSection() {
  return (
    <section id="cobertura" className="scroll-mt-8 overflow-hidden bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12">
        <div className="relative min-h-[390px] overflow-hidden rounded-[2rem] bg-primary-soft p-8 sm:min-h-[470px] sm:p-12">
          <div className="absolute -right-16 -bottom-24 size-[28rem] rounded-full border-[60px] border-primary/10" aria-hidden="true" />
          <MapPin className="absolute right-8 bottom-8 size-56 text-primary/15 sm:size-72" strokeWidth={0.7} aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-extrabold text-primary"><MapPin className="size-4" /> Zona de cobertura</span>
            <p className="mt-10 max-w-sm font-display text-6xl leading-[0.9] tracking-tight text-espresso sm:text-7xl">Barcelona,<br />cerca de ti.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Barcelona ciudad", "Área metropolitana"].map((area) => <span key={area} className="rounded-full border border-primary/20 bg-card/60 px-4 py-2 text-sm font-bold">{area}</span>)}
            </div>
          </div>
        </div>
        <div className="lg:pl-10">
          <p className="section-eyebrow">Dónde trabajamos</p>
          <h2 className="section-title mt-5">Del aparato al hogar.<br />De tu casa a nuestra ruta.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">Atendemos solicitudes en toda la ciudad de Barcelona y su área metropolitana, tanto para electrodomésticos como para reparaciones y mantenimiento del hogar.</p>
          <ul className="mt-8 space-y-4 text-lg font-semibold">
            {["Reparaciones a domicilio", "Horario general de 8:00 a 20:00", "Urgencias disponibles las 24 horas"].map((item) => <li key={item} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-success-soft text-success"><Check className="size-4" /></span>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="preguntas" className="scroll-mt-8 bg-card py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-12">
        <div><p className="section-eyebrow">Preguntas frecuentes</p><h2 className="section-title mt-5">Antes de pedir,<br />lo esencial.</h2><MessageSquareText className="mt-10 size-16 text-primary/35" strokeWidth={1.2} /></div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group" open={index === 0}>
              <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-lg font-extrabold marker:hidden sm:text-xl">
                {faq.question}<span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-primary"><ChevronDown className="size-5 transition-transform group-open:rotate-180" /></span>
              </summary>
              <p className="max-w-2xl pr-12 pb-6 text-lg leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { openRequest } = useRepairRequest();
  return (
    <section id="contacto" className="bg-primary-soft py-20 sm:py-28">
      <div className="mx-auto max-w-[1100px] px-5 text-center sm:px-8">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary text-primary-foreground"><ShieldCheck className="size-8" /></span>
        <p className="section-eyebrow mt-8">Hablemos de tu reparación</p>
        <h2 className="mt-5 font-display text-6xl leading-[0.9] tracking-tight text-balance sm:text-8xl">Lo que falla en casa,<br />empieza aquí.</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">Envía tu solicitud en tres pasos. También encontrarás los botones de llamada y WhatsApp; el número se añadirá próximamente.</p>
        <div className="mx-auto mt-9 max-w-md">
          <button type="button" onClick={() => openRequest()} className="inline-flex min-h-[4.75rem] w-full items-center justify-center gap-3 rounded-2xl bg-primary px-8 text-xl font-extrabold text-primary-foreground shadow-[var(--shadow-cta)] transition-colors hover:bg-primary-strong">Pedir reparación <ArrowUpRight className="size-6" /></button>
          <ContactButtons className="mt-4" />
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-espresso pt-14 pb-32 text-primary-foreground md:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 md:grid-cols-3 md:items-start">
          <div><Brand light /><p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/60">Reparación de electrodomésticos y mantenimiento del hogar en Barcelona.</p></div>
          <div><p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">Contacto</p><p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">Teléfono y WhatsApp pendientes de añadir.<br />Horario: 8:00–20:00.<br />Urgencias: 24 horas.</p></div>
          <div className="md:text-right"><p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">Acceso</p><Link to="/admin" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-foreground/70 underline decoration-primary-foreground/30 underline-offset-4 hover:text-primary-foreground">Panel de demostración <ArrowUpRight className="size-4" /></Link></div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between"><p>© ReparaDeTodo.com · Barcelona</p><p className="font-semibold tracking-wide">Made by Astrum Shielda</p></div>
      </div>
    </footer>
  );
}
