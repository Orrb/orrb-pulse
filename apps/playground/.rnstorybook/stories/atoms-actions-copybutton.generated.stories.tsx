import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/CopyButton",
  id: "atoms-actions-copybutton",
  component: getFixture("CopyButton").component,
  args: {
    ...{ feedbackMs: 1800, disabled: false, variant: "outline" },
    ...getFixture("CopyButton").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
      table: {
        type: { summary: "ButtonVariant | undefined" },
        defaultValue: { summary: '"outline"' },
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
    copiedLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    errorLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    feedbackMs: {
      control: "number",
      description:
        "Time to retain success/error feedback; zero retains until the next copy.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1800" },
      },
    },
    onCopied: {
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
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((e: unknown) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((e: unknown) => void) | undefined" },
      },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-actions-copybutton",
    docs: {
      description: {
        component: "Clipboard action with pending, success and retry feedback.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} disabled />',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Link",
  args: { variant: "link" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="link" />',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Primary",
  args: { variant: "primary" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="primary" />',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Secondary",
  args: { variant: "secondary" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="secondary" />',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Tertiary",
  args: { variant: "tertiary" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="tertiary" />',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Outline",
  args: { variant: "outline" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="outline" />',
    },
  },
};
export const Example7: Story = {
  name: "Variant: Ghost",
  args: { variant: "ghost" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="ghost" />',
    },
  },
};
export const Example8: Story = {
  name: "Variant: Destructive",
  args: { variant: "destructive" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="destructive" />',
    },
  },
};
export const Example9: Story = {
  name: "Variant: Glass",
  args: { variant: "glass" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="glass" />',
    },
  },
};
export const Example10: Story = {
  name: "Variant: Gradient",
  args: { variant: "gradient" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["variant"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} variant="gradient" />',
    },
  },
};
export const Example11: Story = {
  name: "Custom feedback",
  args: { copiedLabel: "Plate copied", errorLabel: "Copy unavailable" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["copiedLabel", "errorLabel"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton\n  value="TS 09 •• 4821"\n  onCopied={() => undefined}\n  copiedLabel="Plate copied"\n  errorLabel="Copy unavailable"\n/>',
    },
  },
};
export const Example12: Story = {
  name: "Persistent feedback",
  args: { feedbackMs: 0 },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["feedbackMs"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="TS 09 •• 4821" onCopied={() => undefined} feedbackMs={0} />',
    },
  },
};
export const Example13: Story = {
  name: "Empty value",
  args: { value: "" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton value="" onCopied={() => undefined} />',
    },
  },
};
export const Example14: Story = {
  name: "Hindi label",
  args: { label: "कॉपी करें", copiedLabel: "कॉपी हो गया" },
  render: (args) => <InteractiveExample name="CopyButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyButton",
      fields: [
        { name: "value", expression: '"TS 09 •• 4821"' },
        { name: "onCopied", expression: "()=>undefined" },
      ],
      explicit: ["label", "copiedLabel"],
      defaults: { feedbackMs: "1800", disabled: "false", variant: '"outline"' },
      imports: 'import { CopyButton } from "@orrb/pulse";',
      setup: "",
      code: '<CopyButton\n  value="TS 09 •• 4821"\n  onCopied={() => undefined}\n  label="कॉपी करें"\n  copiedLabel="कॉपी हो गया"\n/>',
    },
  },
};
