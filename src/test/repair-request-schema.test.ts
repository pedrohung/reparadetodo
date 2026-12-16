import { describe, expect, it } from "vitest";

import { repairRequestSchema } from "@/lib/repair-request-schema";

const validRequest = {
  customerName: "María",
  phone: "600 123 456",
  address: "Carrer de Provença 1, Barcelona",
  serviceId: "neveras",
  serviceName: "Neveras y frigoríficos",
  problem: "No enfría",
  preferredTime: "hoy",
  urgent: true,
  website: "",
} as const;

describe("Repair request validation", () => {
  it("accepts a complete request with a preferred day and urgency", () => {
    expect(repairRequestSchema.safeParse(validRequest).success).toBe(true);
  });

  it("rejects a phone containing letters", () => {
    const result = repairRequestSchema.safeParse({ ...validRequest, phone: "llámame" });
    expect(result.success).toBe(false);
  });

  it("requires a real service and problem selection", () => {
    const result = repairRequestSchema.safeParse({ ...validRequest, serviceId: "", problem: "" });
    expect(result.success).toBe(false);
  });
});
