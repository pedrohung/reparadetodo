import { MessageCircle, Phone, Wrench } from "lucide-react";
import { toast } from "sonner";

import { useRepairRequest } from "./repair-request-provider";

function showPendingContact(channel: "teléfono" | "WhatsApp") {
  toast.info(`El número de ${channel} se añadirá próximamente.`, {
    description: "Ya puedes enviar tu solicitud con el botón “Pedir reparación”.",
  });
}

export function MobileContactBar() {
  const { openRequest } = useRepairRequest();

  return (
    <div data-testid="mobile-contact-bar" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_color-mix(in_oklab,var(--foreground)_12%,transparent)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => openRequest()}
          className="flex min-h-[4.25rem] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl bg-primary px-1 text-xs font-extrabold text-primary-foreground"
        >
          <Wrench className="size-5 shrink-0" />
          <span>Pedir reparación</span>
        </button>
        <button
          type="button"
          onClick={() => showPendingContact("teléfono")}
          title="Número de teléfono pendiente"
          className="flex min-h-[4.25rem] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl border border-border bg-card px-1 text-sm font-extrabold text-foreground"
        >
          <Phone className="size-5 shrink-0" />
          <span>Llamar</span>
        </button>
        <button
          type="button"
          onClick={() => showPendingContact("WhatsApp")}
          title="Número de WhatsApp pendiente"
          className="flex min-h-[4.25rem] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl bg-whatsapp px-1 text-sm font-extrabold text-whatsapp-foreground"
        >
          <MessageCircle className="size-5 shrink-0" />
          <span>WhatsApp</span>
        </button>
      </div>
      <p className="sr-only">Número de teléfono y WhatsApp pendiente de añadir.</p>
    </div>
  );
}
