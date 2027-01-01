import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/TransferList",
  id: "organisms-reference-data-transferlist",
  component: getFixture("TransferList").component,
  args: {
    ...{
      availableLabel: "Available",
      selectedLabel: "Selected",
      searchable: true,
    },
    ...getFixture("TransferList").props,
  },
  argTypes: {
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: { type: { summary: "string[] | undefined" } },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    availableLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Available"' },
      },
    },
    selectedLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Selected"' },
      },
    },
    searchable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    defaultValue: {
      control: false,
      description: "Initial value for uncontrolled use.",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: {
        type: { summary: "string[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: string[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string[]) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-transferlist",
    docs: {
      description: {
        component: "Transfer List using the supplied options, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TransferList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TransferList",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "defaultValue", expression: '["evening"]' },
      ],
      explicit: [],
      defaults: {
        defaultValue: "[]",
        availableLabel: '"Available"',
        selectedLabel: '"Selected"',
        searchable: "true",
      },
      imports: 'import { TransferList } from "@orrb/pulse";',
      setup: "",
      code: '<TransferList\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  defaultValue={["evening"]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Searchable off",
  args: { searchable: false },
  render: (args) => <InteractiveExample name="TransferList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TransferList",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "defaultValue", expression: '["evening"]' },
      ],
      explicit: ["searchable"],
      defaults: {
        defaultValue: "[]",
        availableLabel: '"Available"',
        selectedLabel: '"Selected"',
        searchable: "true",
      },
      imports: 'import { TransferList } from "@orrb/pulse";',
      setup: "",
      code: '<TransferList\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  defaultValue={["evening"]}\n  searchable={false}\n/>',
    },
  },
};
