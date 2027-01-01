import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/Popover",
  id: "organisms-additions-popover",
  component: getFixture("Popover").component,
  args: { ...{}, ...getFixture("Popover").props },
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-popover",
    docs: {
      description: { component: "Popover using the supplied label, children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Popover" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Popover",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { Popover } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Popover label="Book ride"><Text>Your morning commute</Text></Popover>',
    },
  },
};
