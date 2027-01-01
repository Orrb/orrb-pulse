import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/MapContainer",
  id: "mobile-media-location-mapcontainer",
  component: getFixture("MapContainer").component,
  args: { ...{}, ...getFixture("MapContainer").props },
  argTypes: {
    adapter: {
      control: false,
      description: "",
      type: { name: "other", value: "MapAdapter", required: true },
      table: { type: { summary: "MapAdapter" } },
    },
    markers: {
      control: false,
      description: "",
      type: { name: "other", value: "LocationPlace[]", required: true },
      table: { type: { summary: "LocationPlace[]" } },
    },
    route: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "Coordinate[] | undefined",
        required: false,
      },
      table: { type: { summary: "Coordinate[] | undefined" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((marker: LocationPlace) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((marker: LocationPlace) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-mapcontainer",
    docs: {
      description: {
        component: "Provides a container for map content and related overlays.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MapContainer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MapContainer",
      fields: [
        { name: "adapter", expression: '{"renderMap":() => exampleNode}' },
        {
          name: "markers",
          expression:
            '[{"id":"example-1","label":"Book ride","address":"Chennai, India"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { MapContainer } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<MapContainer\n  adapter={{"renderMap":() => exampleNode}}\n  markers={[{"id":"example-1","label":"Book ride","address":"Chennai, India"}]}\n/>',
    },
  },
};
