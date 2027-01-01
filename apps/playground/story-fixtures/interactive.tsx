import React from "react";
import { getFixture } from "./catalog";
import { recordInteraction } from "./workbench-events";
import { StoryBridgeContext } from "./story-bridge";
type Values = Record<string, unknown>;
const same = (a: unknown, b: unknown) =>
  Object.is(a, b) || JSON.stringify(a) === JSON.stringify(b);
function isPlain(value: unknown): boolean {
  if (value === null || value instanceof Date) return true;
  if (Array.isArray(value)) return value.every(isPlain);
  if (typeof value === "object")
    return !("$$typeof" in value) && Object.values(value).every(isPlain);
  return ["string", "number", "boolean"].includes(typeof value);
}
/** Applies edits at once and mirrors them to Controls, where the two stay in step. */
function useStoryValues(args: Values) {
  const bridge = React.useContext(StoryBridgeContext);
  const [state, setState] = React.useState<{ args: Values; values: Values }>({
    args,
    values: {},
  });
  const sent = React.useRef<Values>({});
  const queued = React.useRef<Values>({});
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  let values = state.values;
  if (state.args !== args) {
    // Keep a local edit only if Controls did not change that value independently.
    values = Object.fromEntries(
      Object.entries(state.values).filter(
        ([key]) =>
          same(state.args[key], args[key]) ||
          (key in sent.current && same(sent.current[key], args[key])),
      ),
    );
    setState({ args, values });
  }
  React.useEffect(() => {
    sent.current = {};
  }, [args]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const apply = (patch: Values) => {
    setState((previous) => ({
      ...previous,
      values: { ...previous.values, ...patch },
    }));
    if (!bridge || !Object.values(patch).every(isPlain)) return;
    Object.assign(queued.current, patch);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      sent.current = queued.current;
      queued.current = {};
      bridge.update(sent.current);
    }, 120);
  };
  return { values, apply, bridge };
}
const noArgs: Values = {};
/** Story-only state adapter. Component APIs remain unchanged. */
export function InteractiveExample({
  name,
  args,
}: {
  name: string;
  args?: Record<string, unknown>;
}) {
  const fixture = getFixture(name);
  const { values: overrides, apply, bridge } = useStoryValues(args ?? noArgs);
  const current: Values = { ...fixture.props, ...args, ...overrides };
  // Storybook's date control emits a timestamp.
  for (const [key, value] of Object.entries(current))
    if (typeof value === "number" && fixture.props[key] instanceof Date)
      current[key] = new Date(value);
  const bind: Record<string, unknown> = { ...current };
  const pairs: Record<string, string> = {
    onChange: "value",
    onValueChange: "value",
    onSelect: "value",
    onToggle: "selected",
    onCheckedChange: "checked",
    onPositionChange: "position",
    onScaleChange: "scale",
    onSelectedChange: "selected",
    onSelectionChange: "selectedIds",
    onSelectedItemsChange: "selectedItems",
    onExpandedItemsChange: "expandedItems",
    onStatusChange: "activeStatus",
    onFormatChange: "format",
    onEvidenceChange: "evidence",
    onAttachmentsChange: "attachments",
    onZoomChange: "zoom",
    onToolChange: "tool",
    onLabelChange: "label",
    onTextChange: "value",
    onChangeText: "value",
    onClose: "open",
    onOpenChange: "open",
    onExpandedChange: "expanded",
  };
  for (const [callback, property] of Object.entries(pairs)) {
    if (typeof current[callback] !== "function") continue;
    const actualProp =
      name === "EvidenceEditor" && callback === "onChange"
        ? "note"
        : name === "ImageAnnotator" && callback === "onChange"
          ? "markers"
          : ["MarkupStage", "MarkupPanel", "GanttChartV2"].includes(name) &&
              callback === "onSelect"
            ? "selected"
            : name === "Workflow" && callback === "onChange"
              ? "current"
              : callback === "onChange" && "checked" in current
                ? "checked"
                : callback === "onChange" &&
                    "items" in current &&
                    Array.isArray(current.items) &&
                    !("value" in current)
                  ? "items"
                  : callback === "onSelectionChange" && !(property in current)
                    ? "selected"
                    : callback === "onChange" && "widgets" in current
                      ? "widgets"
                      : callback === "onChange" && "files" in current
                        ? "files"
                        : property;
    const original = current[callback] as (...args: unknown[]) => unknown;
    if (current[actualProp] !== undefined || callback === "onClose")
      bind[callback] = (...values: unknown[]) => {
        original(...values);
        if (
          callback === "onChange" &&
          ["Configuration", "TaskList", "RolesAndUser"].includes(name)
        ) {
          const key = name === "RolesAndUser" ? "users" : "items";
          const field =
            name === "Configuration"
              ? "enabled"
              : name === "TaskList"
                ? "done"
                : "role";
          const list = current[key] as Record<string, unknown>[];
          apply({
            [key]: list.map((item) =>
              item.id === values[0] ? { ...item, [field]: values[1] } : item,
            ),
          });
          return;
        }
        const next = callback === "onClose" ? false : values[0];
        if (next !== undefined) apply({ [actualProp]: next });
      };
  }
  if (name === "TaskListItem" && current.item) {
    bind.onChange = (id: string, done: boolean) => {
      const item = current.item as { id: string; title: string; done: boolean };
      if (item.id === id) apply({ item: { ...item, done } });
    };
  }
  if (["AudioPlayer", "AudioModal"].includes(name)) {
    bind.onPlay = () => apply({ playing: true });
    bind.onPause = () => apply({ playing: false });
    bind.onSeek = (position: number) => apply({ position });
  }
  if (["AudioCaptureModal", "VideoModal"].includes(name)) {
    bind.onCapture = () => apply({ recording: true });
    bind.onStop = () => apply({ recording: false });
  }
  if (name === "SelectWithCRUD" && Array.isArray(current.options)) {
    const options = current.options as { value: string; label: string }[];
    bind.onAddNew = (label: string) =>
      apply({
        options: [...options, { value: "demo-" + Date.now(), label }],
      });
    bind.onEdit = (updated: { value: string; label: string }) =>
      apply({
        options: options.map((o) => (o.value === updated.value ? updated : o)),
      });
    bind.onDelete = (deleted: { value: string }) =>
      apply({
        options: options.filter((o) => o.value !== deleted.value),
        value: current.value === deleted.value ? "" : current.value,
      });
  }
  // Log only callback names and argument counts, never actual argument values.
  // Apply after state adapters to observe callbacks even when the underlying fixture is a no-op.
  for (const [callback, value] of Object.entries(bind)) {
    if (!/^on[A-Z]/.test(callback) || typeof value !== "function") continue;
    bind[callback] = (...values: unknown[]) => {
      recordInteraction({
        kind: "callback",
        component: name,
        name: callback,
        detail: `${values.length} argument(s) · values redacted`,
      });
      bridge?.log(
        callback,
        /PIN|OTP|Password|Login|Signature/.test(name)
          ? ["(redacted)"]
          : values.map((item) => (isPlain(item) ? item : "(object)")),
      );
      return (value as (...items: unknown[]) => unknown)(...values);
    };
  }
  const previous = React.useRef<Record<string, unknown>>({});
  React.useEffect(() => {
    const changed = [
      ...new Set([...Object.keys(previous.current), ...Object.keys(overrides)]),
    ].filter((key) => !Object.is(previous.current[key], overrides[key]));
    for (const key of changed) {
      recordInteraction({
        kind: "state",
        component: name,
        name: key,
        detail: `Story state changed · ${overrides[key] === undefined ? "reset" : typeof overrides[key]}`,
      });
    }
    previous.current = overrides;
  }, [overrides, name]);
  // Changes to initial-only props must remount uncontrolled examples.
  // Ordinary live props update without resetting component interaction state.
  const initialOnly = [
    "defaultOpen",
    "defaultChecked",
    "defaultValue",
    "defaultSelected",
  ];
  const key = JSON.stringify(
    initialOnly.map((prop) => {
      const value = current[prop];
      return ["string", "number", "boolean"].includes(typeof value)
        ? value
        : null;
    }),
  );
  return React.createElement(fixture.component, { ...bind, key });
}
