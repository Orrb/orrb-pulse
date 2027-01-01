import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Gestures/LongPressAction",
  id: "atoms-interactions-longpressaction",
  component: getFixture("LongPressAction").component,
  args: { ...{}, ...getFixture("LongPressAction").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    onLongPress: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-longpressaction",
    docs: {
      description: {
        component: "Long Press Action using the supplied label, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LongPressAction" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LongPressAction",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onLongPress", expression: "() => undefined" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { LongPressAction } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<LongPressAction\n  label="Book ride"\n  onLongPress={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</LongPressAction>',
    },
  },
};
