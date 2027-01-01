import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/LocationSearch",
  id: "mobile-media-location-locationsearch",
  component: getFixture("LocationSearch").component,
  args: { ...{}, ...getFixture("LocationSearch").props },
  argTypes: {
    query: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    results: {
      control: false,
      description: "",
      type: { name: "other", value: "LocationPlace[]", required: true },
      table: { type: { summary: "LocationPlace[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(p: LocationPlace) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(p: LocationPlace) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-locationsearch",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LocationSearch" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LocationSearch",
      fields: [
        { name: "query", expression: '"Example query"' },
        { name: "onChange", expression: "() => undefined" },
        {
          name: "results",
          expression:
            '[{"id":"example-1","label":"Book ride","address":"Chennai, India"}]',
        },
        { name: "onSelect", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { LocationSearch } from "@orrb/pulse";',
      setup: "",
      code: '<LocationSearch\n  query="Example query"\n  onChange={() => undefined}\n  results={[{"id":"example-1","label":"Book ride","address":"Chennai, India"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
