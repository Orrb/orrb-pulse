export type Point = { x: number; y: number };
export type Bounds = { minX: number; maxX: number; minY: number; maxY: number };
export type CropRect = {
  originX: number;
  originY: number;
  width: number;
  height: number;
};
export function clamp(value: number, min: number, max: number): number {
  const lo = Number.isFinite(min) ? min : 0;
  const hi = Number.isFinite(max) ? Math.max(lo, max) : lo;
  return Math.min(Math.max(Number.isFinite(value) ? value : lo, lo), hi);
}
export function clampPosition(point: Point, bounds: Bounds): Point {
  return {
    x: clamp(point.x, bounds.minX, bounds.maxX),
    y: clamp(point.y, bounds.minY, bounds.maxY),
  };
}
export function zoomBounds(
  scale: number,
  width: number,
  height: number,
): Bounds {
  const x = Math.max(0, ((scale - 1) * width) / 2),
    y = Math.max(0, ((scale - 1) * height) / 2);
  return { minX: -x, maxX: x, minY: -y, maxY: y };
}
export function distanceBetween(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
export function cropRect(
  imageWidth: number,
  imageHeight: number,
  aspectRatio: number | undefined,
  fraction: number,
  center: Point,
): CropRect {
  const iw = Math.max(
      1,
      Math.floor(Number.isFinite(imageWidth) ? imageWidth : 1),
    ),
    ih = Math.max(
      1,
      Math.floor(Number.isFinite(imageHeight) ? imageHeight : 1),
    );
  const ratio =
    aspectRatio && Number.isFinite(aspectRatio) && aspectRatio > 0
      ? aspectRatio
      : iw / ih;
  const maxWidth = Math.min(iw, ih * ratio),
    maxHeight = maxWidth / ratio;
  const width = Math.max(
    1,
    Math.min(iw, Math.round(maxWidth * clamp(fraction, 0.1, 1))),
  );
  const height = Math.max(
    1,
    Math.min(ih, Math.round(maxHeight * clamp(fraction, 0.1, 1))),
  );
  return {
    originX: Math.round(clamp(center.x * iw - width / 2, 0, iw - width)),
    originY: Math.round(clamp(center.y * ih - height / 2, 0, ih - height)),
    width,
    height,
  };
}
