import React from "react";
import { useArgs, useGlobals } from "storybook/manager-api";
import {
  cinema,
  devices,
  deviceGroups,
  fluid,
  channelTag,
  type InteractionRecord,
  type QAReport,
} from "./model";

export const controlStyle: React.CSSProperties = {
  font: "inherit",
  color: cinema.text,
  background: cinema.raised,
  border: "1px solid " + cinema.edge,
  borderRadius: 8,
  padding: "7px 12px",
  minHeight: 36,
  maxWidth: "100%",
  boxSizing: "border-box",
};
export const labelStyle: React.CSSProperties = {
  color: cinema.muted,
  fontSize: 12,
};
export const buttonStyle: React.CSSProperties = {
  ...controlStyle,
  cursor: "pointer",
};
const rowStyle: React.CSSProperties = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
  alignItems: "center",
};

export function ViewportToolbar() {
  const [globals, updateGlobals] = useGlobals();
  const current = globals.viewport;
  const value = typeof current === "string" ? current : current?.value;
  return (
    <select
      title="Device viewport"
      aria-label="Device viewport"
      value={value in devices ? value : fluid}
      onChange={(e) =>
        updateGlobals({ viewport: { value: e.target.value, isRotated: false } })
      }
      style={{
        ...controlStyle,
        minHeight: 30,
        padding: "4px 6px",
        maxWidth: 160,
        fontSize: 12,
      }}
    >
      <option value={fluid}>Fluid viewport</option>
      {deviceGroups.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.keys.map((key) => (
            <option key={key} value={key}>
              {devices[key].name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
export function useWorkbenchLog(storyId: string | undefined) {
  const [events, setEvents] = React.useState<InteractionRecord[]>([]);
  const [qa, setQA] = React.useState<QAReport | null>(null);
  const [args] = useArgs();
  const previous = React.useRef<{
    storyId: string | undefined;
    args: Record<string, unknown>;
  }>({ storyId, args: args ?? {} });
  React.useEffect(() => {
    setEvents([]);
    setQA(null);
    previous.current = { storyId, args: args ?? {} };
  }, [storyId]);
  React.useEffect(() => {
    if (previous.current.storyId !== storyId) return;
    const old = previous.current.args,
      next = args ?? {};
    const changed = [
      ...new Set([...Object.keys(old), ...Object.keys(next)]),
    ].filter((k) => !Object.is(old[k], next[k]));
    if (changed.length)
      setEvents((e) =>
        [
          ...changed.map((name) => ({
            kind: "props" as const,
            component: storyId?.split("--")[0] ?? "story",
            name,
            detail: `Arg changed · ${typeof next[name]} (value redacted)`,
            time: Date.now(),
          })),
          ...e,
        ].slice(0, 100),
      );
    previous.current = { storyId, args: next };
  }, [args, storyId]);
  React.useEffect(() => {
    const receive = (event: MessageEvent) => {
      const frame = document.querySelector<HTMLIFrameElement>(
        "#storybook-preview-iframe",
      );
      if (
        event.origin !== window.location.origin ||
        event.source !== frame?.contentWindow ||
        event.data?.tag !== channelTag ||
        event.data?.storyId !== storyId
      )
        return;
      if (event.data.type === "interaction")
        setEvents((e) =>
          [event.data.record as InteractionRecord, ...e].slice(0, 100),
        );
      if (event.data.type === "qa") setQA(event.data.report as QAReport);
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [storyId]);
  return {
    events,
    qa,
    clear: () => setEvents([]),
  };
}
export function Events({
  events,
  clear,
}: {
  events: InteractionRecord[];
  clear: () => void;
}) {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ ...rowStyle, justifyContent: "space-between" }}>
        <span style={labelStyle}>
          Latest 100 events · values redacted · current story only
        </span>
        <button style={buttonStyle} onClick={clear}>
          Clear log
        </button>
      </div>
      {events.length === 0 ? (
        <p style={labelStyle}>
          Change a property or interact with the preview to see activity.
        </p>
      ) : (
        <div style={{ display: "grid", gap: 7 }}>
          {events.map((e, i) => (
            <div
              key={e.time + "-" + i}
              style={{
                border: "1px solid " + cinema.edge,
                borderRadius: 8,
                padding: 10,
                overflowWrap: "anywhere",
              }}
            >
              <div style={{ ...rowStyle, justifyContent: "space-between" }}>
                <strong>{e.name}</strong>
                <span style={labelStyle}>
                  {new Date(e.time).toLocaleTimeString()} · {e.kind}
                </span>
              </div>
              <span style={labelStyle}>{e.detail}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export function QA({ report }: { report: QAReport | null }) {
  const [globals, updateGlobals] = useGlobals();
  const toggles = [
    ["qaGrid", "8px baseline grid"],
    ["qaColumns", "Responsive column guides"],
    ["qaSafe", "Simulated safe-area guides"],
    ["qaScan", "Overflow / truncation / touch diagnostics"],
    ["qaInspect", "Click to inspect bounding box (pauses clicks)"],
  ] as const;
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "grid", gap: 8 }}>
        {toggles.map(([key, label]) => (
          <label key={key} style={rowStyle}>
            <input
              type="checkbox"
              checked={globals[key] === true}
              onChange={(e) => updateGlobals({ [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
      </div>
      <p style={labelStyle}>
        Browser heuristics only. Intentional scrollables and dynamic text may
        need manual review; this is not an accessibility certification.
      </p>
      {(globals.qaScan || globals.qaInspect) && report && (
        <>
          <div style={{ ...rowStyle, fontVariantNumeric: "tabular-nums" }}>
            <strong>
              {report.width} × {report.height}px
            </strong>
            <span style={labelStyle}>
              Content {report.contentWidth} × {report.contentHeight}px ·{" "}
              {report.scanned} elements{report.capped ? " · capped" : ""}
            </span>
          </div>
          {report.inspected && (
            <div
              style={{
                background: cinema.raised,
                borderRadius: 8,
                padding: 12,
              }}
            >
              <strong>Selected {report.inspected.element}</strong>
              <p style={{ fontVariantNumeric: "tabular-nums" }}>
                {report.inspected.width} × {report.inspected.height}px · x{" "}
                {report.inspected.x}, y {report.inspected.y}
              </p>
              <span style={labelStyle}>
                Padding {report.inspected.padding} · margin{" "}
                {report.inspected.margin} · gap {report.inspected.gap}
              </span>
            </div>
          )}
          <strong>
            {report.issues.length} potential layout/accessibility findings
          </strong>
          {report.issues.map((issue, i) => (
            <div
              key={i}
              style={{ padding: 8, borderBottom: "1px solid " + cinema.edge }}
            >
              <span style={{ color: "#925217", fontWeight: 600 }}>
                {issue.kind}
              </span>{" "}
              · {issue.element}
              <br />
              <span style={labelStyle}>{issue.detail}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
