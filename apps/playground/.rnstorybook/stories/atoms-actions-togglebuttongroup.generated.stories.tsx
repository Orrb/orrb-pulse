import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/ToggleButtonGroup",
  id: "atoms-actions-togglebuttongroup",
  component: getFixture("ToggleButtonGroup").component,
  args: { ...{}, ...getFixture("ToggleButtonGroup").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    options: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ value: string; label: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ value: string; label: string; }[]" } },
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
    pulseDocId: "atoms-actions-togglebuttongroup",
    docs: {
      description: {
        component: "Toggle Button Group using the supplied options, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ToggleButtonGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToggleButtonGroup",
      fields: [
        {
          name: "options",
          expression: '[{"value":"sample","label":"Book ride"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ToggleButtonGroup } from "@orrb/pulse";',
      setup: "",
      code: '<ToggleButtonGroup\n  options={[{"value":"sample","label":"Book ride"}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
