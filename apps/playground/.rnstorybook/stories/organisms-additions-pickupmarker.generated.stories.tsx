import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/PickupMarker",
  id: "organisms-additions-pickupmarker",
  component: getFixture("PickupMarker").component,
  args: { ...{}, ...getFixture("PickupMarker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-pickupmarker",
    docs: {
      description: { component: "Pickup Marker using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PickupMarker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PickupMarker",
      fields: [
        { name: "onPress", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PickupMarker } from "@orrb/pulse";',
      setup: "",
      code: '<PickupMarker onPress={() => undefined} label="Book ride" />',
    },
  },
};
