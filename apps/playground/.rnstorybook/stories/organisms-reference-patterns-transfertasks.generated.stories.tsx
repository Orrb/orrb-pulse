import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/TransferTasks",
  id: "organisms-reference-patterns-transfertasks",
  component: getFixture("TransferTasks").component,
  args: {
    ...{
      availableLabel: "Available",
      selectedLabel: "Selected",
      searchable: true,
    },
    ...getFixture("TransferTasks").props,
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
    pulseDocId: "organisms-reference-patterns-transfertasks",
    docs: {
      description: {
        component:
          "Compatibility name for TransferList. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TransferTasks" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TransferTasks",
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
      imports: 'import { TransferTasks } from "@orrb/pulse";',
      setup: "",
      code: '<TransferTasks\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  defaultValue={["evening"]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Searchable off",
  args: { searchable: false },
  render: (args) => <InteractiveExample name="TransferTasks" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TransferTasks",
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
      imports: 'import { TransferTasks } from "@orrb/pulse";',
      setup: "",
      code: '<TransferTasks\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  defaultValue={["evening"]}\n  searchable={false}\n/>',
    },
  },
};
