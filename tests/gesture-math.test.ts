import { describe, it, expect } from "vitest";
import {
  clampPosition,
  cropRect,
  distanceBetween,
  zoomBounds,
} from "../packages/pulse/src/components/gesture-math";
describe("gesture geometry", () => {
  it("clamps dragged points inside translated bounds", () =>
    expect(
      clampPosition(
        { x: 40, y: -99 },
        { minX: -10, maxX: 10, minY: -20, maxY: 20 },
      ),
    ).toEqual({ x: 10, y: -20 }));
  it("measures two-finger pinch distance", () =>
    expect(distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5));
  it("calculates zoom pan limits without empty gutter", () =>
    expect(zoomBounds(2, 100, 80)).toEqual({
      minX: -50,
      maxX: 50,
      minY: -40,
      maxY: 40,
    }));
  it("crops centered square within landscape image", () =>
    expect(cropRect(640, 400, 1, 0.8, { x: 0.5, y: 0.5 })).toEqual({
      originX: 160,
      originY: 40,
      width: 320,
      height: 320,
    }));
  it("clamps crop to image edges", () =>
    expect(cropRect(100, 100, 1, 0.5, { x: 0, y: 1 })).toEqual({
      originX: 0,
      originY: 50,
      width: 50,
      height: 50,
    }));
  it("preserves full image bounds when no ratio specified", () =>
    expect(cropRect(640, 400, undefined, 1, { x: 0.5, y: 0.5 })).toEqual({
      originX: 0,
      originY: 0,
      width: 640,
      height: 400,
    }));
});
