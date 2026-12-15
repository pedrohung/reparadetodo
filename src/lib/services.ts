export type ServiceCategory = "appliances" | "home";

export type ServiceIconName =
  | "refrigerator"
  | "washing"
  | "dishwasher"
  | "oven"
  | "dryer"
  | "air"
  | "waterHeater"
  | "hood"
  | "microwave"
  | "smallAppliance"
  | "plumbing"
  | "electricity"
  | "painting"
  | "drywall"
  | "carpentry"
  | "masonry"
  | "locksmith"
  | "handyman";

export interface RepairService {
  id: string;
  name: string;
  category: ServiceCategory;
  icon: ServiceIconName;
  description: string;
  problems: string[];
}

export const OTHER_PROBLEM = "Otro problema";
export const UNKNOWN_PROBLEM = "No lo sé, que lo revise el técnico";

export const services: RepairService[] = [
  {
    id: "neveras",
    name: "Neveras y frigoríficos",
    category: "appliances",
    icon: "refrigerator",
    description: "Revisión de temperatura, fugas, ruidos y cierre de puerta.",
    problems: [
      "No enfría",
      "Enfría demasiado o congela",
      "Hace ruido",
      "Pierde agua",
      "No arranca",
      "La puerta no cierra",
      "Escarcha excesiva",
    ],
  },
  {
    id: "lavadoras",
    name: "Lavadoras",
    category: "appliances",
    icon: "washing",
    description: "Soluciones para centrifugado, desagüe, fugas y bloqueos.",
    problems: [
      "No centrifuga",
      "No desagua",
      "Pierde agua",
      "No arranca",
      "Hace ruido o vibra",
      "No llena",
      "Puerta bloqueada",
    ],
  },
  {
    id: "lavavajillas",
    name: "Lavavajillas",
    category: "appliances",
    icon: "dishwasher",
    description: "Limpieza, desagüe, fugas y problemas de puesta en marcha.",
    problems: ["No limpia bien", "No desagua", "Pierde agua", "No arranca", "Deja restos"],
  },
  {
    id: "cocinas-hornos",
    name: "Cocinas y hornos",
    category: "appliances",
    icon: "oven",
    description: "Calor, encendido, temperatura, puertas y vitrocerámicas.",
    problems: [
      "No calienta",
      "No enciende",
      "Temperatura irregular",
      "La puerta no cierra",
      "La vitrocerámica no funciona",
    ],
  },
  {
    id: "secadoras",
    name: "Secadoras",
    category: "appliances",
    icon: "dryer",
    description: "Revisión de secado, giro, temperatura y ruidos.",
    problems: ["No seca", "No gira", "Hace ruido", "No calienta"],
  },
  {
    id: "aire-acondicionado",
    name: "Aire acondicionado",
    category: "appliances",
    icon: "air",
    description: "Rendimiento, fugas, ruidos, olores y mantenimiento.",
    problems: ["No enfría", "Pierde agua", "Hace ruido", "Mal olor", "Mantenimiento o recarga"],
  },
  {
    id: "calentadores-termos",
    name: "Calentadores y termos",
    category: "appliances",
    icon: "waterHeater",
    description: "Agua caliente, fugas, piloto y presión.",
    problems: ["No calienta el agua", "Pierde agua", "El piloto no enciende", "Baja presión"],
  },
  {
    id: "campanas",
    name: "Campanas extractoras",
    category: "appliances",
    icon: "hood",
    description: "Aspiración, ruidos e iluminación.",
    problems: ["No aspira", "Hace ruido", "La luz no funciona"],
  },
  {
    id: "microondas",
    name: "Microondas",
    category: "appliances",
    icon: "microwave",
    description: "Calentamiento, plato giratorio y chispas.",
    problems: ["No calienta", "El plato no gira", "Hace chispas"],
  },
  {
    id: "pequenos-electrodomesticos",
    name: "Pequeños electrodomésticos",
    category: "appliances",
    icon: "smallAppliance",
    description: "Averías y cables de pequeños aparatos del hogar.",
    problems: ["No funciona", "Cable dañado"],
  },
  {
    id: "fontaneria",
    name: "Fontanería",
    category: "home",
    icon: "plumbing",
    description: "Fugas, atascos, grifos, cisternas e instalaciones.",
    problems: [
      "Fuga de agua",
      "Atasco",
      "Grifo que gotea",
      "Cisterna",
      "Presión baja",
      "Instalación de sanitarios",
    ],
  },
  {
    id: "electricidad",
    name: "Electricidad",
    category: "home",
    icon: "electricity",
    description: "Averías, cuadros, enchufes, iluminación e instalaciones.",
    problems: [
      "Sin luz",
      "Salta el diferencial",
      "Enchufes o interruptores",
      "Cuadro eléctrico",
      "Iluminación",
      "Instalación nueva",
    ],
  },
  {
    id: "pintura",
    name: "Pintura",
    category: "home",
    icon: "painting",
    description: "Pisos, habitaciones, retoques, humedad y alisado.",
    problems: ["Pintar piso o habitación", "Retoques", "Humedad en pared", "Alisado"],
  },
  {
    id: "pladur",
    name: "Pladur",
    category: "home",
    icon: "drywall",
    description: "Tabiques, techos, reparaciones y aislamiento.",
    problems: ["Tabique nuevo", "Falso techo", "Reparación de agujeros", "Aislamiento"],
  },
  {
    id: "carpinteria",
    name: "Carpintería",
    category: "home",
    icon: "carpentry",
    description: "Puertas, armarios, persianas y cerraduras.",
    problems: ["Puertas", "Armarios", "Persianas", "Cerraduras"],
  },
  {
    id: "albanileria",
    name: "Albañilería",
    category: "home",
    icon: "masonry",
    description: "Grietas, humedades, azulejos y pequeñas reformas.",
    problems: ["Grietas", "Humedades", "Azulejos", "Pequeñas reformas"],
  },
  {
    id: "cerrajeria",
    name: "Cerrajería",
    category: "home",
    icon: "locksmith",
    description: "Aperturas y cambios de cerradura o bombín.",
    problems: ["Apertura de puerta", "Cambio de cerradura", "Bombín"],
  },
  {
    id: "manitas-montaje",
    name: "Manitas y montaje",
    category: "home",
    icon: "handyman",
    description: "Muebles, cuadros, televisores y pequeños arreglos.",
    problems: ["Montar muebles", "Colgar cuadros o TV", "Pequeños arreglos"],
  },
];

export function getServiceById(id: string): RepairService | undefined {
  return services.find((service) => service.id === id);
}

export function getServiceProblems(service: RepairService): string[] {
  return [...service.problems, OTHER_PROBLEM, UNKNOWN_PROBLEM];
}
