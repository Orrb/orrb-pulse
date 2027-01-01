import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/RoutePolyline",
  id: "organisms-additions-routepolyline",
  component: getFixture("RoutePolyline").component,
  args: {
    ...{ label: "Schematic route preview" },
    ...getFixture("RoutePolyline").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Schematic route preview"' },
      },
    },
    coordinates: {
      control: false,
      description: "",
      type: { name: "other", value: "Coordinate[]", required: true },
      table: { type: { summary: "Coordinate[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-routepolyline",
    docs: {
      description: { component: "Route Polyline using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RoutePolyline" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RoutePolyline",
      fields: [
        {
          name: "coordinates",
          expression: '[{"latitude":13,"longitude":80.25}]',
        },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: { label: '"Schematic route preview"' },
      imports: 'import { RoutePolyline } from "@orrb/pulse";',
      setup: "",
      code: '<RoutePolyline coordinates={[{"latitude":13,"longitude":80.25}]} label="Book ride" />',
    },
  },
};
