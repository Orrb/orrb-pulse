import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/RouteComparisonCard",
  id: "rides-routecomparisoncard",
  component: getFixture("RouteComparisonCard").component,
  args: { ...{}, ...getFixture("RouteComparisonCard").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    routes: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; origin: string; destination: string; km: number; minutes: number; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; origin: string; destination: string; km: number; minutes: number; }[]",
        },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-routecomparisoncard",
    docs: {
      description: {
        component: "Route Comparison Card using the supplied value.",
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
    <InteractiveExample name="RouteComparisonCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RouteComparisonCard",
      fields: [
        {
          name: "routes",
          expression:
            '[{"id":"example-1","origin":"Adyar","destination":"Porur","km":18,"minutes":42}]',
        },
        { name: "value", expression: '"sample"' },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RouteComparisonCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RouteComparisonCard\n  routes={[{"id":"example-1","origin":"Adyar","destination":"Porur","km":18,"minutes":42}]}\n  value="sample"\n  onChange={() => undefined}\n/>',
    },
  },
};
