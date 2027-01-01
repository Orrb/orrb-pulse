import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/SafetyCenterScreen",
  id: "templates-safetycenterscreen",
  component: getFixture("SafetyCenterScreen").component,
  args: { ...{}, ...getFixture("SafetyCenterScreen").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    onEmergency: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onShare: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-safetycenterscreen",
    docs: {
      description: {
        component: "Safety Center Screen using the supplied children.",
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
    <InteractiveExample name="SafetyCenterScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "SafetyCenterScreen",
      fields: [
        { name: "onEmergency", expression: "() => undefined" },
        { name: "onShare", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { SafetyCenterScreen } from "@orrb/pulse-rides";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<SafetyCenterScreen\n  onEmergency={() => undefined}\n  onShare={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</SafetyCenterScreen>",
    },
  },
};
