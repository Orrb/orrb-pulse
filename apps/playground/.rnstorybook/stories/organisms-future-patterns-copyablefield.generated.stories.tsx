import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/CopyableField",
  id: "organisms-future-patterns-copyablefield",
  component: getFixture("CopyableField").component,
  args: { ...{}, ...getFixture("CopyableField").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-copyablefield",
    docs: {
      description: {
        component:
          "Copies a value through the device clipboard and displays the result.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CopyableField" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CopyableField",
      fields: [
        { name: "label", expression: '"Booking reference"' },
        { name: "value", expression: '"ORRB-1024"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CopyableField } from "@orrb/pulse";',
      setup: "",
      code: '<CopyableField label="Booking reference" value="ORRB-1024" />',
    },
  },
};
