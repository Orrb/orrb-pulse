import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Typography/NumericText",
  id: "foundations-foundations-numerictext",
  component: getFixture("NumericText").component,
  args: {
    ...{
      variant: "body",
      weight: "400",
      tabular: true,
      useGrouping: true,
      fallback: "—",
      format: "decimal",
    },
    ...getFixture("NumericText").props,
  },
  argTypes: {
    children: {
      control: "text",
      description:
        "Content rendered in the text node. The story uses editable strings; production also supports React nodes.",
      type: { name: "string", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    value: {
      control: "number",
      description:
        "When supplied, renders a formatted number instead of children.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | null | undefined" } },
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
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    locale: {
      control: "text",
      description: "BCP 47 locale; defaults to the current Pulse locale.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    minimumFractionDigits: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    maximumFractionDigits: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    useGrouping: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    fallback: {
      control: "text",
      description: "Used for null, nonfinite or unformattable values.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"—"' },
      },
    },
    format: {
      control: "select",
      options: ["decimal", "percent"],
      description: "Percent input is a ratio: 0.98 renders 98%.",
      type: { name: "enum", value: ["decimal", "percent"], required: false },
      table: {
        type: { summary: '"decimal" | "percent" | undefined' },
        defaultValue: { summary: '"decimal"' },
      },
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
    pulseDocId: "foundations-foundations-numerictext",
    docs: {
      description: {
        component:
          "Tabular text for times, counts, decimal values and percentages; optional locale-aware formatting.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: [],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText>6:30 PM</NumericText>",
    },
  },
};
export const Example1: Story = {
  name: "Variant: Heading",
  args: { variant: "heading" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["variant"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText variant="heading">6:30 PM</NumericText>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Small",
  args: { variant: "small" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["variant"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText variant="small">6:30 PM</NumericText>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Title",
  args: { variant: "title" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["variant"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText variant="title">6:30 PM</NumericText>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Body",
  args: { variant: "body" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["variant"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText variant="body">6:30 PM</NumericText>',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Caption",
  args: { variant: "caption" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["variant"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText variant="caption">6:30 PM</NumericText>',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Display",
  args: { variant: "display" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["variant"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText variant="display">6:30 PM</NumericText>',
    },
  },
};
export const Example7: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["tone"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText tone="info">6:30 PM</NumericText>',
    },
  },
};
export const Example8: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["tone"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText tone="neutral">6:30 PM</NumericText>',
    },
  },
};
export const Example9: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["tone"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText tone="success">6:30 PM</NumericText>',
    },
  },
};
export const Example10: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["tone"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText tone="warning">6:30 PM</NumericText>',
    },
  },
};
export const Example11: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["tone"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText tone="error">6:30 PM</NumericText>',
    },
  },
};
export const Example12: Story = {
  name: "Indian grouping",
  args: { value: 123456.78, locale: "en-IN" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "locale"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText value={123456.78} locale="en-IN" />',
    },
  },
};
export const Example13: Story = {
  name: "Hindi locale",
  args: { value: 123456.78, locale: "hi-IN" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "locale"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText value={123456.78} locale="hi-IN" />',
    },
  },
};
export const Example14: Story = {
  name: "Percent ratio",
  args: { value: 0.98, format: "percent" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "format"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText value={0.98} format="percent" />',
    },
  },
};
export const Example15: Story = {
  name: "Fixed precision",
  args: { value: 12.5, minimumFractionDigits: 2, maximumFractionDigits: 2 },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "minimumFractionDigits", "maximumFractionDigits"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText value={12.5} minimumFractionDigits={2} maximumFractionDigits={2} />",
    },
  },
};
export const Example16: Story = {
  name: "No grouping",
  args: { value: 123456, useGrouping: false },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "useGrouping"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText value={123456} useGrouping={false} />",
    },
  },
};
export const Example17: Story = {
  name: "Zero",
  args: { value: 0 },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText value={0} />",
    },
  },
};
export const Example18: Story = {
  name: "Negative",
  args: { value: -12.5 },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText value={-12.5} />",
    },
  },
};
export const Example19: Story = {
  name: "Missing value",
  args: { value: null },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText value={null} />",
    },
  },
};
export const Example20: Story = {
  name: "Right aligned tabular count",
  args: { value: 126, align: "right" },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "align"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: '<NumericText value={126} align="right" />',
    },
  },
};
export const Example21: Story = {
  name: "Proportional numerals",
  args: { value: 126, tabular: false },
  render: (args) => <InteractiveExample name="NumericText" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NumericText",
      fields: [{ name: "children", expression: '"6:30 PM"' }],
      explicit: ["value", "tabular"],
      defaults: {
        variant: '"body"',
        weight: '"400"',
        tabular: "true",
        useGrouping: "true",
        fallback: '"—"',
        format: '"decimal"',
      },
      imports: 'import { NumericText } from "@orrb/pulse";',
      setup: "",
      code: "<NumericText value={126} tabular={false} />",
    },
  },
};
