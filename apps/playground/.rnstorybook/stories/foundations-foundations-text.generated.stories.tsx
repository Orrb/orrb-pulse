import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Typography/Text",
  id: "foundations-foundations-text",
  component: getFixture("Text").component,
  args: { ...{ variant: "body", weight: "400" }, ...getFixture("Text").props },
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
    pulseDocId: "foundations-foundations-text",
    docs: {
      description: {
        component:
          "Semantic mobile text with a shared line-height scale, tone, weight, alignment, tracking, tabular figures and native text scaling.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: [],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text>Your morning commute</Text>",
    },
  },
};
export const Example1: Story = {
  name: "Variant: Heading",
  args: { variant: "heading" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text variant="heading">Your morning commute</Text>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Small",
  args: { variant: "small" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text variant="small">Your morning commute</Text>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Title",
  args: { variant: "title" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text variant="title">Your morning commute</Text>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Body",
  args: { variant: "body" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text variant="body">Your morning commute</Text>',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Caption",
  args: { variant: "caption" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text variant="caption">Your morning commute</Text>',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Display",
  args: { variant: "display" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["variant"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text variant="display">Your morning commute</Text>',
    },
  },
};
export const Example7: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text tone="info">Your morning commute</Text>',
    },
  },
};
export const Example8: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text tone="neutral">Your morning commute</Text>',
    },
  },
};
export const Example9: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text tone="success">Your morning commute</Text>',
    },
  },
};
export const Example10: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text tone="warning">Your morning commute</Text>',
    },
  },
};
export const Example11: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["tone"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text tone="error">Your morning commute</Text>',
    },
  },
};
export const Example12: Story = {
  name: "Hindi content",
  args: { children: "आपकी सुबह की यात्रा" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["children"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text>आपकी सुबह की यात्रा</Text>",
    },
  },
};
export const Example13: Story = {
  name: "Long wrapping content",
  args: {
    children:
      "Pickup at Cyber Towers Gate 2 near the main security entrance. Allow extra time when walking from the office.",
  },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["children"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text>\n  Pickup at Cyber Towers Gate 2 near the main security entrance. Allow extra time when walking from the office.\n</Text>",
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
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["children", "numberOfLines", "ellipsizeMode"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text\n  numberOfLines={1}\n  ellipsizeMode="tail"\n>\n  Pickup at Cyber Towers Gate 2 near the main security entrance\n</Text>',
    },
  },
};
export const Example15: Story = {
  name: "Centered text",
  args: { align: "center" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["align"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text align="center">Your morning commute</Text>',
    },
  },
};
export const Example16: Story = {
  name: "Right aligned",
  args: { align: "right" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["align"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text align="right">Your morning commute</Text>',
    },
  },
};
export const Example17: Story = {
  name: "Weight 300",
  args: { weight: "300" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["weight"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text weight="300">Your morning commute</Text>',
    },
  },
};
export const Example18: Story = {
  name: "Weight 400",
  args: { weight: "400" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["weight"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text weight="400">Your morning commute</Text>',
    },
  },
};
export const Example19: Story = {
  name: "Weight 500",
  args: { weight: "500" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["weight"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text weight="500">Your morning commute</Text>',
    },
  },
};
export const Example20: Story = {
  name: "Weight 600",
  args: { weight: "600" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["weight"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text weight="600">Your morning commute</Text>',
    },
  },
};
export const Example21: Story = {
  name: "Weight 700",
  args: { weight: "700" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["weight"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text weight="700">Your morning commute</Text>',
    },
  },
};
export const Example22: Story = {
  name: "Weight 800",
  args: { weight: "800" },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["weight"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Text weight="800">Your morning commute</Text>',
    },
  },
};
export const Example23: Story = {
  name: "Custom metrics",
  args: { lineHeight: 28, letterSpacing: 0.3 },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["lineHeight", "letterSpacing"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text lineHeight={28} letterSpacing={0.3}>Your morning commute</Text>",
    },
  },
};
export const Example24: Story = {
  name: "Muted text",
  args: { muted: true },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["muted"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text muted>Your morning commute</Text>",
    },
  },
};
export const Example25: Story = {
  name: "Selectable location",
  args: { children: "Cyber Towers · Gate 2", selectable: true },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["children", "selectable"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text selectable>Cyber Towers · Gate 2</Text>",
    },
  },
};
export const Example26: Story = {
  name: "Tabular time",
  args: { children: "6:30 PM", tabular: true },
  render: (args) => <InteractiveExample name="Text" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Text",
      fields: [{ name: "children", expression: '"Your morning commute"' }],
      explicit: ["children", "tabular"],
      defaults: { variant: '"body"', weight: '"400"' },
      imports: 'import { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Text tabular>6:30 PM</Text>",
    },
  },
};
