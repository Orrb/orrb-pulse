import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Surfaces/Card",
  id: "organisms-card-card",
  component: getFixture("Card").component,
  args: {
    ...{ variant: "default", selected: false, disabled: false },
    ...getFixture("Card").props,
  },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    variant: {
      control: "select",
      options: ["default", "disabled", "outlined", "elevated", "selected"],
      description: "Visual or functional variant.",
      type: {
        name: "enum",
        value: ["default", "disabled", "outlined", "elevated", "selected"],
        required: false,
      },
      table: {
        type: { summary: "CardVariant | undefined" },
        defaultValue: { summary: '"default"' },
      },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    glass: {
      control: "boolean",
      description:
        "Force glass or solid; otherwise inherit the theme material.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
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
    onPress: {
      control: false,
      description:
        "Makes the whole card a single button; omit for static cards.",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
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
    pulseDocId: "organisms-card-card",
    docs: {
      description: {
        component: "Groups related content in one bounded surface.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Card onPress={() => undefined}><Text>Your morning commute</Text></Card>",
    },
  },
};
export const Example1: Story = {
  name: "Glass on",
  args: { glass: true },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["glass"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Card onPress={() => undefined} glass><Text>Your morning commute</Text></Card>",
    },
  },
};
export const Example2: Story = {
  name: "Direction: Row",
  args: { direction: "row" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["direction"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} direction="row"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example3: Story = {
  name: "Direction: Column",
  args: { direction: "column" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["direction"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} direction="column"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example4: Story = {
  name: "Direction: Row-reverse",
  args: { direction: "row-reverse" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["direction"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card\n  onPress={() => undefined}\n  direction="row-reverse"\n>\n  <Text>Your morning commute</Text>\n</Card>',
    },
  },
};
export const Example5: Story = {
  name: "Direction: Column-reverse",
  args: { direction: "column-reverse" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["direction"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card\n  onPress={() => undefined}\n  direction="column-reverse"\n>\n  <Text>Your morning commute</Text>\n</Card>',
    },
  },
};
export const Example6: Story = {
  name: "Material: Clear",
  args: { material: "clear" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["material"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} material="clear"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example7: Story = {
  name: "Material: Frost",
  args: { material: "frost" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["material"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} material="frost"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example8: Story = {
  name: "Material: Smoked",
  args: { material: "smoked" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["material"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} material="smoked"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example9: Story = {
  name: "Variant: Default",
  args: { variant: "default" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["variant"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} variant="default"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example10: Story = {
  name: "Variant: Disabled",
  args: { variant: "disabled" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["variant"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} variant="disabled"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example11: Story = {
  name: "Variant: Outlined",
  args: { variant: "outlined" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["variant"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} variant="outlined"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example12: Story = {
  name: "Variant: Elevated",
  args: { variant: "elevated" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["variant"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} variant="elevated"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example13: Story = {
  name: "Variant: Selected",
  args: { variant: "selected" },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["variant"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Card onPress={() => undefined} variant="selected"><Text>Your morning commute</Text></Card>',
    },
  },
};
export const Example14: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["selected"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Card selected onPress={() => undefined}><Text>Your morning commute</Text></Card>",
    },
  },
};
export const Example15: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Card" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Card",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        padding: "primitive.spacing.lg",
        variant: '"default"',
        selected: "false",
        disabled: "false",
      },
      imports:
        'import { Card } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Card onPress={() => undefined} disabled><Text>Your morning commute</Text></Card>",
    },
  },
};
