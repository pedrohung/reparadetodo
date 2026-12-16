import { describe, expect, it } from "vitest";

import {
  getServiceById,
  getServiceProblems,
  OTHER_PROBLEM,
  services,
  UNKNOWN_PROBLEM,
} from "@/lib/services";

 describe("Service catalog", () => {
  it("contains every appliance and home service from the brief", () => {
    expect(services).toHaveLength(18);
    expect(services.filter((service) => service.category === "appliances")).toHaveLength(10);
    expect(services.filter((service) => service.category === "home")).toHaveLength(8);
  });

  it("adds both assisted choices to every service without duplicating its own problems", () => {
    for (const service of services) {
      const problems = getServiceProblems(service);
      expect(problems.slice(0, service.problems.length)).toEqual(service.problems);
      expect(problems.slice(-2)).toEqual([OTHER_PROBLEM, UNKNOWN_PROBLEM]);
      expect(new Set(problems).size).toBe(problems.length);
    }
  });

  it("resolves the services used by the hero scenes", () => {
    expect(getServiceById("lavadoras")?.name).toBe("Lavadoras");
    expect(getServiceById("neveras")?.name).toBe("Neveras y frigoríficos");
    expect(getServiceById("electricidad")?.name).toBe("Electricidad");
    expect(getServiceById("fontaneria")?.name).toBe("Fontanería");
  });
});
