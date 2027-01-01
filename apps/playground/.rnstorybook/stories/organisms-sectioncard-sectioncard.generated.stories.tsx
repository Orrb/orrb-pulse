import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/SectionCard",
  id: "organisms-sectioncard-sectioncard",
  component: getFixture("SectionCard").component,
  args: { ...{}, ...getFixture("SectionCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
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
      table: { type: { summary: "CardVariant | undefined" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    action: {
      control: false,
      description: 'Trailing header control, such as a "See all" link.',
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
    pulseDocId: "organisms-sectioncard-sectioncard",
    docs: {
      description: {
        component:
          "Section Card using the supplied children, title, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  disabled\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example2: Story = {
  name: "Glass on",
  args: { glass: true },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["glass"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  glass\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Default",
  args: { variant: "default" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  variant="default"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Disabled",
  args: { variant: "disabled" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  variant="disabled"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Outlined",
  args: { variant: "outlined" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  variant="outlined"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Elevated",
  args: { variant: "elevated" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  variant="elevated"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example7: Story = {
  name: "Variant: Selected",
  args: { variant: "selected" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  variant="selected"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example8: Story = {
  name: "Direction: Row",
  args: { direction: "row" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="row"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example9: Story = {
  name: "Direction: Column",
  args: { direction: "column" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="column"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example10: Story = {
  name: "Direction: Row-reverse",
  args: { direction: "row-reverse" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="row-reverse"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example11: Story = {
  name: "Direction: Column-reverse",
  args: { direction: "column-reverse" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["direction"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  direction="column-reverse"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example12: Story = {
  name: "Material: Clear",
  args: { material: "clear" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["material"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  material="clear"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example13: Story = {
  name: "Material: Frost",
  args: { material: "frost" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["material"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  material="frost"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example14: Story = {
  name: "Material: Smoked",
  args: { material: "smoked" },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["material"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected={false}\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n  material="smoked"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
export const Example15: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="SectionCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SectionCard",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "selected", expression: "false" },
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["selected"],
      defaults: {},
      imports:
        'import { SectionCard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<SectionCard\n  selected\n  title="Your upcoming commute"\n  description="Pickup near the main entrance"\n>\n  <Text>Your morning commute</Text>\n</SectionCard>',
    },
  },
};
