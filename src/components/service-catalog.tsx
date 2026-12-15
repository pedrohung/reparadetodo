import { ArrowUpRight, ChevronDown, SearchCheck } from "lucide-react";
import { useState } from "react";

import { getServiceProblems, services, type ServiceCategory } from "@/lib/services";

import { useRepairRequest } from "./repair-request-provider";
import { ServiceIcon } from "./service-icon";

const groups: {
  id: ServiceCategory;
  eyebrow: string;
  title: string;
  description: string;
}[] = [
  {
    id: "appliances",
    eyebrow: "A · Electrodomésticos",
    title: "Reparación de electrodomésticos en Barcelona",
    description: "Abre cada aparato y elige lo que está pasando. Así llegará tu solicitud ya clasificada.",
  },
  {
    id: "home",
    eyebrow: "B · Tu hogar",
    title: "Reparaciones y mantenimiento del hogar",
    description: "Desde una fuga hasta un mueble por montar. Encuentra el problema sin lenguaje técnico.",
  },
];

export function ServiceCatalog() {
  const [openServices, setOpenServices] = useState<Set<string>>(() => new Set());
  const { openRequest } = useRepairRequest();

  function toggleService(id: string) {
    setOpenServices((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section id="servicios" className="scroll-mt-8 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-eyebrow">El catálogo</p>
            <h2 className="section-title mt-5">Dinos qué falla.<br />Nosotros preguntamos lo justo.</h2>
          </div>
          <div className="max-w-xl lg:justify-self-end">
            <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Elige un servicio, marca el problema y deja tus datos. No necesitas saber qué pieza ha fallado ni crear una cuenta.
            </p>
            <p className="mt-5 flex items-center gap-3 text-base font-bold text-primary">
              <SearchCheck className="size-6" /> También puedes elegir “No lo sé”.
            </p>
          </div>
        </div>

        <div className="mt-14 grid items-start gap-8 xl:grid-cols-2">
          {groups.map((group) => (
            <section key={group.id} className="rounded-[2rem] border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:p-6" aria-labelledby={`group-${group.id}`}>
              <div className="px-2 pt-3 pb-7 sm:px-4">
                <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">{group.eyebrow}</p>
                <h3 id={`group-${group.id}`} className="mt-3 font-display text-4xl leading-[0.98] tracking-tight sm:text-5xl">
                  {group.title}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{group.description}</p>
              </div>

              <div className="space-y-3">
                {services.filter((service) => service.category === group.id).map((service) => {
                  const isOpen = openServices.has(service.id);
                  const panelId = `problemas-${service.id}`;
                  return (
                    <article key={service.id} id={`servicio-${service.id}`} className={`overflow-hidden rounded-3xl border transition-colors ${isOpen ? "border-primary/35 bg-primary-soft" : "border-border bg-background"}`}>
                      <h4>
                        <button
                          type="button"
                          onClick={() => toggleService(service.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="grid min-h-24 w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-ring sm:p-5"
                        >
                          <span className={`grid size-13 place-items-center rounded-2xl ${isOpen ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}>
                            <ServiceIcon name={service.icon} className="size-6" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-lg leading-tight font-extrabold sm:text-xl">{service.name}</span>
                            <span className="mt-1.5 hidden text-sm leading-relaxed font-medium text-muted-foreground sm:block">{service.description}</span>
                          </span>
                          <ChevronDown className={`size-6 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                      </h4>
                      <div id={panelId} hidden={!isOpen} className="px-4 pb-4 sm:px-5 sm:pb-5">
                        <p className="mb-3 border-t border-primary/15 pt-4 text-xs font-extrabold tracking-[0.14em] text-muted-foreground uppercase">¿Qué le pasa?</p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {getServiceProblems(service).map((problem) => (
                            <button
                              key={problem}
                              type="button"
                              onClick={() => openRequest(service.id, problem)}
                              className="group flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-left text-base font-bold transition-colors hover:border-primary hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                              <span>{problem}</span>
                              <ArrowUpRight className="size-4 shrink-0 text-primary transition-transform group-hover:rotate-45" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
