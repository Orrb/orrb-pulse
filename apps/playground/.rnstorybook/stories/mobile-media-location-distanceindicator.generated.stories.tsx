import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/DistanceIndicator",
  id: "mobile-media-location-distanceindicator",
  component: getFixture("DistanceIndicator").component,
  args: { ...{}, ...getFixture("DistanceIndicator").props },
  argTypes: {
    km: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-distanceindicator",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DistanceIndicator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DistanceIndicator",
      fields: [{ name: "km", expression: "18" }],
      explicit: [],
      defaults: {},
      imports: 'import { DistanceIndicator } from "@orrb/pulse";',
      setup: "",
      code: "<DistanceIndicator km={18} />",
    },
  },
};
