import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/CurrentLocationButton",
  id: "mobile-media-location-currentlocationbutton",
  component: getFixture("CurrentLocationButton").component,
  args: {
    ...{ label: "Use current location" },
    ...getFixture("CurrentLocationButton").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Use current location"' },
      },
    },
    onLocation: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(coord: Coordinate) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(coord: Coordinate) => void" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(message: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(message: string) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-currentlocationbutton",
    docs: {
      description: {
        component: "Current Location Button using the supplied label.",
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
    <InteractiveExample name="CurrentLocationButton" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CurrentLocationButton",
      fields: [
        { name: "onLocation", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Use current location"' },
      imports: 'import { CurrentLocationButton } from "@orrb/pulse";',
      setup: "",
      code: '<CurrentLocationButton\n  onLocation={() => undefined}\n  onError={() => undefined}\n  label="Book ride"\n/>',
    },
  },
};
