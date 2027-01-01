import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Compatibility/Typography",
  id: "organisms-reference-controls-typography",
  component: getFixture("Typography").component,
  args: {
    ...{ variant: "body", weight: "400" },
    ...getFixture("Typography").props,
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
      options: ["heading", "small", "title", "body", "caption", "display"],
      description: "Semantic typography scale.",
      type: {
        name: "enum",
        value: ["heading", "small", "title", "body", "caption", "display"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"heading" | "small" | "title" | "body" | "caption" | "display" | undefined',
        },
        defaultValue: { summary: '"body"' },
      },
    },
    tone: {
      control: "select",
      options: ["info", "neutral", "success", "warning", "error"],
      description: "Semantic colour role.",
      type: {
        name: "enum",
        value: ["info", "neutral", "success", "warning", "error"],
        required: false,
      },
      table: { type: { summary: "Tone | undefined" } },
    },
    disabled: {
      control: "boolean",
      description:
        "Specifies the disabled state of the text view for testing purposes.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    allowFontScaling: {
      control: "boolean",
      description:
        "Specifies whether fonts should scale to respect Text Size accessibility settings.\nThe default is `true`.",
      type: { name: "boolean", required: false },
      table: { category: "Advanced", type: { summary: "boolean | undefined" } },
    },
    ellipsizeMode: {
      control: "select",
      options: ["head", "middle", "tail", "clip"],
      description:
        'This can be one of the following values:\n\n- `head` - The line is displayed so that the end fits in the container and the missing text\nat the beginning of the line is indicated by an ellipsis glyph. e.g., "...wxyz"\n- `middle` - The line is displayed so that the beginning and end fit in the container and the\nmissing text in the middle is indicated by an ellipsis glyph. "ab...yz"\n- `tail` - The line is displayed so that the beginning fits in the container and the\nmissing text at the end of the line is indicated by an ellipsis glyph. e.g., "abcd..."\n- `clip` - Lines are not drawn past the edge of the text container.\n\nThe default is `tail`.\n\n`numberOfLines` must be set in conjunction with this prop.\n\n> `clip` is working only for iOS',
      type: {
        name: "enum",
        value: ["head", "middle", "tail", "clip"],
        required: false,
      },
      table: {
        category: "Advanced",
        type: { summary: '"head" | "middle" | "tail" | "clip" | undefined' },
      },
    },
    numberOfLines: {
      control: "number",
      description:
        "Used to truncate the text with an ellipsis after computing the text\nlayout, including line wrapping, such that the total number of lines\ndoes not exceed this number.\n\nThis prop is commonly used with `ellipsizeMode`.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    maxFontSizeMultiplier: {
      control: "number",
      description:
        "Specifies largest possible scale a font can reach when allowFontScaling is enabled. Possible values:\n- null/undefined (default): inherit from the parent node or the global default (0)\n- 0: no max, ignore parent/global default\n- >= 1: sets the maxFontSizeMultiplier of this node to this value",
      type: { name: "number", required: false },
      table: {
        category: "Advanced",
        type: { summary: "number | null | undefined" },
      },
    },
    minimumFontScale: {
      control: "number",
      description:
        "Specifies smallest possible scale a font can reach when adjustsFontSizeToFit is enabled. (values 0.01-1.0).",
      type: { name: "number", required: false },
      table: { category: "Advanced", type: { summary: "number | undefined" } },
    },
    adjustsFontSizeToFit: {
      control: "boolean",
      description:
        "Specifies whether font should be scaled down automatically to fit given style constraints.",
      type: { name: "boolean", required: false },
      table: { category: "Advanced", type: { summary: "boolean | undefined" } },
    },
    selectable: {
      control: "boolean",
      description:
        "Lets the user select text, to use the native copy and paste functionality.",
      type: { name: "boolean", required: false },
      table: { category: "Advanced", type: { summary: "boolean | undefined" } },
    },
    muted: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    weight: {
      control: "select",
      options: ["300", "400", "500", "600", "700", "800"],
      description: "",
      type: {
        name: "enum",
        value: ["300", "400", "500", "600", "700", "800"],
        required: false,
      },
      table: {
        type: {
          summary: '"300" | "400" | "500" | "600" | "700" | "800" | undefined',
        },
        defaultValue: { summary: '"400"' },
      },
    },
    color: {
      control: "color",
      description: "Explicit foreground wins over semantic tone and muted.",
      type: { name: "other", value: "string | undefined", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    align: {
      control: "select",
      options: ["auto", "center", "left", "right", "justify"],
      description: "",
      type: {
        name: "enum",
        value: ["auto", "center", "left", "right", "justify"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"auto" | "center" | "left" | "right" | "justify" | undefined',
        },
      },
    },
    lineHeight: {
      control: "number",
      description:
        "Positive logical points; omitted uses the Obsidian scale or native legacy spacing.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    letterSpacing: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    tabular: {
      control: "boolean",
      description:
        "Tabular numerals when true; proportional numerals when false.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onPress: {
      control: false,
      description:
        "This function is called on press.\nText intrinsically supports press handling with a default highlight state (which can be disabled with suppressHighlighting).",
      type: {
        name: "other",
        value: "((event: GestureResponderEvent) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary: "((event: GestureResponderEvent) => void) | undefined",
        },
      },
    },
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<TextStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<TextStyle>" },
      },
    },
    testID: {
      control: "text",
      description: "Used to locate this view in end-to-end tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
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
    pulseDocId: "organisms-reference-controls-typography",
    docs: {
      description: {
        component:
          "Compatibility name for Text. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: [],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["disabled"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  disabled\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Heading",
  args: { variant: "heading" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  variant="heading"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Small",
  args: { variant: "small" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  variant="small"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Title",
  args: { variant: "title" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  variant="title"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Body",
  args: { variant: "body" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  variant="body"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Caption",
  args: { variant: "caption" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  variant="caption"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example7: Story = {
  name: "Variant: Display",
  args: { variant: "display" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n  variant="display"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example8: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="info"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example9: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="neutral"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example10: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="success"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example11: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="warning"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
export const Example12: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="Typography" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Typography",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "onPress", expression: "() => undefined" },
        { name: "tone", expression: '"info"' },
      ],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports:
        'import { Typography } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Typography\n  onPress={() => undefined}\n  tone="error"\n>\n  <Text>Your morning commute</Text>\n</Typography>',
    },
  },
};
