import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/RouteSelectionCard",
  id: "rides-routeselectioncard",
  component: getFixture("RouteSelectionCard").component,
  args: { ...{}, ...getFixture("RouteSelectionCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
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
    pulseDocId: "rides-routeselectioncard",
    docs: {
      description: {
        component: "Route Selection Card using the supplied value, title.",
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
    <InteractiveExample name="RouteSelectionCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RouteSelectionCard",
      fields: [
        {
          name: "routes",
          expression:
            '[{id:"1",origin:"Adyar",destination:"Porur",km:18,minutes:40}]',
        },
        { name: "value", expression: '"1"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RouteSelectionCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RouteSelectionCard\n  routes={[{id:"1",origin:"Adyar",destination:"Porur",km:18,minutes:40}]}\n  value="1"\n  onChange={() => undefined}\n/>',
    },
  },
};
