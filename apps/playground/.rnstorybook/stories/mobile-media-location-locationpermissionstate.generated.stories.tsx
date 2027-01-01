import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/LocationPermissionState",
  id: "mobile-media-location-locationpermissionstate",
  component: getFixture("LocationPermissionState").component,
  args: { ...{}, ...getFixture("LocationPermissionState").props },
  argTypes: {
    onSettings: {
      control: false,
      description: "",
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
    pulseDocId: "mobile-media-location-locationpermissionstate",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="LocationPermissionState" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "LocationPermissionState",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { LocationPermissionState } from "@orrb/pulse";',
      setup: "",
      code: "<LocationPermissionState />",
    },
  },
};
