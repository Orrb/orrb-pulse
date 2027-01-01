import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/MapMarker",
  id: "organisms-additions-mapmarker",
  component: getFixture("MapMarker").component,
  args: { ...{ kind: "waypoint" }, ...getFixture("MapMarker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    kind: {
      control: "select",
      options: ["pickup", "dropoff", "driver", "waypoint"],
      description: "",
      type: {
        name: "enum",
        value: ["pickup", "dropoff", "driver", "waypoint"],
        required: false,
      },
      table: {
        type: {
          summary: '"pickup" | "dropoff" | "driver" | "waypoint" | undefined',
        },
        defaultValue: { summary: '"waypoint"' },
      },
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
    pulseDocId: "organisms-additions-mapmarker",
    docs: {
      description: { component: "Map Marker using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MapMarker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MapMarker",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { kind: '"waypoint"' },
      imports: 'import { MapMarker } from "@orrb/pulse";',
      setup: "",
      code: '<MapMarker label="Book ride" onPress={() => undefined} />',
    },
  },
};
