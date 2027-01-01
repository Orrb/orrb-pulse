import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/AutoCompleteWithActionButton",
  id: "organisms-reference-controls-autocompletewithactionbutton",
  component: getFixture("AutoCompleteWithActionButton").component,
  args: {
    ...{ actionLabel: "Add" },
    ...getFixture("AutoCompleteWithActionButton").props,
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
    actionLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Add"' },
      },
    },
    actionDisabled: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onActionClick: {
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
    buttonProps: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "ButtonProps | undefined",
        required: false,
      },
      table: { type: { summary: "ButtonProps | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-autocompletewithactionbutton",
    docs: {
      description: {
        component:
          "Auto Complete With Action Button using the supplied options, value, label.",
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
    <InteractiveExample name="AutoCompleteWithActionButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AutoCompleteWithActionButton",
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
      defaults: { actionLabel: '"Add"' },
      imports: 'import { AutoCompleteWithActionButton } from "@orrb/pulse";',
      setup: "",
      code: '<AutoCompleteWithActionButton\n  options={[{"label":"Book ride","value":"sample"}]}\n  value="sample"\n  onChange={() => undefined}\n  onSelect={() => undefined}\n  label="Book ride"\n/>',
    },
  },
};
