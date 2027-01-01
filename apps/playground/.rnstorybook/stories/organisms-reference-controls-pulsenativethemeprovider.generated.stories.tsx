import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Foundations/Theme/PulseNativeThemeProvider",
  id: "organisms-reference-controls-pulsenativethemeprovider",
  component: getFixture("PulseNativeThemeProvider").component,
  args: { ...{}, ...getFixture("PulseNativeThemeProvider").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    colorMode: {
      control: "select",
      options: ["light", "dark", "system"],
      description: "Light, dark or follow the operating system.",
      type: {
        name: "enum",
        value: ["light", "dark", "system"],
        required: false,
      },
      table: { type: { summary: "ColorMode | undefined" } },
    },
    visualStyle: {
      control: "select",
      options: ["glass", "standard"],
      description: "Standard solid surfaces or glass material.",
      type: { name: "enum", value: ["glass", "standard"], required: false },
      table: { type: { summary: "VisualStyle | undefined" } },
    },
    accent: {
      control: "text",
      description:
        "Six-digit hex override for the primary action. The foreground is selected for contrast.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    reducedMotion: {
      control: "boolean",
      description:
        "True forces reduced motion; false never overrides the operating-system preference.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    reducedTransparency: {
      control: "boolean",
      description:
        "True forces opaque surfaces; false never overrides the operating-system preference.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    themeFamily: {
      control: "select",
      options: ["legacy", "obsidian"],
      description:
        "ORRB Obsidian is the default; legacy preserves the prior palette.",
      type: { name: "enum", value: ["legacy", "obsidian"], required: false },
      table: { type: { summary: "ThemeFamily | undefined" } },
    },
    locale: {
      control: "select",
      options: ["en-IN", "hi-IN"],
      description:
        "Consumer locale preference, not an automatic translation of application content.",
      type: { name: "enum", value: ["en-IN", "hi-IN"], required: false },
      table: { type: { summary: "PulseLocale | undefined" } },
    },
    motion: {
      control: "select",
      options: ["off", "system"],
      description:
        "Off disables animation; system follows the OS and reducedMotion.",
      type: { name: "enum", value: ["off", "system"], required: false },
      table: { type: { summary: '"off" | "system" | undefined' } },
    },
    surface: {
      control: "select",
      options: ["none", "fill"],
      description:
        "Fill creates a flex:1 root surface. None preserves the existing layout-transparent provider.",
      type: { name: "enum", value: ["none", "fill"], required: false },
      table: { type: { summary: '"none" | "fill" | undefined' } },
    },
    transition: {
      control: "select",
      options: ["none", "fade"],
      description:
        "A brief opacity settle on theme changes, only when surface is fill.",
      type: { name: "enum", value: ["none", "fade"], required: false },
      table: { type: { summary: '"none" | "fade" | undefined' } },
    },
    mode: {
      control: "select",
      options: ["light", "dark", "system"],
      description: "",
      type: {
        name: "enum",
        value: ["light", "dark", "system"],
        required: false,
      },
      table: { type: { summary: '"light" | "dark" | "system" | undefined' } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-pulsenativethemeprovider",
    docs: {
      description: {
        component:
          "Compatibility name for ThemeProvider. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PulseNativeThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseNativeThemeProvider",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { PulseNativeThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<PulseNativeThemeProvider><Text>Your morning commute</Text></PulseNativeThemeProvider>",
    },
  },
};
export const Example1: Story = {
  name: "Color mode: Light",
  args: { colorMode: "light" },
  render: (args) => (
    <InteractiveExample name="PulseNativeThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseNativeThemeProvider",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: ["colorMode"],
      defaults: {},
      imports:
        'import { PulseNativeThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseNativeThemeProvider\n  colorMode="light"\n>\n  <Text>Your morning commute</Text>\n</PulseNativeThemeProvider>',
    },
  },
};
export const Example2: Story = {
  name: "Color mode: Dark",
  args: { colorMode: "dark" },
  render: (args) => (
    <InteractiveExample name="PulseNativeThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseNativeThemeProvider",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: ["colorMode"],
      defaults: {},
      imports:
        'import { PulseNativeThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseNativeThemeProvider\n  colorMode="dark"\n>\n  <Text>Your morning commute</Text>\n</PulseNativeThemeProvider>',
    },
  },
};
export const Example3: Story = {
  name: "Color mode: System",
  args: { colorMode: "system" },
  render: (args) => (
    <InteractiveExample name="PulseNativeThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseNativeThemeProvider",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: ["colorMode"],
      defaults: {},
      imports:
        'import { PulseNativeThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseNativeThemeProvider\n  colorMode="system"\n>\n  <Text>Your morning commute</Text>\n</PulseNativeThemeProvider>',
    },
  },
};
export const Example4: Story = {
  name: "Visual style: Glass",
  args: { visualStyle: "glass" },
  render: (args) => (
    <InteractiveExample name="PulseNativeThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseNativeThemeProvider",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: ["visualStyle"],
      defaults: {},
      imports:
        'import { PulseNativeThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseNativeThemeProvider\n  visualStyle="glass"\n>\n  <Text>Your morning commute</Text>\n</PulseNativeThemeProvider>',
    },
  },
};
export const Example5: Story = {
  name: "Visual style: Standard",
  args: { visualStyle: "standard" },
  render: (args) => (
    <InteractiveExample name="PulseNativeThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseNativeThemeProvider",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: ["visualStyle"],
      defaults: {},
      imports:
        'import { PulseNativeThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseNativeThemeProvider\n  visualStyle="standard"\n>\n  <Text>Your morning commute</Text>\n</PulseNativeThemeProvider>',
    },
  },
};
