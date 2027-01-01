import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";
const meta = {
  title: "Atoms/Actions/ToggleButton",
  id: "atoms-actions-togglebutton",
  component: getFixture("ToggleButton").component,
  args: { ...{}, ...getFixture("ToggleButton").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    variant: {
      control: "select",
      options: [
        "link",
        "primary",
        "secondary",
        "tertiary",
        "outline",
        "ghost",
        "destructive",
        "glass",
        "gradient",
      ],
      description: "Visual or functional variant.",
      type: {
        name: "enum",
        value: [
          "link",
          "primary",
          "secondary",
          "tertiary",
          "outline",
          "ghost",
          "destructive",
          "glass",
          "gradient",
        ],
        required: false,
      },
      table: { type: { summary: "ButtonVariant | undefined" } },
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Component size preset.",
      type: {
        name: "enum",
        value: ["xs", "sm", "md", "lg", "xl"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"small" | "medium" | "large" | "xs" | "sm" | "md" | "lg" | "xl" | undefined',
        },
      },
    },
    disabled: {
      control: "boolean",
      description: "Whether the press behavior is disabled.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | null | undefined" } },
    },
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    fullWidth: {
      control: "boolean",
      description: "Stretches to the width of the container.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    loadingLabel: {
      control: "text",
      description: "Optional visible and localized loading label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    progress: {
      control: { type: "range", min: 0, max: 1, step: 0.05 },
      description:
        "Optional determinate progress from zero to one while loading.",
      type: { name: "other", value: "number | undefined", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    icon: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Icon element.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    startIcon: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Icon before the label.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    endIcon: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Icon after the label.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    contentAlign: {
      control: "select",
      options: ["start", "center", "between"],
      description:
        "Content placement; start suits menu rows, between suits select triggers.",
      type: {
        name: "enum",
        value: ["start", "center", "between"],
        required: false,
      },
      table: {
        type: { summary: '"start" | "center" | "between" | undefined' },
      },
    },
    haptic: {
      control: "boolean",
      description: "Plays a light haptic on activation (native only).",
      type: { name: "boolean", required: false },
      table: { category: "Advanced", type: { summary: "boolean | undefined" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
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
    onClick: {
      control: false,
      description: "",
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
    testID: {
      control: "text",
      description: "Used to locate this view in end-to-end tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
    onBlur: {
      control: false,
      description: "Called after the element loses focus.",
      type: {
        name: "other",
        value:
          "((event: NativeSyntheticEvent<TargetedEvent>) => void) | null | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "((event: NativeSyntheticEvent<TargetedEvent>) => void) | null | undefined",
        },
      },
    },
    onFocus: {
      control: false,
      description: "Called after the element is focused.",
      type: {
        name: "other",
        value:
          "((event: NativeSyntheticEvent<TargetedEvent>) => void) | null | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "((event: NativeSyntheticEvent<TargetedEvent>) => void) | null | undefined",
        },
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
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<ViewStyle>" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-actions-togglebutton",
    docs: {
      description: {
        component: "Toggle Button using the supplied label, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected disabled />',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Link",
  args: { variant: "link" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="link" />',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Primary",
  args: { variant: "primary" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="primary" />',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Secondary",
  args: { variant: "secondary" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="secondary" />',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Tertiary",
  args: { variant: "tertiary" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="tertiary" />',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Outline",
  args: { variant: "outline" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="outline" />',
    },
  },
};
export const Example7: Story = {
  name: "Variant: Ghost",
  args: { variant: "ghost" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="ghost" />',
    },
  },
};
export const Example8: Story = {
  name: "Variant: Destructive",
  args: { variant: "destructive" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="destructive" />',
    },
  },
};
export const Example9: Story = {
  name: "Variant: Glass",
  args: { variant: "glass" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="glass" />',
    },
  },
};
export const Example10: Story = {
  name: "Variant: Gradient",
  args: { variant: "gradient" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected variant="gradient" />',
    },
  },
};
export const Example11: Story = {
  name: "Size: Xs",
  args: { size: "xs" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected size="xs" />',
    },
  },
};
export const Example12: Story = {
  name: "Size: Sm",
  args: { size: "sm" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected size="sm" />',
    },
  },
};
export const Example13: Story = {
  name: "Size: Md",
  args: { size: "md" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected size="md" />',
    },
  },
};
export const Example14: Story = {
  name: "Size: Lg",
  args: { size: "lg" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected size="lg" />',
    },
  },
};
export const Example15: Story = {
  name: "Size: Xl",
  args: { size: "xl" },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected size="xl" />',
    },
  },
};
export const Example16: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["loading"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected loading />',
    },
  },
};
export const Example17: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="ToggleButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButton",
      fields: [
        { name: "label", expression: '"Weekdays"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["selected"],
      defaults: {},
      imports: 'import { ToggleButton } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButton label="Weekdays" onPress={() => undefined} selected />',
    },
  },
};
