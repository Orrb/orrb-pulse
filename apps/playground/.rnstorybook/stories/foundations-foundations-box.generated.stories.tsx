import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/Box",
  id: "foundations-foundations-box",
  component: getFixture("Box").component,
  args: { ...{}, ...getFixture("Box").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    gap: {
      control: "number",
      description: "Space between children, in logical points.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    rowGap: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    columnGap: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    padding: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    paddingHorizontal: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    paddingVertical: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    paddingStart: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    paddingEnd: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    margin: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    marginHorizontal: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    marginVertical: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    marginStart: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    marginEnd: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    direction: {
      control: "select",
      options: ["row", "column", "row-reverse", "column-reverse"],
      description: "",
      type: {
        name: "enum",
        value: ["row", "column", "row-reverse", "column-reverse"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"row" | "column" | "row-reverse" | "column-reverse" | undefined',
        },
      },
    },
    align: {
      control: "select",
      options: ["center", "flex-start", "flex-end", "stretch", "baseline"],
      description: "",
      type: {
        name: "enum",
        value: ["center", "flex-start", "flex-end", "stretch", "baseline"],
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").FlexAlignType | undefined',
        },
      },
    },
    justify: {
      control: "select",
      options: [
        "center",
        "flex-start",
        "flex-end",
        "space-between",
        "space-around",
        "space-evenly",
      ],
      description: "",
      type: {
        name: "enum",
        value: [
          "center",
          "flex-start",
          "flex-end",
          "space-between",
          "space-around",
          "space-evenly",
        ],
        required: false,
      },
      table: {
        type: {
          summary:
            '"center" | "flex-start" | "flex-end" | "space-between" | "space-around" | "space-evenly" | undefined',
        },
      },
    },
    alignSelf: {
      control: "select",
      options: [
        "auto",
        "center",
        "flex-start",
        "flex-end",
        "stretch",
        "baseline",
      ],
      description: "",
      type: {
        name: "enum",
        value: [
          "auto",
          "center",
          "flex-start",
          "flex-end",
          "stretch",
          "baseline",
        ],
        required: false,
      },
      table: {
        type: {
          summary:
            '"auto" | import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").FlexAlignType | undefined',
        },
      },
    },
    wrap: {
      control: "select",
      options: ["wrap", "nowrap", "wrap-reverse"],
      description: "",
      type: {
        name: "enum",
        value: ["wrap", "nowrap", "wrap-reverse"],
        required: false,
      },
      table: {
        type: { summary: '"wrap" | "nowrap" | "wrap-reverse" | undefined' },
      },
    },
    flex: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    grow: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    shrink: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    basis: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    width: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    height: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    minWidth: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    maxWidth: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    minHeight: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    maxHeight: {
      control: "text",
      description:
        "Logical points (number), percentage, or auto; blank uses the native default.",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").DimensionValue | undefined',
        },
      },
    },
    aspectRatio: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    overflow: {
      control: "select",
      options: ["visible", "hidden", "scroll"],
      description: "",
      type: {
        name: "enum",
        value: ["visible", "hidden", "scroll"],
        required: false,
      },
      table: {
        type: { summary: '"visible" | "hidden" | "scroll" | undefined' },
      },
    },
    background: {
      control: "select",
      options: ["background", "surface", "elevated", "muted", "transparent"],
      description: "Semantic surface fill; no border or blur is added.",
      type: {
        name: "enum",
        value: ["background", "surface", "elevated", "muted", "transparent"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"background" | "surface" | "elevated" | "muted" | "transparent" | undefined',
        },
      },
    },
    radius: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    responsive: {
      control: "object",
      description:
        "Viewport overrides: compact <360, medium >=600, expanded >=900.",
      type: {
        name: "other",
        value:
          'Partial<Record<"medium" | "compact" | "expanded", BoxLayout>> | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'Partial<Record<"medium" | "compact" | "expanded", BoxLayout>> | undefined',
        },
      },
    },
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<ViewStyle>" },
      },
    },
    testID: {
      control: "text",
      description: "Used to locate this view in end-to-end tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
    onBlur: {
      control: false,
      description:
        "Callback that is called when the view is blurred.\n\nNote: This will only be called if the view is focusable.",
      type: {
        name: "other",
        value: "((e: BlurEvent) => void) | null | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((e: BlurEvent) => void) | null | undefined" },
      },
    },
    onFocus: {
      control: false,
      description:
        "Callback that is called when the view is focused.\n\nNote: This will only be called if the view is focusable.",
      type: {
        name: "other",
        value: "((e: FocusEvent) => void) | null | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((e: FocusEvent) => void) | null | undefined" },
      },
    },
    accessibilityActions: {
      control: false,
      description:
        "Provides an array of custom actions available for accessibility.",
      type: {
        name: "other",
        value:
          "readonly Readonly<{ name: AccessibilityActionName | string; label?: string | undefined; }>[] | undefined",
        required: false,
      },
      table: {
        category: "Accessibility",
        type: {
          summary:
            "readonly Readonly<{ name: AccessibilityActionName | string; label?: string | undefined; }>[] | undefined",
        },
      },
    },
    accessibilityLabel: {
      control: "text",
      description:
        "Overrides the text that's read by the screen reader when the user interacts with the element. By default, the\nlabel is constructed by traversing all the children and accumulating all the Text nodes separated by space.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    accessibilityRole: {
      control: "select",
      options: [
        "search",
        "menu",
        "alert",
        "none",
        "button",
        "togglebutton",
        "link",
        "image",
        "keyboardkey",
        "text",
        "adjustable",
        "imagebutton",
        "header",
        "summary",
        "checkbox",
        "combobox",
        "menubar",
        "menuitem",
        "progressbar",
        "radio",
        "radiogroup",
        "scrollbar",
        "spinbutton",
        "switch",
        "tab",
        "tabbar",
        "tablist",
        "timer",
        "list",
        "toolbar",
      ],
      description:
        "Accessibility Role tells a person using either VoiceOver on iOS or TalkBack on Android the type of element that is focused on.",
      type: {
        name: "enum",
        value: [
          "search",
          "menu",
          "alert",
          "none",
          "button",
          "togglebutton",
          "link",
          "image",
          "keyboardkey",
          "text",
          "adjustable",
          "imagebutton",
          "header",
          "summary",
          "checkbox",
          "combobox",
          "menubar",
          "menuitem",
          "progressbar",
          "radio",
          "radiogroup",
          "scrollbar",
          "spinbutton",
          "switch",
          "tab",
          "tabbar",
          "tablist",
          "timer",
          "list",
          "toolbar",
        ],
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: "AccessibilityRole | undefined" },
      },
    },
    accessibilityState: {
      control: false,
      description:
        "Accessibility State tells a person using either VoiceOver on iOS or TalkBack on Android the state of the element currently focused on.",
      type: {
        name: "other",
        value: "AccessibilityState | undefined",
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: "AccessibilityState | undefined" },
      },
    },
    accessibilityHint: {
      control: "text",
      description:
        "An accessibility hint helps users understand what will happen when they perform an action on the accessibility element when that result is not obvious from the accessibility label.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    accessibilityValue: {
      control: false,
      description:
        "Represents the current value of a component. It can be a textual description of a component's value, or for range-based components, such as sliders and progress bars,\nit contains range information (minimum, current, and maximum).",
      type: {
        name: "other",
        value: "AccessibilityValue | undefined",
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: "AccessibilityValue | undefined" },
      },
    },
    accessibilityLiveRegion: {
      control: "select",
      options: ["none", "polite", "assertive"],
      description:
        "Indicates to accessibility services whether the user should be notified\nwhen this view changes. Works for Android API >= 19 only.",
      type: {
        name: "enum",
        value: ["none", "polite", "assertive"],
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: '"none" | "polite" | "assertive" | undefined' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-foundations-box",
    docs: {
      description: {
        component:
          "Layout-only native foundation with spacing, flex, sizing, semantic fills and optional viewport-responsive overrides. Explicit style takes precedence.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example1: Story = {
  name: "Direction: Row",
  args: { direction: "row" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="row"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example2: Story = {
  name: "Direction: Column",
  args: { direction: "column" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example3: Story = {
  name: "Direction: Row-reverse",
  args: { direction: "row-reverse" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="row-reverse"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example4: Story = {
  name: "Direction: Column-reverse",
  args: { direction: "column-reverse" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column-reverse"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example5: Story = {
  name: "Horizontal wrap",
  args: { direction: "row", wrap: "wrap", gap: 8, justify: "space-between" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction", "wrap", "gap", "justify"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="row"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n  wrap="wrap"\n  justify="space-between"\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example6: Story = {
  name: "Logical axis spacing",
  args: {
    padding: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    rowGap: 12,
    marginHorizontal: 8,
  },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: [
        "padding",
        "paddingHorizontal",
        "paddingVertical",
        "rowGap",
        "marginHorizontal",
      ],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={0}\n  background="muted"\n  radius={12}\n  paddingHorizontal={16}\n  paddingVertical={12}\n  rowGap={12}\n  marginHorizontal={8}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example7: Story = {
  name: "Independent row and column gaps",
  args: { direction: "row", wrap: "wrap", gap: 0, rowGap: 12, columnGap: 4 },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction", "wrap", "gap", "rowGap", "columnGap"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="row"\n  gap={0}\n  padding={12}\n  background="muted"\n  radius={12}\n  wrap="wrap"\n  rowGap={12}\n  columnGap={4}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example8: Story = {
  name: "Center aligned",
  args: { align: "center", justify: "center", minHeight: 200 },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["align", "justify", "minHeight"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n  align="center"\n  justify="center"\n  minHeight={200}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example9: Story = {
  name: "Stretch",
  args: { align: "stretch", width: "100%" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["align", "width"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n  align="stretch"\n  width="100%"\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example10: Story = {
  name: "Bounded width",
  args: { width: "100%", maxWidth: 420, alignSelf: "center" },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["width", "maxWidth", "alignSelf"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n  width="100%"\n  maxWidth={420}\n  alignSelf="center"\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example11: Story = {
  name: "Responsive layout",
  args: {
    responsive: {
      compact: { direction: "column", padding: 8, gap: 4 },
      medium: { direction: "row", wrap: "wrap", padding: 20, gap: 12 },
      expanded: { padding: 32, gap: 16 },
    },
  },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["responsive"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n  responsive={{\n    "compact": {\n      "direction": "column",\n      "padding": 8,\n      "gap": 4\n    },\n    "medium": {\n      "direction": "row",\n      "wrap": "wrap",\n      "padding": 20,\n      "gap": 12\n    },\n    "expanded": {\n      "padding": 32,\n      "gap": 16\n    }\n  }}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example12: Story = {
  name: "Surface fill",
  args: { background: "elevated", radius: 20, padding: 16 },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["background", "radius", "padding"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={16}\n  background="elevated"\n  radius={20}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example13: Story = {
  name: "Transparent layout",
  args: { background: "transparent", radius: 0, padding: 0 },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["background", "radius", "padding"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={0}\n  background="transparent"\n  radius={0}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
export const Example14: Story = {
  name: "Clipped boundary",
  args: { overflow: "hidden", radius: 12, maxHeight: 100 },
  render: (args) => <InteractiveExample name="Box" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Box",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "direction", expression: '"column"' },
        { name: "gap", expression: "8" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["overflow", "radius", "maxHeight"],
      defaults: {},
      imports:
        'import { Box } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Box\n  direction="column"\n  gap={8}\n  padding={12}\n  background="muted"\n  radius={12}\n  overflow="hidden"\n  maxHeight={100}\n>\n  <Text>Example content</Text>\n</Box>',
    },
  },
};
