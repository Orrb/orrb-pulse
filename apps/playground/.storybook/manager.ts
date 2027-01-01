import "./diagnostics-panel";
import { addons } from "storybook/manager-api";
import { documentationTheme } from "./theme";
addons.setConfig({
  theme: documentationTheme,
  sidebar: { showRoots: true },
  layout: {
    panelPosition: "bottom",
    showPanel: false,
    showToolbar: true,
  },
  selectedPanel: "orrb-pulse/diagnostics",
});
