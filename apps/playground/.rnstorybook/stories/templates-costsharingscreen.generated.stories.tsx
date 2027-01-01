import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/CostSharingScreen",
  id: "templates-costsharingscreen",
  component: getFixture("CostSharingScreen").component,
  args: { ...{}, ...getFixture("CostSharingScreen").props },
  argTypes: {
    lines: {
      control: false,
      description: "",
      type: { name: "other", value: "FareLine[]", required: true },
      table: { type: { summary: "FareLine[]" } },
    },
    total: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-costsharingscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CostSharingScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CostSharingScreen",
      fields: [
        { name: "lines", expression: '[{"label":"Book ride","amount":85}]' },
        { name: "total", expression: "170" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CostSharingScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CostSharingScreen lines={[{"label":"Book ride","amount":85}]} total={170} />',
    },
  },
};
