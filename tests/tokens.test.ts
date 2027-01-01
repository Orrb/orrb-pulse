import { describe, expect, it } from "vitest";
import {
  currency,
  contrast,
  resolvePalette,
  normalizePIN,
  maskSensitive,
  distance,
  duration,
  clamp,
  palettes,
} from "../packages/design-kit/src/index";
describe("theme accessibility and style-independent colors", () => {
  it.each(["dark", "light"] as const)(
    "text and action contrast in %s",
    (mode) => {
      const p = resolvePalette(mode);
      expect(contrast(p.text, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(p.secondary, p.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(p.primary, p.onPrimary)).toBeGreaterThanOrEqual(4.5);
    },
  );
  it("chooses contrasting accent foreground", () => {
    for (const c of ["#000000", "#FFFFFF", "#5472EF", "#FF4477"]) {
      const p = resolvePalette("dark", c);
      expect(contrast(p.primary, p.onPrimary)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it("rejects invalid accent syntax", () =>
    expect(resolvePalette("light", "not-a-color").primary).toBe(
      palettes.light.primary,
    ));
});
describe("formatters", () => {
  it("formats Indian currency", () =>
    expect(currency(123456)).toContain("1,23,456"));
  it("normalizes PIN without retaining other characters", () =>
    expect(normalizePIN("a1 2 x3-456", 4)).toBe("1234"));
  it("masks sensitive strings by default", () =>
    expect(maskSensitive("1234")).toBe("••••"));
  it("formats distance and duration", () => {
    expect(distance(0.45)).toBe("450 m");
    expect(duration(75)).toBe("1 h 15 min");
  });
  it("clamps controls", () => {
    expect(clamp(105, 0, 100)).toBe(100);
    expect(clamp(-2, 0, 100)).toBe(0);
  });
});
