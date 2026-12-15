import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { repairRequestSchema } from "./repair-request-schema";

export const createRepairRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => repairRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inserted, error } = await supabaseAdmin
      .from("repair_requests")
      .insert({
        customer_name: data.customerName,
        phone: data.phone,
        address: data.address,
        service_id: data.serviceId,
        service_name: data.serviceName,
        problem: data.problem,
        preferred_time: data.preferredTime,
        urgent: data.urgent,
      })
      .select("id")
      .single();

    if (error || !inserted) {
      return { ok: false as const };
    }

    if (data.website) {
      return { ok: true as const };
    }

    await notifyOwner(
      {
        subject: "Nueva solicitud de reparación en ReparaDeTodo",
        text: [
          `Nombre: ${data.customerName}`,
          `Teléfono: ${data.phone}`,
          `Dirección: ${data.address}`,
          `Servicio: ${data.serviceName}`,
          `Problema: ${data.problem}`,
          `Cuándo: ${data.preferredTime}`,
          `Urgencia: ${data.urgent ? "Sí" : "No"}`,
        ].join("\n"),
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `repair-request-${inserted.id}`,
      },
    );

    return { ok: true as const };
  });
