import { z } from "zod";

export const preferredTimes = ["hoy", "mañana", "esta semana"] as const;

export const repairRequestSchema = z.object({
  customerName: z.string().trim().min(2, "Escribe tu nombre").max(100),
  phone: z
    .string()
    .trim()
    .min(6, "Escribe un teléfono válido")
    .max(30)
    .regex(/^[+0-9() .-]+$/, "Usa solo números y símbolos de teléfono"),
  address: z.string().trim().min(5, "Escribe la dirección de la reparación").max(240),
  serviceId: z.string().trim().min(1).max(80),
  serviceName: z.string().trim().min(1).max(120),
  problem: z.string().trim().min(1).max(200),
  preferredTime: z.enum(preferredTimes),
  urgent: z.boolean(),
  website: z.string().max(200).optional(),
});

export type RepairRequestInput = z.infer<typeof repairRequestSchema>;
