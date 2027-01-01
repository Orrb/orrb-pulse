import React from "react";
import { useTheme } from "@orrb/pulse";
import {
  channelTag,
  type BoxMeasure,
  type LayoutIssue,
  type QAReport,
} from "./model";

type QAOptions = {
  grid: boolean;
  columns: boolean;
  safe: boolean;
  inspect: boolean;
  scan: boolean;
};
const rounded = (n: number) => Math.round(n * 10) / 10;
const elementName = (el: Element) =>
  el.getAttribute("role") || el.tagName.toLowerCase();
function isVisible(el: Element) {
  const rect = el.getBoundingClientRect();
  const css = getComputedStyle(el);
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    css.display !== "none" &&
    css.visibility !== "hidden" &&
    !el.closest('[aria-hidden="true"]')
  );
}
function clippedByScroller(el: Element, root: Element) {
  let parent = el.parentElement;
  while (parent && parent !== root) {
    if (
      ["auto", "scroll", "hidden", "clip"].includes(
        getComputedStyle(parent).overflowX,
      )
    )
      return true;
    parent = parent.parentElement;
  }
  return false;
}
function measure(el: Element, root: HTMLElement): BoxMeasure {
  const r = el.getBoundingClientRect(),
    b = root.getBoundingClientRect(),
    s = getComputedStyle(el);
  return {
    element: elementName(el),
    x: rounded(r.left - b.left),
    y: rounded(r.top - b.top),
    width: rounded(r.width),
    height: rounded(r.height),
    padding: s.padding,
    margin: s.margin,
    gap: s.gap,
  };
}
function report(root: HTMLElement, inspected: BoxMeasure | null): QAReport {
  const all = Array.from(root.querySelectorAll<HTMLElement>("*"));
  const max = 1500;
  const items = all.slice(0, max);
  const issues: LayoutIssue[] = [];
  const bounds = root.getBoundingClientRect();
  for (const el of items) {
    if (issues.length >= 60) break;
    if (!(el instanceof HTMLElement) || !isVisible(el)) continue;
    const r = el.getBoundingClientRect(),
      s = getComputedStyle(el);
    const element = elementName(el);
    const control = el.matches(
      "button, a[href], input:not([type=hidden]), select, textarea, [role=button], [role=switch], [role=checkbox], [role=radio], [role=tab], [role=slider]",
    );
    if (control && (r.width < 43.5 || r.height < 43.5))
      issues.push({
        kind: "touch",
        element,
        detail: `${rounded(r.width)} × ${rounded(r.height)}px; below 44px target`,
      });
    if (
      control &&
      !el.getAttribute("aria-label") &&
      !el.getAttribute("aria-labelledby") &&
      !el.textContent?.trim() &&
      !el.getAttribute("title") &&
      !el.getAttribute("placeholder") &&
      !(el instanceof HTMLInputElement && el.labels?.length)
    )
      issues.push({
        kind: "name",
        element,
        detail: "No obvious accessible label (heuristic)",
      });
    if (
      (r.left < bounds.left - 1 || r.right > bounds.right + 1) &&
      !clippedByScroller(el, root)
    )
      issues.push({
        kind: "overflow",
        element,
        detail: "Extends beyond the canvas horizontally",
      });
    if (
      el.childElementCount === 0 &&
      el.textContent?.trim() &&
      !control &&
      ((el.scrollWidth > el.clientWidth + 2 &&
        ["hidden", "clip"].includes(s.overflowX)) ||
        (el.scrollHeight > el.clientHeight + 2 &&
          ["hidden", "clip"].includes(s.overflowY)))
    )
      issues.push({
        kind: "truncation",
        element,
        detail: "Text appears clipped by its element",
      });
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    contentWidth: root.scrollWidth,
    contentHeight: root.scrollHeight,
    issues: issues.slice(0, 60),
    inspected,
    scanned: items.length,
    capped: all.length > max || issues.length >= 60,
  };
}

