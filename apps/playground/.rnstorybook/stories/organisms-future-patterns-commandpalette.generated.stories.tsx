import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/CommandPalette",
  id: "organisms-future-patterns-commandpalette",
  component: getFixture("CommandPalette").component,
  args: {
    ...{ placeholder: "Search commands" },
    ...getFixture("CommandPalette").props,
  },
  argTypes: {
    placeholder: {
      control: "text",
      description: "Hint shown when the field is empty.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Search commands"' },
      },
    },
    commands: {
      control: false,
      description: "",
      type: { name: "other", value: "SwitchableTask[]", required: true },
      table: { type: { summary: "SwitchableTask[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-commandpalette",
    docs: {
      description: {
        component:
          "Filters application commands and emits the selected command identifier.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CommandPalette" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CommandPalette",
      fields: [
        {
          name: "commands",
          expression:
            '[{id:"1",title:"Create ride",detail:"New commute"},{id:"2",title:"Open settings"},{id:"3",title:"View reports"}]',
        },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { placeholder: '"Search commands"' },
      imports: 'import { CommandPalette } from "@orrb/pulse";',
      setup: "",
      code: '<CommandPalette\n  commands={[{id:"1",title:"Create ride",detail:"New commute"},{id:"2",title:"Open settings"},{id:"3",title:"View reports"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "No commands",
  args: { commands: [] },
  render: (args) => <InteractiveExample name="CommandPalette" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CommandPalette",
      fields: [
        {
          name: "commands",
          expression:
            '[{id:"1",title:"Create ride",detail:"New commute"},{id:"2",title:"Open settings"},{id:"3",title:"View reports"}]',
        },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: ["commands"],
      defaults: { placeholder: '"Search commands"' },
      imports: 'import { CommandPalette } from "@orrb/pulse";',
      setup: "",
      code: "<CommandPalette commands={[]} onSelect={() => undefined} />",
    },
  },
};
