import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/Tabs",
  id: "mobile-navigation-tabs",
  component: getFixture("Tabs").component,
  args: { ...{ disabled: false }, ...getFixture("Tabs").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    scrollable: {
      control: "boolean",
      description:
        "Use for longer option sets; keeps individual touch targets at least 48 points wide.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((v: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((v: string) => void) | undefined" },
      },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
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
    pulseDocId: "mobile-navigation-tabs",
    docs: {
      description: {
        component:
          "Compatibility name for SegmentedControl. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Tabs" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Tabs",
      fields: [
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { disabled: "false" },
      imports: 'import { Tabs } from "@orrb/pulse";',
      setup: "",
      code: '<Tabs\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Tabs" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Tabs",
      fields: [
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: { disabled: "false" },
      imports: 'import { Tabs } from "@orrb/pulse";',
      setup: "",
      code: '<Tabs\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n  disabled\n/>',
    },
  },
};
