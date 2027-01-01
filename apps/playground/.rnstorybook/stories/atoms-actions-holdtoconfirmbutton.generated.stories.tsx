import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/HoldToConfirmButton",
  id: "atoms-actions-holdtoconfirmbutton",
  component: getFixture("HoldToConfirmButton").component,
  args: {
    ...{ haptic: false, holdMs: 750, destructive: false },
    ...getFixture("HoldToConfirmButton").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    disabled: {
      control: "boolean",
      description: "Whether the press behavior is disabled.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | null | undefined" } },
    },
    haptic: {
      control: "boolean",
      description: "Plays a light haptic on activation (native only).",
      type: { name: "boolean", required: false },
      table: {
        category: "Advanced",
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    holdMs: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "750" },
      },
    },
    destructive: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    holdingLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    onHoldChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((holding: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((holding: boolean) => void) | undefined" },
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
    accessibilityHint: {
      control: "text",
      description: "Extra context announced after the name.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-actions-holdtoconfirmbutton",
    docs: {
      description: {
        component:
          "Deliberate press-and-hold confirmation with elapsed linear progress and semantic colors.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton label="Hold to delete" destructive onPress={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton label="Hold to delete" destructive onPress={() => undefined} disabled />',
    },
  },
};
export const Example2: Story = {
  name: "Destructive on",
  args: { destructive: true },
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: ["destructive"],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton label="Hold to delete" destructive onPress={() => undefined} />',
    },
  },
};
export const Example3: Story = {
  name: "Non-destructive confirmation",
  args: { label: "Hold to confirm", destructive: false },
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: ["label", "destructive"],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton label="Hold to confirm" destructive={false} onPress={() => undefined} />',
    },
  },
};
export const Example4: Story = {
  name: "Long hold",
  args: { holdMs: 1500 },
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: ["holdMs"],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton\n  label="Hold to delete"\n  destructive\n  onPress={() => undefined}\n  holdMs={1500}\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Explicit holding feedback",
  args: { holdingLabel: "Keep holding" },
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: ["holdingLabel"],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton\n  label="Hold to delete"\n  destructive\n  onPress={() => undefined}\n  holdingLabel="Keep holding"\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Hindi",
  args: { label: "हटाने के लिए दबाए रखें", holdingLabel: "दबाए रखें…" },
  render: (args) => (
    <InteractiveExample name="HoldToConfirmButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HoldToConfirmButton",
      fields: [
        { name: "label", expression: '"Hold to delete"' },
        { name: "destructive", expression: "true" },
        { name: "onPress", expression: "()=>undefined" },
      ],
      explicit: ["label", "holdingLabel"],
      defaults: { haptic: "false", holdMs: "750", destructive: "false" },
      imports: 'import { HoldToConfirmButton } from "@orrb/pulse";',
      setup: "",
      code: '<HoldToConfirmButton\n  label="हटाने के लिए दबाए रखें"\n  destructive\n  onPress={() => undefined}\n  holdingLabel="दबाए रखें…"\n/>',
    },
  },
};
