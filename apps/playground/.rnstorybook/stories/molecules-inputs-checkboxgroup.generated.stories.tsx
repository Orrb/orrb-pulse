import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/CheckboxGroup",
  id: "molecules-inputs-checkboxgroup",
  component: getFixture("CheckboxGroup").component,
  args: { ...{}, ...getFixture("CheckboxGroup").props },
  argTypes: {
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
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
      type: { name: "other", value: "(v: string[]) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string[]) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-checkboxgroup",
    docs: {
      description: {
        component: "Checkbox Group using the supplied options, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CheckboxGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CheckboxGroup",
      fields: [
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '["sample"]' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CheckboxGroup } from "@orrb/pulse";',
      setup: "",
      code: '<CheckboxGroup\n  options={[{"label":"Book ride","value":"sample"}]}\n  value={["sample"]}\n  onChange={() => undefined}\n/>',
    },
  },
};
