import { ContactButtons } from "./contact-buttons";

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_color-mix(in_oklab,var(--foreground)_12%,transparent)] backdrop-blur-xl md:hidden">
      <ContactButtons />
      <p className="sr-only">Número de teléfono y WhatsApp pendiente de añadir.</p>
    </div>
  );
}
