import { create } from "storybook/theming";

/** Documentation chrome is independent from the component theme provider. */
export const documentationTheme = create({
  base: "light",
  brandTitle: "ORRB / Pulse",
  brandUrl: "./",
  colorPrimary: "#16685F",
  colorSecondary: "#16685F",
  appBg: "#f5f7f8",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "#dce2e6",
  appBorderRadius: 8,
  textColor: "#202b32",
  textMutedColor: "#586670",
  barTextColor: "#586670",
  barSelectedColor: "#16685F",
  barBg: "#ffffff",
  inputBg: "#ffffff",
  inputBorder: "#cbd4d9",
  inputTextColor: "#202b32",
  inputBorderRadius: 6,
  fontBase: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontCode: '"SFMono-Regular", Consolas, monospace',
});
