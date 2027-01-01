import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/Dropdown",
  id: "mobile-overlays-dropdown",
  component: getFixture("Dropdown").component,
  args: {
    ...{ placeholder: "Select", disabled: false },
    ...getFixture("Dropdown").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
    placeholder: {
      control: "text",
      description: "Hint shown when the field is empty.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Select"' },
      },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-dropdown",
    docs: {
      description: {
        component:
          "Compatibility name for Select. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Dropdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Dropdown",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { placeholder: '"Select"', disabled: "false" },
      imports: 'import { Dropdown } from "@orrb/pulse";',
      setup: "",
      code: '<Dropdown\n  label="Book ride"\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Dropdown" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Dropdown",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: ["disabled"],
      defaults: { placeholder: '"Select"', disabled: "false" },
      imports: 'import { Dropdown } from "@orrb/pulse";',
      setup: "",
      code: '<Dropdown\n  label="Book ride"\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n  disabled\n/>',
    },
  },
};
