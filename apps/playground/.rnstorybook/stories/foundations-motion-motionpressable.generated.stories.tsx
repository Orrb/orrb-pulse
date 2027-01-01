import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Foundations/Motion/MotionPressable",
  id: "foundations-motion-motionpressable",
  component: getFixture("MotionPressable").component,
  args: { ...{}, ...getFixture("MotionPressable").props },
  argTypes: {
    children: {
      control: false,
      description:
        "Either children or a render prop that receives a boolean reflecting whether\nthe component is currently pressed.",
      type: {
        name: "other",
        value:
          "React.ReactNode | ((state: PressableStateCallbackType) => React.ReactNode)",
        required: false,
      },
      table: {
        type: {
          summary:
            "React.ReactNode | ((state: PressableStateCallbackType) => React.ReactNode)",
        },
      },
    },
    disabled: {
      control: "boolean",
      description: "Whether the press behavior is disabled.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | null | undefined" } },
    },
    feedback: {
      control: "select",
      options: ["none", "subtle"],
      description:
        "Automatic dimming; caller pressed styles still apply without automatic feedback.",
      type: { name: "enum", value: ["none", "subtle"], required: false },
      table: { type: { summary: '"none" | "subtle" | undefined' } },
    },
    pressOpacity: {
      control: { type: "range", min: 0, max: 1, step: 0.05 },
      description: "Relative opacity while pressed (0–1).",
      type: { name: "other", value: "number | undefined", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    onPress: {
      control: false,
      description: "Called when a single tap gesture is detected.",
      type: {
        name: "other",
        value: "((event: GestureResponderEvent) => void) | null | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "((event: GestureResponderEvent) => void) | null | undefined",
        },
      },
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
    style: {
      control: false,
      description:
        "Either view styles or a function that receives a boolean reflecting whether\nthe component is currently pressed and returns view styles.",
      type: {
        name: "other",
        value:
          "StyleProp<ViewStyle> | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>)",
        required: false,
      },
      table: {
        category: "Advanced",
        type: {
          summary:
            "StyleProp<ViewStyle> | ((state: PressableStateCallbackType) => StyleProp<ViewStyle>)",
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
    testID: {
      control: "text",
      description: "Used to locate this view in end-to-end tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-motion-motionpressable",
    docs: {
      description: {
        component: "Shared interruption-safe press opacity on native and web.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MotionPressable" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionPressable",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "()=>undefined" },
        { name: "style", expression: "{padding:12,minHeight:48}" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { MotionPressable } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionPressable\n  onPress={() => undefined}\n  style={{padding:12,minHeight:48}}\n>\n  <Text>Your morning commute</Text>\n</MotionPressable>",
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="MotionPressable" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionPressable",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "()=>undefined" },
        { name: "style", expression: "{padding:12,minHeight:48}" },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports:
        'import { MotionPressable } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionPressable\n  onPress={() => undefined}\n  style={{padding:12,minHeight:48}}\n  disabled\n>\n  <Text>Your morning commute</Text>\n</MotionPressable>",
    },
  },
};
export const Example2: Story = {
  name: "Subtle feedback",
  args: { feedback: "subtle" },
  render: (args) => <InteractiveExample name="MotionPressable" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionPressable",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "()=>undefined" },
        { name: "style", expression: "{padding:12,minHeight:48}" },
      ],
      explicit: ["feedback"],
      defaults: {},
      imports:
        'import { MotionPressable } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MotionPressable\n  onPress={() => undefined}\n  style={{padding:12,minHeight:48}}\n  feedback="subtle"\n>\n  <Text>Your morning commute</Text>\n</MotionPressable>',
    },
  },
};
export const Example3: Story = {
  name: "No automatic feedback",
  args: { feedback: "none" },
  render: (args) => <InteractiveExample name="MotionPressable" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionPressable",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "()=>undefined" },
        { name: "style", expression: "{padding:12,minHeight:48}" },
      ],
      explicit: ["feedback"],
      defaults: {},
      imports:
        'import { MotionPressable } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<MotionPressable\n  onPress={() => undefined}\n  style={{padding:12,minHeight:48}}\n  feedback="none"\n>\n  <Text>Your morning commute</Text>\n</MotionPressable>',
    },
  },
};
export const Example4: Story = {
  name: "Custom pressed opacity",
  args: { pressOpacity: 0.75 },
  render: (args) => <InteractiveExample name="MotionPressable" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MotionPressable",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "()=>undefined" },
        { name: "style", expression: "{padding:12,minHeight:48}" },
      ],
      explicit: ["pressOpacity"],
      defaults: {},
      imports:
        'import { MotionPressable } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<MotionPressable\n  onPress={() => undefined}\n  style={{padding:12,minHeight:48}}\n  pressOpacity={0.75}\n>\n  <Text>Your morning commute</Text>\n</MotionPressable>",
    },
  },
};
