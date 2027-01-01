import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/MultiSelect",
  id: "mobile-overlays-multiselect",
  component: getFixture("MultiSelect").component,
  args: { ...{}, ...getFixture("MultiSelect").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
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
    pulseDocId: "mobile-overlays-multiselect",
    docs: {
      description: { component: "Presents multiple selectable choices." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MultiSelect" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MultiSelect",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '["sample"]' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MultiSelect } from "@orrb/pulse";',
      setup: "",
      code: '<MultiSelect\n  label="Book ride"\n  options={[{"label":"Book ride","value":"sample"}]}\n  value={["sample"]}\n  onChange={() => undefined}\n/>',
    },
  },
};
