import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/CheckboxCard",
  id: "molecules-inputs-checkboxcard",
  component: getFixture("CheckboxCard").component,
  args: { ...{}, ...getFixture("CheckboxCard").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    checked: {
      control: "boolean",
      description: "Selected state for controlled use.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    defaultChecked: {
      control: "boolean",
      description: "Initial selected state for uncontrolled use.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((v: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((v: boolean) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-checkboxcard",
    docs: {
      description: {
        component: "Checkbox Card using the supplied label, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CheckboxCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CheckboxCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CheckboxCard } from "@orrb/pulse";',
      setup: "",
      code: '<CheckboxCard\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Checked on",
  args: { checked: true },
  render: (args) => <InteractiveExample name="CheckboxCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CheckboxCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["checked"],
      defaults: {},
      imports: 'import { CheckboxCard } from "@orrb/pulse";',
      setup: "",
      code: '<CheckboxCard\n  label="Book ride"\n  checked\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Default checked on",
  args: { defaultChecked: true },
  render: (args) => <InteractiveExample name="CheckboxCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CheckboxCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["defaultChecked"],
      defaults: {},
      imports: 'import { CheckboxCard } from "@orrb/pulse";',
      setup: "",
      code: '<CheckboxCard\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  defaultChecked\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="CheckboxCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CheckboxCard",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports: 'import { CheckboxCard } from "@orrb/pulse";',
      setup: "",
      code: '<CheckboxCard\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  disabled\n/>',
    },
  },
};
