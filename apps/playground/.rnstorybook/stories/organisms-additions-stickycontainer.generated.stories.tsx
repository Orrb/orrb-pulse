import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/StickyContainer",
  id: "organisms-additions-stickycontainer",
  component: getFixture("StickyContainer").component,
  args: { ...{}, ...getFixture("StickyContainer").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    header: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: true },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-stickycontainer",
    docs: {
      description: {
        component: "Sticky Container using the supplied children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StickyContainer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StickyContainer",
      fields: [
        { name: "header", expression: "exampleNode" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { StickyContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: "<StickyContainer header={exampleNode}><Text>Your morning commute</Text></StickyContainer>",
    },
  },
};
