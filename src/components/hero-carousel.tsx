import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import washingImage from "@/assets/reparacion-lavadora.jpg.asset.json";
import fridgeImage from "@/assets/reparacion-nevera.jpg.asset.json";
import electricImage from "@/assets/instalacion-electrica.jpg.asset.json";
import plumbingImage from "@/assets/reparacion-fontaneria.jpg.asset.json";

import { SiteHeader } from "./site-header";
import { useRepairRequest } from "./repair-request-provider";

const slides = [
  {
    image: washingImage.url,
    alt: "Técnico reparando una lavadora en una vivienda de Barcelona",
    eyebrow: "Reparación de lavadoras",
    title: "Cuando se para,\nnos movemos.",
    description: "Diagnóstico claro y reparación de electrodomésticos en tu domicilio.",
    serviceId: "lavadoras",
  },
  {
    image: fridgeImage.url,
    alt: "Técnica reparando una nevera en una cocina",
    eyebrow: "Reparación de neveras",
    title: "Que el frío\nno se pierda.",
    description: "Neveras y frigoríficos que no enfrían, pierden agua o hacen ruido.",
    serviceId: "neveras",
  },
  {
    image: electricImage.url,
    alt: "Electricista realizando una instalación en un cuadro eléctrico",
    eyebrow: "Instalación eléctrica",
    title: "Tu casa,\nbien conectada.",
    description: "Averías, enchufes, iluminación y nuevas instalaciones eléctricas.",
    serviceId: "electricidad",
  },
  {
    image: plumbingImage.url,
    alt: "Técnica reparando la fontanería de un lavabo",
    eyebrow: "Fontanería",
    title: "El agua,\nsolo donde toca.",
    description: "Fugas, atascos, grifos y pequeñas instalaciones sin dar rodeos.",
    serviceId: "fontaneria",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { openRequest } = useRepairRequest();

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [playing]);

  const currentSlide = slides[active] ?? slides[0]!;

  return (
    <section
      className="relative isolate min-h-[760px] overflow-hidden bg-espresso text-primary-foreground"
      aria-roledescription="carrusel"
      aria-label="Servicios destacados de ReparaDeTodo"
      onTouchStart={() => setPlaying(false)}
    >
      <SiteHeader />
      <div className="absolute inset-0 -z-20">
        {slides.map((slide, index) => (
          <img
            key={slide.image}
            src={slide.image}
            alt={index === active ? slide.alt : ""}
            width={1792}
            height={1008}
            fetchPriority={index === 0 ? "high" : "low"}
            loading={index === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 size-full object-cover object-[65%_center] transition-opacity duration-1000 ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={index !== active}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-[var(--gradient-hero)]" />
      <div className="absolute inset-0 -z-10 bg-[var(--gradient-hero-mobile)] md:hidden" />

      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pt-44 pb-56 sm:px-8 sm:pb-28 lg:justify-center lg:px-12 lg:pt-36 lg:pb-36">
        <div key={active} className="max-w-4xl animate-hero-copy">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <p className="text-xs font-extrabold tracking-[0.2em] text-primary-foreground/85 uppercase sm:text-sm">
              {currentSlide.eyebrow}
            </p>
          </div>
          <h1 className="mt-6 font-display text-[clamp(4rem,9vw,8.6rem)] leading-[0.82] tracking-[-0.045em] whitespace-pre-line text-balance">
            {currentSlide.title}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/78 sm:text-xl">
            {currentSlide.description}
          </p>
          <button
            type="button"
            data-testid="hero-request-button"
            onClick={() => openRequest(currentSlide.serviceId)}
            className="group mt-9 inline-flex min-h-[4.75rem] w-full items-center justify-between gap-6 rounded-2xl bg-primary px-6 text-left text-xl font-extrabold text-primary-foreground shadow-[var(--shadow-cta)] transition-all hover:bg-primary-strong sm:w-auto sm:min-w-[21rem] sm:px-8"
          >
            Pedir reparación
            <span className="grid size-11 place-items-center rounded-full bg-primary-foreground/15 transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-6" />
            </span>
          </button>
        </div>

        <div className="absolute right-5 bottom-28 left-5 flex items-end justify-between gap-4 sm:right-8 sm:left-8 md:bottom-8 lg:right-12 lg:left-12">
          <a
            href="#servicios"
            className="hidden items-center gap-3 text-xs font-bold tracking-[0.16em] text-primary-foreground/60 uppercase transition-colors hover:text-primary-foreground md:flex"
          >
            <ArrowDown className="size-4" /> Ver todos los servicios
          </a>
          <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end">
            <div className="flex items-center gap-2" role="group" aria-label="Elegir escena">
              {slides.map((slide, index) => (
                <button
                  key={slide.eyebrow}
                  type="button"
                  onClick={() => {
                    setActive(index);
                    setPlaying(false);
                  }}
                  className="group grid min-h-12 min-w-12 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  aria-label={`Ver ${slide.eyebrow}`}
                  aria-pressed={index === active}
                >
                  <span className={`block h-2 rounded-full transition-all ${index === active ? "w-10 bg-primary" : "w-5 bg-primary-foreground/45 group-hover:bg-primary-foreground"}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary-foreground/25 px-4 text-xs font-bold text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              {playing ? "Pausar" : "Reproducir"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
