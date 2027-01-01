import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/RoutePreview",
  id: "organisms-additions-routepreview",
  component: getFixture("RoutePreview").component,
  args: { ...{}, ...getFixture("RoutePreview").props },
  argTypes: {
    origin: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    destination: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
    pulseDocId: "organisms-additions-routepreview",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RoutePreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RoutePreview",
      fields: [
        { name: "origin", expression: '"Adyar"' },
        { name: "destination", expression: '"Porur"' },
        {
          name: "coordinates",
          expression: '[{"latitude":13,"longitude":80.25}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RoutePreview } from "@orrb/pulse";',
      setup: "",
      code: '<RoutePreview\n  origin="Adyar"\n  destination="Porur"\n  coordinates={[{"latitude":13,"longitude":80.25}]}\n/>',
    },
  },
};
