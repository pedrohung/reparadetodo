import { Link } from "@tanstack/react-router";

import logoIcon from "@/assets/reparadetodo-logo-icono.png.asset.json";

interface BrandProps {
  light?: boolean;
  linked?: boolean;
  footer?: boolean;
}

export function Brand({ light = false, linked = true, footer = false }: BrandProps) {
  const content = (
    <span className={`inline-flex items-center gap-3 ${light ? "rounded-2xl bg-card/95 px-3 py-2 shadow-sm" : ""}`}>
      <img
        src={logoIcon.url}
        alt=""
        width={980}
        height={980}
        className={`${footer ? "size-13" : "size-12"} shrink-0 object-contain`}
      />
      <span className="min-w-0 leading-none">
        <span className={`block font-display tracking-[-0.02em] ${footer ? "text-[1.55rem] sm:text-[1.75rem]" : "text-[1.75rem]"}`}>
          <span className="text-brand-navy">Repara</span><span className="text-brand-orange">DeTodo</span>
          {footer && <span className="text-brand-navy">.com · Barcelona</span>}
        </span>
        {!footer && (
          <span className="mt-1 block text-[0.58rem] font-bold tracking-[0.2em] text-muted-foreground uppercase">
            Barcelona · Hogar
          </span>
        )}
      </span>
    </span>
  );

  if (!linked) return content;

  return (
    <Link to="/" aria-label="ReparaDeTodo, ir al inicio" className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
      {content}
    </Link>
  );
}
