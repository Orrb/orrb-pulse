import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Typography/Heading",
  id: "foundations-foundations-heading",
  component: getFixture("Heading").component,
  args: {
    ...{ accessibilityRole: "header", variant: "heading", weight: "700" },
    ...getFixture("Heading").props,
  },
  argTypes: {
    children: {
      control: "text",
      description:
        "Content rendered in the text node. The story uses editable strings; production also supports React nodes.",
      type: { name: "string", required: false },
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
        defaultValue: { summary: '"heading"' },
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
        defaultValue: { summary: '"700"' },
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
    level: {
      control: "select",
      options: [1, 2, 3, 4, 5, 6],
      description:
        "Document heading level on web; native exposes the header role.",
      type: { name: "enum", value: [1, 2, 3, 4, 5, 6], required: false },
      table: { type: { summary: "1 | 2 | 3 | 4 | 5 | 6 | undefined" } },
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
        defaultValue: { summary: '"header"' },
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
    pulseDocId: "foundations-foundations-heading",
    docs: {
      description: {
        component:
          "Semantic native header with configurable web heading level and inherited typography controls.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: [],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading>Your next ride</Heading>",
    },
  },
};
export const Example1: Story = {
  name: "Variant: Heading",
  args: { variant: "heading" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["variant"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading variant="heading">Your next ride</Heading>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Small",
  args: { variant: "small" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["variant"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading variant="small">Your next ride</Heading>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Title",
  args: { variant: "title" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["variant"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading variant="title">Your next ride</Heading>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Body",
  args: { variant: "body" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["variant"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading variant="body">Your next ride</Heading>',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Caption",
  args: { variant: "caption" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["variant"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading variant="caption">Your next ride</Heading>',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Display",
  args: { variant: "display" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["variant"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading variant="display">Your next ride</Heading>',
    },
  },
};
export const Example7: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["tone"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading tone="info">Your next ride</Heading>',
    },
  },
};
export const Example8: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["tone"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading tone="neutral">Your next ride</Heading>',
    },
  },
};
export const Example9: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["tone"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading tone="success">Your next ride</Heading>',
    },
  },
};
export const Example10: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["tone"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading tone="warning">Your next ride</Heading>',
    },
  },
};
export const Example11: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["tone"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading tone="error">Your next ride</Heading>',
    },
  },
};
export const Example12: Story = {
  name: "Hindi content",
  args: { children: "आपकी अगली यात्रा" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["children"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading>आपकी अगली यात्रा</Heading>",
    },
  },
};
export const Example13: Story = {
  name: "Long wrapping content",
  args: {
    children:
      "Pickup at Cyber Towers Gate 2 near the main security entrance. Allow extra time when walking from the office.",
  },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["children"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading>\n  Pickup at Cyber Towers Gate 2 near the main security entrance. Allow extra time when walking from the office.\n</Heading>",
    },
  },
};
export const Example14: Story = {
  name: "One line ellipsis",
  args: {
    children: "Pickup at Cyber Towers Gate 2 near the main security entrance",
    numberOfLines: 1,
    ellipsizeMode: "tail",
  },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["children", "numberOfLines", "ellipsizeMode"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading\n  numberOfLines={1}\n  ellipsizeMode="tail"\n>\n  Pickup at Cyber Towers Gate 2 near the main security entrance\n</Heading>',
    },
  },
};
export const Example15: Story = {
  name: "Centered text",
  args: { align: "center" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["align"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading align="center">Your next ride</Heading>',
    },
  },
};
export const Example16: Story = {
  name: "Right aligned",
  args: { align: "right" },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["align"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: '<Heading align="right">Your next ride</Heading>',
    },
  },
};
export const Example17: Story = {
  name: "Heading level 1",
  args: { level: 1 },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["level"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading level={1}>Your next ride</Heading>",
    },
  },
};
export const Example18: Story = {
  name: "Heading level 2",
  args: { level: 2 },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["level"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading level={2}>Your next ride</Heading>",
    },
  },
};
export const Example19: Story = {
  name: "Heading level 3",
  args: { level: 3 },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["level"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading level={3}>Your next ride</Heading>",
    },
  },
};
export const Example20: Story = {
  name: "Heading level 4",
  args: { level: 4 },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["level"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading level={4}>Your next ride</Heading>",
    },
  },
};
export const Example21: Story = {
  name: "Heading level 5",
  args: { level: 5 },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["level"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading level={5}>Your next ride</Heading>",
    },
  },
};
export const Example22: Story = {
  name: "Heading level 6",
  args: { level: 6 },
  render: (args) => <InteractiveExample name="Heading" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Heading",
      fields: [{ name: "children", expression: '"Your next ride"' }],
      explicit: ["level"],
      defaults: {
        accessibilityRole: '"header"',
        variant: '"heading"',
        weight: '"700"',
      },
      imports: 'import { Heading } from "@orrb/pulse";',
      setup: "",
      code: "<Heading level={6}>Your next ride</Heading>",
    },
  },
};
