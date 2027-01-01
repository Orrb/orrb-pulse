import React from "react";
import {
  addons,
  types,
  useStorybookApi,
  useStorybookState,
} from "storybook/manager-api";
import {
  Events,
  QA,
  ViewportToolbar,
  useWorkbenchLog,
} from "../workbench/inspector";

const panel = "orrb-pulse/diagnostics";

function Diagnostics({ active }: { active?: boolean }) {
  const { storyId } = useStorybookState();
  const log = useWorkbenchLog(storyId);
  if (!active) return null;
  return (
    <div style={{ display: "grid", gap: 16, padding: 16 }}>
      <Events events={log.events} clear={log.clear} />
      <QA report={log.qa} />
    </div>
  );
}

addons.register("orrb-pulse", () => {
  addons.add(panel, {
    type: types.PANEL,
    title: "Diagnostics",
    render: ({ active }) => <Diagnostics active={active} />,
  });
  addons.add("orrb-pulse/device", {
    type: types.TOOL,
    title: "Device viewport",
    match: ({ viewMode }) => viewMode === "story",
    render: () => <ViewportToolbar />,
  });
  addons.add("orrb-pulse/docs", {
    type: types.TOOL,
    title: "Component docs",
    match: ({ viewMode }) => viewMode === "story",
    render: () => {
      const { storyId } = useStorybookState();
      const api = useStorybookApi();
      return (
        <button
          type="button"
          title="Component documentation and controls"
          onClick={() =>
            storyId && api.selectStory(storyId.split("--")[0] + "--docs")
          }
          style={{
            font: "inherit",
            color: "#16685F",
            border: 0,
            background: "transparent",
            padding: "6px 10px",
            cursor: "pointer",
          }}
        >
          Docs & controls
        </button>
      );
    },
  });
});
