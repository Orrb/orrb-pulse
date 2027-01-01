import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/SavedRouteCard",
  id: "rides-savedroutecard",
  component: getFixture("SavedRouteCard").component,
  args: { ...{}, ...getFixture("SavedRouteCard").props },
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
    onSelect: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-savedroutecard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SavedRouteCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SavedRouteCard",
      fields: [
        { name: "origin", expression: '"Adyar"' },
        { name: "destination", expression: '"Porur"' },
        { name: "onSelect", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SavedRouteCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SavedRouteCard origin="Adyar" destination="Porur" onSelect={() => undefined} />',
    },
  },
};
