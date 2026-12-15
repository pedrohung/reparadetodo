import { MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

type ContactChannel = "phone" | "whatsapp";

function showPendingContact(channel: ContactChannel) {
  const label = channel === "phone" ? "teléfono" : "WhatsApp";
  toast.info(`El número de ${label} se añadirá próximamente.`, {
    description: "Ya puedes enviar tu solicitud con el botón “Pedir reparación”.",
  });
}

interface ContactButtonsProps {
  className?: string;
  light?: boolean;
}

export function ContactButtons({ className = "", light = false }: ContactButtonsProps) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      <button
        type="button"
        onClick={() => showPendingContact("phone")}
        title="Número de teléfono pendiente"
        className={`inline-flex min-h-16 items-center justify-center gap-3 rounded-2xl border px-5 text-lg font-extrabold transition-colors ${
          light
            ? "border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
            : "border-border bg-card text-foreground hover:bg-secondary"
        }`}
      >
        <Phone className="size-6 shrink-0" /> Llamar
      </button>
      <button
        type="button"
        onClick={() => showPendingContact("whatsapp")}
        title="Número de WhatsApp pendiente"
        className="inline-flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-whatsapp px-5 text-lg font-extrabold text-whatsapp-foreground transition-colors hover:bg-whatsapp-strong"
      >
        <MessageCircle className="size-6 shrink-0" /> WhatsApp
      </button>
    </div>
  );
}
