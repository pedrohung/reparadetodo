export const requestStatuses = [
  "nueva",
  "contactado",
  "visita programada",
  "en reparación",
  "terminada",
] as const;

export type RequestStatus = (typeof requestStatuses)[number];

export interface DemoRequest {
  id: string;
  customer: string;
  phone: string;
  service: string;
  problem: string;
  address: string;
  urgent: boolean;
  date: string;
  status: RequestStatus;
}

export const demoRequests: DemoRequest[] = [
  { id: "DEMO-1041", customer: "Montserrat V.", phone: "600 000 001", service: "Lavadoras", problem: "No desagua", address: "Carrer de Mallorca, Barcelona", urgent: true, date: "15 dic 2026 · 09:40", status: "nueva" },
  { id: "DEMO-1040", customer: "Josep R.", phone: "600 000 002", service: "Electricidad", problem: "Salta el diferencial", address: "Sants-Montjuïc, Barcelona", urgent: true, date: "15 dic 2026 · 09:10", status: "contactado" },
  { id: "DEMO-1039", customer: "Carmen L.", phone: "600 000 003", service: "Neveras y frigoríficos", problem: "No enfría", address: "Gràcia, Barcelona", urgent: false, date: "15 dic 2026 · 08:35", status: "visita programada" },
  { id: "DEMO-1038", customer: "Andreu M.", phone: "600 000 004", service: "Fontanería", problem: "Grifo que gotea", address: "L'Hospitalet de Llobregat", urgent: false, date: "14 dic 2026 · 18:20", status: "en reparación" },
  { id: "DEMO-1037", customer: "Elena S.", phone: "600 000 005", service: "Manitas y montaje", problem: "Colgar cuadros o TV", address: "Eixample, Barcelona", urgent: false, date: "14 dic 2026 · 16:05", status: "nueva" },
  { id: "DEMO-1036", customer: "Ramon P.", phone: "600 000 006", service: "Cerrajería", problem: "Cambio de cerradura", address: "Badalona", urgent: false, date: "14 dic 2026 · 12:45", status: "terminada" },
];

export function filterDemoRequests(
  requests: DemoRequest[],
  query: string,
  status: string,
  urgency: string,
): DemoRequest[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("es");
  return requests.filter((request) => {
    const matchesQuery =
      !normalizedQuery ||
      `${request.customer} ${request.phone} ${request.service} ${request.problem} ${request.address}`
        .toLocaleLowerCase("es")
        .includes(normalizedQuery);
    const matchesStatus = status === "todos" || request.status === status;
    const matchesUrgency =
      urgency === "todas" ||
      (urgency === "urgentes" && request.urgent) ||
      (urgency === "normales" && !request.urgent);
    return matchesQuery && matchesStatus && matchesUrgency;
  });
}
