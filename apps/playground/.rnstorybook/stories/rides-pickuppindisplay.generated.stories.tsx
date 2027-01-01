import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/PickupPINDisplay",
  id: "rides-pickuppindisplay",
  component: getFixture("PickupPINDisplay").component,
  args: { ...{ allowReveal: false }, ...getFixture("PickupPINDisplay").props },
  argTypes: {
    pin: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    allowReveal: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-pickuppindisplay",
    docs: {
      description: {
        component:
          "Displays a pickup verification PIN using the supplied code.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PickupPINDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PickupPINDisplay",
      fields: [{ name: "pin", expression: '"Example pin"' }],
      explicit: [],
      defaults: { allowReveal: "false" },
      imports: 'import { PickupPINDisplay } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PickupPINDisplay pin="Example pin" />',
    },
  },
};
