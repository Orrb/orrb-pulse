import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/Workflow",
  id: "organisms-reference-patterns-workflow",
  component: getFixture("Workflow").component,
  args: { ...{}, ...getFixture("Workflow").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    steps: {
      control: false,
      description: "",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
    },
    current: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(step: number) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(step: number) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-workflow",
    docs: {
      description: {
        component: "Workflow using the supplied steps, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Workflow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Workflow",
      fields: [
        { name: "steps", expression: '["Review","Confirm","Complete"]' },
        { name: "current", expression: "0" },
        { name: "onChange", expression: "()=>undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { Workflow } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Workflow\n  steps={["Review","Confirm","Complete"]}\n  current={0}\n  onChange={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</Workflow>',
    },
  },
};
