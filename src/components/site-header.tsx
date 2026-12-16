import { ArrowUpRight, Siren } from "lucide-react";

import { Brand } from "./brand";
import { useRepairRequest } from "./repair-request-provider";

export function SiteHeader() {
  const { openRequest } = useRepairRequest();

  return (
    <header className="absolute inset-x-0 top-0 z-30 text-primary-foreground">
      <div className="border-b border-primary-foreground/15 bg-espresso/60">
        <div className="mx-auto flex min-h-10 max-w-[1440px] items-center justify-center gap-2 px-4 text-center text-xs font-bold tracking-wide sm:justify-between sm:px-8 lg:px-12">
          <p className="flex items-center gap-2">
            <Siren className="size-4 text-primary" />
            <span>Urgencias 24 horas</span>
            <span className="hidden text-primary-foreground/60 sm:inline">· Barcelona y área metropolitana</span>
          </p>
          <p className="hidden text-primary-foreground/75 sm:block">Horario general: 8:00–20:00</p>
        </div>
      </div>
      <div className="mx-auto flex min-h-24 max-w-[1440px] items-center justify-between gap-6 border-b border-primary-foreground/10 bg-espresso/55 px-4 backdrop-blur-lg sm:px-8 lg:px-12">
        <Brand light />
        <nav className="hidden items-center gap-8 text-sm font-bold lg:flex" aria-label="Navegación principal">
          <a className="transition-colors hover:text-primary" href="#servicios">Servicios</a>
          <a className="transition-colors hover:text-primary" href="#como-funciona">Cómo funciona</a>
          <a className="transition-colors hover:text-primary" href="#cobertura">Cobertura</a>
          <a className="transition-colors hover:text-primary" href="#preguntas">Preguntas</a>
        </nav>
        <button
          type="button"
          data-testid="header-request-button"
          onClick={() => openRequest()}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 text-sm font-extrabold text-primary-foreground backdrop-blur-md transition-colors hover:bg-primary sm:min-h-13 sm:px-6"
        >
          Pedir reparación <ArrowUpRight className="size-4" />
        </button>
      </div>
    </header>
  );
}
