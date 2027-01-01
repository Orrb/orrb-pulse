import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/Stack",
  id: "foundations-foundations-stack",
  component: getFixture("Stack").component,
  args: {
    ...{ direction: "column", density: "comfortable" },
    ...getFixture("Stack").props,
  },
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
        defaultValue: { summary: '"column"' },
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
    density: {
      control: "select",
      options: ["compact", "comfortable", "spacious"],
      description:
        "Preset child spacing; an explicit gap (including zero) takes precedence.",
      type: {
        name: "enum",
        value: ["compact", "comfortable", "spacious"],
        required: false,
      },
      table: {
        type: { summary: "StackDensity | undefined" },
        defaultValue: { summary: '"comfortable"' },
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
    pulseDocId: "foundations-foundations-stack",
    docs: {
      description: {
        component:
          "Column-first layout using Box, density presets and optional responsive overrides; all native layout props remain available.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: [],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack padding={12} background="muted" radius={12}><Text>Example content</Text></Stack>',
    },
  },
};
export const Example1: Story = {
  name: "Direction: Row",
  args: { direction: "row" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  direction="row"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example2: Story = {
  name: "Direction: Column",
  args: { direction: "column" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  direction="column"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example3: Story = {
  name: "Direction: Row-reverse",
  args: { direction: "row-reverse" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  direction="row-reverse"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example4: Story = {
  name: "Direction: Column-reverse",
  args: { direction: "column-reverse" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["direction"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  direction="column-reverse"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example5: Story = {
  name: "Compact density",
  args: { density: "compact" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["density"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  density="compact"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example6: Story = {
  name: "Comfortable density",
  args: { density: "comfortable" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["density"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  density="comfortable"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example7: Story = {
  name: "Spacious density",
  args: { density: "spacious" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["density"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  density="spacious"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example8: Story = {
  name: "Zero spacing",
  args: { gap: 0 },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["gap"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack padding={12} background="muted" radius={12} gap={0}><Text>Example content</Text></Stack>',
    },
  },
};
export const Example9: Story = {
  name: "Explicit gap overrides density",
  args: { density: "spacious", gap: 4 },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["density", "gap"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  density="spacious"\n  gap={4}\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example10: Story = {
  name: "Center aligned",
  args: { align: "center" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["align"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  align="center"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example11: Story = {
  name: "Responsive density and direction",
  args: {
    responsive: {
      compact: { gap: 4 },
      medium: { direction: "row", wrap: "wrap", gap: 16 },
      expanded: { gap: 24 },
    },
  },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["responsive"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  responsive={{\n    "compact": {\n      "gap": 4\n    },\n    "medium": {\n      "direction": "row",\n      "wrap": "wrap",\n      "gap": 16\n    },\n    "expanded": {\n      "gap": 24\n    }\n  }}\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
export const Example12: Story = {
  name: "Bounded vertical group",
  args: { maxWidth: 420, width: "100%", alignSelf: "center" },
  render: (args) => <InteractiveExample name="Stack" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Stack",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "padding", expression: "12" },
        { name: "background", expression: '"muted"' },
        { name: "radius", expression: "12" },
      ],
      explicit: ["maxWidth", "width", "alignSelf"],
      defaults: { direction: '"column"', density: '"comfortable"' },
      imports:
        'import { Stack } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Stack\n  padding={12}\n  background="muted"\n  radius={12}\n  maxWidth={420}\n  width="100%"\n  alignSelf="center"\n>\n  <Text>Example content</Text>\n</Stack>',
    },
  },
};
