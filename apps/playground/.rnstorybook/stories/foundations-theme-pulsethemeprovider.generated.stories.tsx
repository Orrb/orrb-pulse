import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Foundations/Theme/PulseThemeProvider",
  id: "foundations-theme-pulsethemeprovider",
  component: getFixture("PulseThemeProvider").component,
  args: {
    ...{
      colorMode: "system",
      visualStyle: "standard",
      themeFamily: "obsidian",
      locale: "en-IN",
      motion: "system",
      surface: "none",
      transition: "none",
    },
    ...getFixture("PulseThemeProvider").props,
  },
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
      table: {
        type: { summary: "ColorMode | undefined" },
        defaultValue: { summary: '"system"' },
      },
    },
    visualStyle: {
      control: "select",
      options: ["glass", "standard"],
      description: "Standard solid surfaces or glass material.",
      type: { name: "enum", value: ["glass", "standard"], required: false },
      table: {
        type: { summary: "VisualStyle | undefined" },
        defaultValue: { summary: '"standard"' },
      },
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
      table: {
        type: { summary: "ThemeFamily | undefined" },
        defaultValue: { summary: '"obsidian"' },
      },
    },
    locale: {
      control: "select",
      options: ["en-IN", "hi-IN"],
      description:
        "Consumer locale preference, not an automatic translation of application content.",
      type: { name: "enum", value: ["en-IN", "hi-IN"], required: false },
      table: {
        type: { summary: "PulseLocale | undefined" },
        defaultValue: { summary: '"en-IN"' },
      },
    },
    motion: {
      control: "select",
      options: ["off", "system"],
      description:
        "Off disables animation; system follows the OS and reducedMotion.",
      type: { name: "enum", value: ["off", "system"], required: false },
      table: {
        type: { summary: '"off" | "system" | undefined' },
        defaultValue: { summary: '"system"' },
      },
    },
    surface: {
      control: "select",
      options: ["none", "fill"],
      description:
        "Fill creates a flex:1 root surface. None preserves the existing layout-transparent provider.",
      type: { name: "enum", value: ["none", "fill"], required: false },
      table: {
        type: { summary: '"none" | "fill" | undefined' },
        defaultValue: { summary: '"none"' },
      },
    },
    transition: {
      control: "select",
      options: ["none", "fade"],
      description:
        "A brief opacity settle on theme changes, only when surface is fill.",
      type: { name: "enum", value: ["none", "fade"], required: false },
      table: {
        type: { summary: '"none" | "fade" | undefined' },
        defaultValue: { summary: '"none"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-theme-pulsethemeprovider",
    docs: {
      description: {
        component:
          "Context-only theme foundation by default, with opt-in Obsidian palettes, locale preference, system accessibility and optional root-surface motion.",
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
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: [],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example1: Story = {
  name: "Color mode: Light",
  args: { colorMode: "light" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["colorMode"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="light"\n  surface="fill"\n  transition="fade"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example2: Story = {
  name: "Color mode: Dark",
  args: { colorMode: "dark" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["colorMode"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example3: Story = {
  name: "Color mode: System",
  args: { colorMode: "system" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["colorMode"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="system"\n  surface="fill"\n  transition="fade"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example4: Story = {
  name: "Visual style: Glass",
  args: { visualStyle: "glass" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["visualStyle"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  visualStyle="glass"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example5: Story = {
  name: "Visual style: Standard",
  args: { visualStyle: "standard" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["visualStyle"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  visualStyle="standard"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example6: Story = {
  name: "Obsidian standard light",
  args: {
    themeFamily: "obsidian",
    colorMode: "light",
    visualStyle: "standard",
  },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["themeFamily", "colorMode", "visualStyle"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  themeFamily="obsidian"\n  colorMode="light"\n  surface="fill"\n  transition="fade"\n  visualStyle="standard"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example7: Story = {
  name: "Obsidian standard dark",
  args: { themeFamily: "obsidian", colorMode: "dark", visualStyle: "standard" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["themeFamily", "colorMode", "visualStyle"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  themeFamily="obsidian"\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  visualStyle="standard"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example8: Story = {
  name: "Obsidian glass light",
  args: { themeFamily: "obsidian", colorMode: "light", visualStyle: "glass" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["themeFamily", "colorMode", "visualStyle"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  themeFamily="obsidian"\n  colorMode="light"\n  surface="fill"\n  transition="fade"\n  visualStyle="glass"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example9: Story = {
  name: "Obsidian glass dark",
  args: { themeFamily: "obsidian", colorMode: "dark", visualStyle: "glass" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["themeFamily", "colorMode", "visualStyle"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  themeFamily="obsidian"\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  visualStyle="glass"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example10: Story = {
  name: "Legacy light",
  args: { themeFamily: "legacy", colorMode: "light" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["themeFamily", "colorMode"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  themeFamily="legacy"\n  colorMode="light"\n  surface="fill"\n  transition="fade"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example11: Story = {
  name: "Legacy dark",
  args: { themeFamily: "legacy", colorMode: "dark" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["themeFamily", "colorMode"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  themeFamily="legacy"\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example12: Story = {
  name: "English",
  args: { locale: "en-IN" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["locale"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  locale="en-IN"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example13: Story = {
  name: "Hindi",
  args: { locale: "hi-IN" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["locale"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  locale="hi-IN"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example14: Story = {
  name: "Custom accent",
  args: { accent: "#295A92" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["accent"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  accent="#295A92"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example15: Story = {
  name: "Motion off",
  args: { motion: "off" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["motion"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  motion="off"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example16: Story = {
  name: "Reduced motion",
  args: { reducedMotion: true },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["reducedMotion"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  reducedMotion\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example17: Story = {
  name: "Glass with opaque fallback",
  args: { visualStyle: "glass", reducedTransparency: true },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["visualStyle", "reducedTransparency"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="fade"\n  visualStyle="glass"\n  reducedTransparency\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example18: Story = {
  name: "Instant theme change",
  args: { transition: "none" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["transition"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="fill"\n  transition="none"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
export const Example19: Story = {
  name: "Layout transparent provider",
  args: { surface: "none", transition: "none" },
  render: (args) => (
    <InteractiveExample name="PulseThemeProvider" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PulseThemeProvider",
      fields: [
        { name: "children", expression: "themePreviewNode" },
        { name: "themeFamily", expression: '"obsidian"' },
        { name: "colorMode", expression: '"dark"' },
        { name: "surface", expression: '"fill"' },
        { name: "transition", expression: '"fade"' },
      ],
      explicit: ["surface", "transition"],
      defaults: {
        colorMode: '"system"',
        visualStyle: '"standard"',
        themeFamily: '"obsidian"',
        locale: '"en-IN"',
        motion: '"system"',
        surface: '"none"',
        transition: '"none"',
      },
      imports:
        'import { PulseThemeProvider } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<PulseThemeProvider\n  colorMode="dark"\n  surface="none"\n  transition="none"\n>\n  <Text>Theme-aware content</Text>\n</PulseThemeProvider>',
    },
  },
};
