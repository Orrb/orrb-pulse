import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/AutoComplete",
  id: "molecules-inputs-autocomplete",
  component: getFixture("AutoComplete").component,
  args: { ...{ label: "Search" }, ...getFixture("AutoComplete").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Search"' },
      },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
    onSelect: {
      control: false,
      description: "",
      type: { name: "other", value: "(o: Option) => void", required: true },
      table: { category: "Events", type: { summary: "(o: Option) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-autocomplete",
    docs: {
      description: {
        component: "Suggests matching choices while the user enters text.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AutoComplete" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AutoComplete",
      fields: [
        {
          name: "options",
          expression: '[{"label":"Book ride","value":"sample"}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
        { name: "onSelect", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Search"' },
      imports: 'import { AutoComplete } from "@orrb/pulse";',
      setup: "",
      code: '<AutoComplete\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n  onSelect={() => undefined}\n  label="Book ride"\n/>',
    },
  },
};
