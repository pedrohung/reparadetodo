import { describe, expect, it } from "vitest";

import { demoRequests, filterDemoRequests } from "@/lib/admin-demo";

describe("Demo request filters", () => {
  it("searches across the service and problem", () => {
    const results = filterDemoRequests(demoRequests, "diferencial", "todos", "todas");
    expect(results.map((request) => request.id)).toEqual(["DEMO-1040"]);
  });

  it("filters by the editable status", () => {
    const results = filterDemoRequests(demoRequests, "", "nueva", "todas");
    expect(results.every((request) => request.status === "nueva")).toBe(true);
  });

  it("shows only urgent requests when requested", () => {
    const results = filterDemoRequests(demoRequests, "", "todos", "urgentes");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((request) => request.urgent)).toBe(true);
  });
});
