import { channelTag, type InteractionRecord } from "../workbench/model";

/** No callback argument values, personal identifiers, or DOM events leave the story. */
export function recordInteraction(record: Omit<InteractionRecord, "time">) {
  if (
    typeof document === "undefined" ||
    typeof window === "undefined" ||
    window.parent === window
  )
    return;
  window.parent.postMessage(
    {
      tag: channelTag,
      type: "interaction",
      storyId: new URLSearchParams(window.location.search).get("id"),
      record: { ...record, time: Date.now() },
    },
    window.location.origin,
  );
}
