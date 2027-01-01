import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RouteSelectionScreen",
  id: "templates-routeselectionscreen",
  component: getFixture("RouteSelectionScreen").component,
  args: { ...{}, ...getFixture("RouteSelectionScreen").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    onContinue: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-routeselectionscreen",
    docs: {
      description: {
        component: "Route Selection Screen using the supplied children.",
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
    <InteractiveExample name="RouteSelectionScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RouteSelectionScreen",
      fields: [
        { name: "onContinue", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { RouteSelectionScreen } from "@orrb/pulse-rides";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<RouteSelectionScreen\n  onContinue={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</RouteSelectionScreen>",
    },
  },
};
