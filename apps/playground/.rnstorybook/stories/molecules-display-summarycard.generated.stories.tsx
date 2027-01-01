import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/SummaryCard",
  id: "molecules-display-summarycard",
  component: getFixture("SummaryCard").component,
  args: { ...{}, ...getFixture("SummaryCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    aspectRatio: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    radius: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    glass: {
      control: "boolean",
      description:
        "Force glass or solid; otherwise inherit the theme material.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    material: {
      control: "select",
      options: ["clear", "frost", "smoked"],
      description: "Blur intensity, only when glass is enabled and permitted.",
      type: {
        name: "enum",
        value: ["clear", "frost", "smoked"],
        required: false,
      },
      table: { type: { summary: '"clear" | "frost" | "smoked" | undefined' } },
    },
    elevated: {
      control: "boolean",
      description:
        "Backward-compatible raised-surface flag; surfaceTone takes precedence.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    surfaceTone: {
      control: "select",
      options: ["surface", "elevated", "muted"],
      description:
        "Semantic fill when glass is disabled or accessibility requires a solid surface.",
      type: {
        name: "enum",
        value: ["surface", "elevated", "muted"],
        required: false,
      },
      table: { type: { summary: "SurfaceTone | undefined" } },
    },
    border: {
      control: "select",
      options: ["default", "none", "subtle", "strong"],
      description:
        "Decorative border treatment; strong uses the contrast-aware control border.",
      type: {
        name: "enum",
        value: ["default", "none", "subtle", "strong"],
        required: false,
      },
      table: { type: { summary: "SurfaceBorder | undefined" } },
    },
    highlight: {
      control: "boolean",
      description:
        "Ambient top edge; defaults to enabled for Obsidian glass surfaces unless border is none.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    width: {
      control: false,
      description: "",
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
      control: false,
      description: "",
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
      control: false,
      description: "",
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
      control: false,
      description: "",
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
      control: false,
      description: "",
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
      control: false,
      description: "",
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
    basis: {
      control: false,
      description: "",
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
    responsive: {
      control: false,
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
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; value: string; }[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "{ label: string; value: string; }[] | undefined" },
      },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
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
    pulseDocId: "molecules-display-summarycard",
    docs: {
      description: {
        component:
          "Summary Card using the supplied children, title, description, items.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example1: Story = {
  name: "Direction: Row",
  args: { direction: "row" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="row"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example2: Story = {
  name: "Direction: Column",
  args: { direction: "column" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="column"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example3: Story = {
  name: "Direction: Row-reverse",
  args: { direction: "row-reverse" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="row-reverse"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example4: Story = {
  name: "Direction: Column-reverse",
  args: { direction: "column-reverse" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="column-reverse"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example5: Story = {
  name: "Glass on",
  args: { glass: true },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["glass"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  glass\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example6: Story = {
  name: "Material: Clear",
  args: { material: "clear" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["material"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  material="clear"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example7: Story = {
  name: "Material: Frost",
  args: { material: "frost" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["material"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  material="frost"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example8: Story = {
  name: "Material: Smoked",
  args: { material: "smoked" },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["material"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  material="smoked"\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
export const Example9: Story = {
  name: "Elevated on",
  args: { elevated: true },
  render: (args) => <InteractiveExample name="SummaryCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SummaryCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["elevated"],
      defaults: {},
      imports:
        'import { SummaryCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SummaryCard\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  elevated\n>\n  <Text>Your morning commute</Text>\n</SummaryCard>',
    },
  },
};
