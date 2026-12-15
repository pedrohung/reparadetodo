import { Link } from "@tanstack/react-router";
import { Wrench } from "lucide-react";

interface BrandProps {
  light?: boolean;
  linked?: boolean;
}

export function Brand({ light = false, linked = true }: BrandProps) {
  const content = (
    <span className="inline-flex items-center gap-3">
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
          light ? "bg-primary text-primary-foreground" : "bg-primary text-primary-foreground"
        }`}
        aria-hidden="true"
      >
        <Wrench className="size-5" strokeWidth={2.4} />
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={`block font-display text-[1.75rem] tracking-[-0.02em] ${
            light ? "text-primary-foreground" : "text-foreground"
          }`}
        >
          Repara<span className="text-primary">DeTodo</span>
        </span>
        <span
          className={`mt-1 block text-[0.58rem] font-bold tracking-[0.2em] uppercase ${
            light ? "text-primary-foreground/65" : "text-muted-foreground"
          }`}
        >
          Barcelona · Hogar
        </span>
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