export function DeviceDiagnostics({
  children,
  storyId,
  options,
  insets,
  compact = false,
}: React.PropsWithChildren<{
  storyId: string;
  options: QAOptions;
  compact?: boolean;
  insets: { top: number; right: number; bottom: number; left: number };
}>) {
  const { palette } = useTheme();
  const root = React.useRef<HTMLDivElement>(null);
  const [selection, setSelection] = React.useState<BoxMeasure | null>(null);
  const selected = React.useRef<Element | null>(null);
  const active = options.scan || options.inspect;
  React.useEffect(() => {
    setSelection(null);
    selected.current = null;
  }, [storyId, options.inspect]);
  React.useEffect(() => {
    const el = root.current;
    if (!el || !active) return;
    let frame = 0;
    let timer = 0;
    const publish = () => {
      const chosen =
        options.inspect && selected.current && el.contains(selected.current)
          ? measure(selected.current, el)
          : null;
      setSelection(chosen);
      const data = report(el, chosen);
      if (window.parent !== window)
        window.parent.postMessage(
          { tag: channelTag, type: "qa", storyId, report: data },
          window.location.origin,
        );
    };
    const request = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(publish);
      }, 100);
    };
    const observer = new ResizeObserver(request);
    observer.observe(el);
    const mutations = new MutationObserver(request);
    mutations.observe(el, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    });
    window.addEventListener("resize", request);
    window.addEventListener("scroll", request, true);
    const choose = (event: MouseEvent) => {
      if (!options.inspect || !(event.target instanceof Element)) return;
      event.preventDefault();
      event.stopPropagation();
      selected.current = event.target;
      request();
    };
    el.addEventListener("click", choose, true);
    request();
    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", request);
      window.removeEventListener("scroll", request, true);
      el.removeEventListener("click", choose, true);
    };
  }, [active, options.inspect, storyId]);
  return (
    <div
      style={{
        position: "relative",
        minWidth: 0,
        minHeight: compact ? 0 : "100vh",
      }}
    >
      <div
        ref={root}
        data-orrb-preview={storyId}
        style={{
          minWidth: 0,
          minHeight: compact ? 0 : "100vh",
          backgroundColor: palette.background,
        }}
      >
        {children}
      </div>
      {options.grid && (
        <div
          aria-hidden="true"
          data-orrb-grid
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 100,
            backgroundImage:
              "linear-gradient(to right, rgba(126,135,147,.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(126,135,147,.22) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
          }}
        />
      )}
      {options.columns && (
        <div
          aria-hidden="true"
          data-orrb-columns
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 100,
          }}
        >
          <style>{`[data-orrb-columns]{background-image:linear-gradient(to right,rgba(95,211,162,.18) 1px,transparent 1px);background-size:25% 100%}@media(min-width:600px){[data-orrb-columns]{background-size:12.5% 100%}}@media(min-width:1000px){[data-orrb-columns]{background-size:8.333333% 100%}}`}</style>
        </div>
      )}
      {options.safe && (
        <div
          aria-hidden="true"
          data-orrb-safe
          style={{
            position: "fixed",
            top: insets.top,
            right: insets.right,
            bottom: insets.bottom,
            left: insets.left,
            minHeight: 0,
            border: "1px dashed #FFB36B",
            pointerEvents: "none",
            zIndex: 101,
            boxShadow: `0 -${insets.top}px 0 rgba(255,179,107,.15), 0 ${insets.bottom}px 0 rgba(255,179,107,.15)`,
          }}
        />
      )}
      {options.inspect && selection && (
        <div
          aria-hidden="true"
          data-orrb-measure
          style={{
            position: "absolute",
            left: selection.x,
            top: selection.y,
            width: selection.width,
            height: selection.height,
            outline: "2px solid #8795A8",
            background: "rgba(126,135,147,.10)",
            pointerEvents: "none",
            zIndex: 102,
            boxSizing: "border-box",
          }}
        />
      )}
    </div>
  );
}
