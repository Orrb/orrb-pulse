import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Surfaces/Surface",
  id: "foundations-foundations-surface",
  component: getFixture("Surface").component,
  args: {
    ...{
      overflow: "hidden",
      material: "frost",
      elevated: false,
      border: "default",
    },
    ...getFixture("Surface").props,
  },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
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
        defaultValue: { summary: '"hidden"' },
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
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "primitive.spacing.lg" },
      },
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
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "primitive.radius.lg" },
      },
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
      table: {
        type: { summary: '"clear" | "frost" | "smoked" | undefined' },
        defaultValue: { summary: '"frost"' },
      },
    },
    elevated: {
      control: "boolean",
      description:
        "Backward-compatible raised-surface flag; surfaceTone takes precedence.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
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
      table: {
        type: { summary: "SurfaceBorder | undefined" },
        defaultValue: { summary: '"default"' },
      },
    },
    highlight: {
      control: "boolean",
      description:
        "Ambient top edge; defaults to enabled for Obsidian glass surfaces unless border is none.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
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
    pulseDocId: "foundations-foundations-surface",
    docs: {
      description: {
        component:
          "Semantic solid or glass layout surface with accessible transparency fallback, content spacing, configurable borders and optional top-edge highlight.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: [],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8}><Text>Example content</Text></Surface>",
    },
  },
};
export const Example1: Story = {
  name: "Direction: Row",
  args: { direction: "row" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["direction"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} direction="row"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example2: Story = {
  name: "Direction: Column",
  args: { direction: "column" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["direction"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} direction="column"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example3: Story = {
  name: "Direction: Row-reverse",
  args: { direction: "row-reverse" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["direction"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} direction="row-reverse"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example4: Story = {
  name: "Direction: Column-reverse",
  args: { direction: "column-reverse" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["direction"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} direction="column-reverse"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example5: Story = {
  name: "Glass on",
  args: { glass: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["glass"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8} glass><Text>Example content</Text></Surface>",
    },
  },
};
export const Example6: Story = {
  name: "Material: Clear",
  args: { material: "clear", glass: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["material", "glass"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} material="clear" glass><Text>Example content</Text></Surface>',
    },
  },
};
export const Example7: Story = {
  name: "Material: Frost",
  args: { material: "frost", glass: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["material", "glass"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} material="frost" glass><Text>Example content</Text></Surface>',
    },
  },
};
export const Example8: Story = {
  name: "Material: Smoked",
  args: { material: "smoked", glass: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["material", "glass"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} material="smoked" glass><Text>Example content</Text></Surface>',
    },
  },
};
export const Example9: Story = {
  name: "Elevated on",
  args: { elevated: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["elevated"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8} elevated><Text>Example content</Text></Surface>",
    },
  },
};
export const Example10: Story = {
  name: "Solid standard",
  args: { glass: false },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["glass"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8} glass={false}><Text>Example content</Text></Surface>",
    },
  },
};
export const Example11: Story = {
  name: "Raised surface",
  args: { glass: false, surfaceTone: "elevated" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["glass", "surfaceTone"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} glass={false} surfaceTone="elevated"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example12: Story = {
  name: "Muted surface",
  args: { glass: false, surfaceTone: "muted" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["glass", "surfaceTone"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} glass={false} surfaceTone="muted"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example13: Story = {
  name: "Legacy elevated flag",
  args: { glass: false, elevated: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["glass", "elevated"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8} glass={false} elevated><Text>Example content</Text></Surface>",
    },
  },
};
export const Example14: Story = {
  name: "Glass inherits theme",
  args: {},
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: [],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8}><Text>Example content</Text></Surface>",
    },
  },
};
export const Example15: Story = {
  name: "No border",
  args: { border: "none" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["border"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} border="none"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example16: Story = {
  name: "Subtle hairline",
  args: { border: "subtle" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["border"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} border="subtle"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example17: Story = {
  name: "Strong border",
  args: { border: "strong" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["border"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface gap={8} border="strong"><Text>Example content</Text></Surface>',
    },
  },
};
export const Example18: Story = {
  name: "Explicit ambient highlight",
  args: { highlight: true },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["highlight"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8} highlight><Text>Example content</Text></Surface>",
    },
  },
};
export const Example19: Story = {
  name: "No highlight",
  args: { highlight: false },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["highlight"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={8} highlight={false}><Text>Example content</Text></Surface>",
    },
  },
};
export const Example20: Story = {
  name: "Zero radius and padding",
  args: { radius: 0, padding: 0, gap: 0 },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["radius", "padding", "gap"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Surface gap={0} radius={0} padding={0}><Text>Example content</Text></Surface>",
    },
  },
};
export const Example21: Story = {
  name: "Responsive surface",
  args: {
    responsive: {
      compact: { padding: 8, radius: 12 },
      medium: { padding: 24, radius: 24 },
      expanded: { padding: 32 },
    },
  },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["responsive"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface\n  gap={8}\n  responsive={{\n    "compact": {\n      "padding": 8,\n      "radius": 12\n    },\n    "medium": {\n      "padding": 24,\n      "radius": 24\n    },\n    "expanded": {\n      "padding": 32\n    }\n  }}\n>\n  <Text>Example content</Text>\n</Surface>',
    },
  },
};
export const Example22: Story = {
  name: "Horizontal content flow",
  args: { direction: "row", wrap: "wrap", justify: "space-between" },
  render: (args) => <InteractiveExample name="Surface" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Surface",
      fields: [
        { name: "children", expression: "boxPreviewNode" },
        { name: "gap", expression: "8" },
      ],
      explicit: ["direction", "wrap", "justify"],
      defaults: {
        overflow: '"hidden"',
        padding: "primitive.spacing.lg",
        radius: "primitive.radius.lg",
        material: '"frost"',
        elevated: "false",
        border: '"default"',
      },
      imports:
        'import { Surface } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Surface\n  gap={8}\n  direction="row"\n  wrap="wrap"\n  justify="space-between"\n>\n  <Text>Example content</Text>\n</Surface>',
    },
  },
};
