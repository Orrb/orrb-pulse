import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/Shimmer",
  id: "organisms-additions-shimmer",
  component: getFixture("Shimmer").component,
  args: { ...{ height: 20 }, ...getFixture("Shimmer").props },
  argTypes: {
    height: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "20" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-shimmer",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Shimmer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Shimmer",
      fields: [],
      explicit: [],
      defaults: { height: "20" },
      imports: 'import { Shimmer } from "@orrb/pulse";',
      setup: "",
      code: "<Shimmer />",
    },
  },
};
