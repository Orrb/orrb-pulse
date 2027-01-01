import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/DropOffMarker",
  id: "organisms-additions-dropoffmarker",
  component: getFixture("DropOffMarker").component,
  args: { ...{}, ...getFixture("DropOffMarker").props },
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
    pulseDocId: "organisms-additions-dropoffmarker",
    docs: {
      description: { component: "Drop Off Marker using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DropOffMarker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DropOffMarker",
      fields: [
        { name: "onPress", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DropOffMarker } from "@orrb/pulse";',
      setup: "",
      code: '<DropOffMarker onPress={() => undefined} label="Book ride" />',
    },
  },
};
