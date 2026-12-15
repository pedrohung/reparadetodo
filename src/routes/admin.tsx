import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Siren,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Brand } from "@/components/brand";
import {
  demoRequests,
  filterDemoRequests,
  requestStatuses,
  type DemoRequest,
  type RequestStatus,
} from "@/lib/admin-demo";

const adminSearchSchema = z.object({
  q: z.string().default("").catch(""),
  estado: z.string().default("todos").catch("todos"),
  urgencia: z.string().default("todas").catch("todas"),
});

export const Route = createFileRoute("/admin")({
  validateSearch: adminSearchSchema,
  head: () => ({
    meta: [
      { title: "Panel de solicitudes | ReparaDeTodo" },
      { name: "description", content: "Panel de demostración para gestionar solicitudes de reparación." },
      { property: "og:title", content: "Panel de solicitudes | ReparaDeTodo" },
      { property: "og:description", content: "Panel de demostración para gestionar solicitudes de reparación." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const statusStyles: Record<RequestStatus, string> = {
  nueva: "bg-primary-soft text-primary",
  contactado: "bg-accent text-accent-foreground",
  "visita programada": "bg-secondary text-secondary-foreground",
  "en reparación": "bg-espresso text-primary-foreground",
  terminada: "bg-success-soft text-success",
};

function StatusBadge({ status }: { status: RequestStatus }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold whitespace-nowrap capitalize ${statusStyles[status]}`}>{status}</span>;
}

function AdminPage() {
  const { q, estado, urgencia } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [requests, setRequests] = useState<DemoRequest[]>(demoRequests);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const safeStatus = ["todos", ...requestStatuses].includes(estado) ? estado : "todos";
  const safeUrgency = ["todas", "urgentes", "normales"].includes(urgencia) ? urgencia : "todas";
  const filteredRequests = filterDemoRequests(requests, q, safeStatus, safeUrgency);
  const selectedRequest = requests.find((request) => request.id === selectedId) ?? null;

  function updateStatus(id: string, status: RequestStatus) {
    setRequests((current) => current.map((request) => (request.id === id ? { ...request, status } : request)));
    toast.success("Estado actualizado en esta demostración");
  }

  function showDemoContact(channel: "teléfono" | "WhatsApp") {
    toast.info(`Contacto por ${channel} no conectado`, {
      description: "Los botones de esta maqueta no llaman a los números de demostración.",
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-10">
          <Brand />
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-accent px-3 py-1.5 text-xs font-extrabold text-accent-foreground sm:inline-flex">Datos de demostración</span>
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-bold transition-colors hover:bg-secondary"><ArrowLeft className="size-4" /> Volver a la web</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-eyebrow">Gestión de reparaciones</p>
            <h1 className="mt-3 font-display text-5xl leading-none tracking-tight sm:text-6xl">Solicitudes</h1>
            <p className="mt-3 text-lg text-muted-foreground">Una vista clara para saber qué necesita cada cliente.</p>
          </div>
          <div className="rounded-2xl border border-primary/20 bg-primary-soft px-4 py-3 text-sm font-bold text-primary">Maqueta funcional · sin datos reales</div>
        </div>

        <section className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Resumen de solicitudes de demostración">
          {[
            { label: "Solicitudes", value: requests.length, icon: ClipboardList },
            { label: "Nuevas", value: requests.filter((request) => request.status === "nueva").length, icon: CircleAlert },
            { label: "Urgentes", value: requests.filter((request) => request.urgent && request.status !== "terminada").length, icon: Siren },
            { label: "Terminadas", value: requests.filter((request) => request.status === "terminada").length, icon: CheckCircle2 },
          ].map((item) => (
            <div key={item.label} className="rounded-3xl border border-border bg-card p-4 sm:p-5">
              <item.icon className="size-5 text-primary" />
              <p className="mt-4 font-display text-4xl leading-none">{item.value}</p>
              <p className="mt-2 text-sm font-bold text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-[1.75rem] border border-border bg-card p-4 sm:p-5" aria-label="Filtros de solicitudes">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_15rem_13rem]">
            <label className="relative block">
              <span className="sr-only">Buscar solicitudes</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={q}
                onChange={(event) => navigate({ to: ".", search: (previous) => ({ ...previous, q: event.target.value }) })}
                placeholder="Buscar cliente, servicio o dirección"
                className="min-h-14 w-full rounded-2xl border border-input bg-background pr-4 pl-12 text-base font-medium outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/25"
              />
            </label>
            <label>
              <span className="sr-only">Filtrar por estado</span>
              <select
                value={safeStatus}
                onChange={(event) => navigate({ to: ".", search: (previous) => ({ ...previous, estado: event.target.value }) })}
                className="min-h-14 w-full rounded-2xl border border-input bg-background px-4 text-base font-bold outline-none focus:border-primary focus:ring-3 focus:ring-ring/25"
              >
                <option value="todos">Todos los estados</option>
                {requestStatuses.map((status) => <option key={status} value={status} className="capitalize">{status}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">Filtrar por urgencia</span>
              <select
                value={safeUrgency}
                onChange={(event) => navigate({ to: ".", search: (previous) => ({ ...previous, urgencia: event.target.value }) })}
                className="min-h-14 w-full rounded-2xl border border-input bg-background px-4 text-base font-bold outline-none focus:border-primary focus:ring-3 focus:ring-ring/25"
              >
                <option value="todas">Todas las urgencias</option>
                <option value="urgentes">Solo urgentes</option>
                <option value="normales">Sin urgencia</option>
              </select>
            </label>
          </div>
        </section>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-muted-foreground" role="status">{filteredRequests.length} solicitudes de demostración</p>
          {(q || safeStatus !== "todos" || safeUrgency !== "todas") && (
            <button type="button" onClick={() => navigate({ to: ".", search: { q: "", estado: "todos", urgencia: "todas" } })} className="min-h-11 rounded-xl px-3 text-sm font-bold text-primary underline underline-offset-4">Limpiar filtros</button>
          )}
        </div>

        <section className="mt-3 hidden overflow-hidden rounded-[1.75rem] border border-border bg-card md:block" aria-label="Listado de solicitudes">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead><tr className="border-b border-border bg-secondary text-xs font-extrabold tracking-wider text-muted-foreground uppercase"><th className="px-5 py-4">Cliente</th><th className="px-5 py-4">Servicio y problema</th><th className="px-5 py-4">Dirección</th><th className="px-5 py-4">Fecha</th><th className="px-5 py-4">Estado</th><th className="px-5 py-4"><span className="sr-only">Abrir detalle</span></th></tr></thead>
              <tbody className="divide-y divide-border">
                {filteredRequests.map((request) => (
                  <tr key={request.id} className="transition-colors hover:bg-primary-soft/40">
                    <td className="px-5 py-5"><button type="button" onClick={() => setSelectedId(request.id)} className="text-left"><span className="flex items-center gap-2 font-extrabold">{request.customer}{request.urgent && <Siren className="size-4 text-primary" aria-label="Urgente" />}</span><span className="mt-1 block text-sm text-muted-foreground">{request.phone}</span></button></td>
                    <td className="max-w-56 px-5 py-5"><p className="font-bold">{request.service}</p><p className="mt-1 text-sm text-muted-foreground">{request.problem}</p></td>
                    <td className="max-w-52 px-5 py-5 text-sm leading-relaxed">{request.address}</td>
                    <td className="px-5 py-5 text-sm whitespace-nowrap text-muted-foreground">{request.date}</td>
                    <td className="px-5 py-5">
                      <select aria-label={`Cambiar estado de ${request.customer}`} value={request.status} onChange={(event) => updateStatus(request.id, event.target.value as RequestStatus)} className={`min-h-10 rounded-full border-0 px-3 text-xs font-extrabold capitalize outline-none focus:ring-3 focus:ring-ring/30 ${statusStyles[request.status]}`}>
                        {requestStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-5"><button type="button" onClick={() => setSelectedId(request.id)} className="grid size-11 place-items-center rounded-full hover:bg-secondary" aria-label={`Ver solicitud de ${request.customer}`}><ChevronRight className="size-5" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-3 grid gap-3 md:hidden" aria-label="Listado de solicitudes">
          {filteredRequests.map((request) => (
            <article key={request.id} className="rounded-3xl border border-border bg-card p-5">
              <button type="button" onClick={() => setSelectedId(request.id)} className="w-full text-left">
                <div className="flex items-start justify-between gap-3"><div><h2 className="flex items-center gap-2 text-lg font-extrabold">{request.customer}{request.urgent && <Siren className="size-4 text-primary" />}</h2><p className="mt-1 text-sm text-muted-foreground">{request.phone}</p></div><ChevronRight className="size-5 shrink-0 text-primary" /></div>
                <div className="mt-4"><p className="font-bold">{request.service}</p><p className="mt-1 text-sm text-muted-foreground">{request.problem}</p></div>
                <p className="mt-3 flex items-start gap-2 text-sm"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{request.address}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="size-4" />{request.date}</p>
              </button>
              <div className="mt-4 border-t border-border pt-4"><StatusBadge status={request.status} /><label className="mt-3 block"><span className="sr-only">Cambiar estado de {request.customer}</span><select value={request.status} onChange={(event) => updateStatus(request.id, event.target.value as RequestStatus)} className="min-h-12 w-full rounded-xl border border-input bg-background px-3 text-base font-bold capitalize">{requestStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label></div>
            </article>
          ))}
        </section>

        {filteredRequests.length === 0 && <div className="mt-4 rounded-3xl border border-border bg-card p-10 text-center"><Search className="mx-auto size-8 text-primary" /><h2 className="mt-4 text-xl font-extrabold">No hay solicitudes con estos filtros</h2><p className="mt-2 text-muted-foreground">Prueba otra búsqueda o limpia los filtros.</p></div>}
      </main>

      <footer className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">Panel de demostración · Made by Astrum Shielda</footer>

      <Dialog.Root open={Boolean(selectedRequest)} onOpenChange={(open) => { if (!open) setSelectedId(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[80] bg-overlay backdrop-blur-sm" />
          {selectedRequest && (
            <Dialog.Content className="fixed top-1/2 left-1/2 z-[90] max-h-[92svh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2rem] bg-card p-6 shadow-2xl focus:outline-none sm:p-8">
              <Dialog.Close className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-border hover:bg-secondary" aria-label="Cerrar detalle"><X className="size-5" /></Dialog.Close>
              <p className="text-xs font-extrabold tracking-wider text-primary uppercase">{selectedRequest.id}</p>
              <Dialog.Title className="mt-3 pr-12 font-display text-5xl leading-none">{selectedRequest.customer}</Dialog.Title>
              <Dialog.Description className="mt-3 text-lg text-muted-foreground">{selectedRequest.service} · {selectedRequest.problem}</Dialog.Description>
              <div className="mt-5 flex flex-wrap items-center gap-2"><StatusBadge status={selectedRequest.status} />{selectedRequest.urgent && <span className="inline-flex items-center gap-1 rounded-full bg-destructive-soft px-3 py-1 text-xs font-extrabold text-destructive"><Siren className="size-3" /> Urgente</span>}</div>
              <dl className="mt-7 space-y-5 rounded-3xl bg-secondary p-5">
                <div><dt className="text-xs font-extrabold tracking-wider text-muted-foreground uppercase">Teléfono</dt><dd className="mt-1 text-lg font-bold">{selectedRequest.phone}</dd></div>
                <div><dt className="text-xs font-extrabold tracking-wider text-muted-foreground uppercase">Dirección</dt><dd className="mt-1 text-lg font-bold">{selectedRequest.address}</dd></div>
                <div><dt className="text-xs font-extrabold tracking-wider text-muted-foreground uppercase">Fecha</dt><dd className="mt-1 text-lg font-bold">{selectedRequest.date}</dd></div>
              </dl>
              <label className="mt-6 block text-sm font-extrabold">Estado de la solicitud<select value={selectedRequest.status} onChange={(event) => updateStatus(selectedRequest.id, event.target.value as RequestStatus)} className="mt-2 min-h-14 w-full rounded-2xl border border-input bg-background px-4 text-lg font-bold capitalize">{requestStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></label>
              <div className="mt-6 grid grid-cols-2 gap-3"><button type="button" onClick={() => showDemoContact("teléfono")} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-espresso font-extrabold text-primary-foreground"><Phone className="size-5" /> Llamar</button><button type="button" onClick={() => showDemoContact("WhatsApp")} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-whatsapp font-extrabold text-whatsapp-foreground"><MessageCircle className="size-5" /> WhatsApp</button></div>
              <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">Acciones simuladas: los teléfonos de esta pantalla son ficticios.</p>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
