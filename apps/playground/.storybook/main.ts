import type { StorybookConfig } from "@storybook/react-native-web-vite";
import { resolve } from "node:path";
const config: StorybookConfig = {
  framework: { name: "@storybook/react-native-web-vite", options: {} },
  stories: ["../.rnstorybook/stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  staticDirs: ["../storybook-public"],
  core: { disableTelemetry: true },
  features: { sidebarOnboardingChecklist: false },
  storySorts: [
    {
      method: "alphabetical",
      order: [
        "Theme",
        "Foundations",
        "Icons",
        ["Icon Gallery", "Categories", "*"],
        "Atoms",
        ["Overview", "*", "Compatibility"],
        "Molecules",
        "Organisms",
        "Layouts",
        "Feedback",
        "Navigation",
        "Media & location",
        "Charts",
        "Domain components",
        "Templates",
      ],
    },
  ],
  typescript: { reactDocgen: false },
  async viteFinal(config) {
    config.resolve ??= {};
    const aliases = config.resolve.alias || [];
    const custom = [
      {
        find: "@orrb/pulse-icons",
        replacement: resolve("../../packages/icons/src/index.ts"),
      },
      {
        find: "@orrb/pulse",
        replacement: resolve("../../packages/pulse/src/index.ts"),
      },
      {
        find: "@orrb/pulse-designkit",
        replacement: resolve("../../packages/design-kit/src/index.ts"),
      },
      {
        find: "@orrb/pulse-rides",
        replacement: resolve("../../packages/ride-components/src/index.ts"),
      },
      {
        find: "@orrb/pulse-charts",
        replacement: resolve("../../packages/charts/src/index.ts"),
      },
    ];
    config.resolve.alias = Array.isArray(aliases)
      ? [...custom, ...aliases]
      : [
          ...custom,
          ...Object.entries(aliases).map(([find, replacement]) => ({
            find,
            replacement,
          })),
        ];
    config.resolve.extensions = [
      ".web.tsx",
      ".web.ts",
      ".web.jsx",
      ".web.js",
      ".tsx",
      ".ts",
      ".jsx",
      ".js",
      ".mjs",
      ".json",
    ];
    config.define = {
      ...config.define,
      __DEV__: "false",
      "process.env.EXPO_OS": JSON.stringify("web"),
    };
    return config;
  },
};
export default config;
