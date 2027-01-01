import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Fares & payments/RideCostHistory",
  id: "rides-ridecosthistory",
  component: getFixture("RideCostHistory").component,
  args: { ...{}, ...getFixture("RideCostHistory").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; route: string; date: string; amount: number; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; route: string; date: string; amount: number; }[]",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-ridecosthistory",
    docs: {
      description: { component: "Ride Cost History using the supplied items." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideCostHistory" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideCostHistory",
      fields: [
        {
          name: "items",
          expression:
            '[{"id":"example-1","route":"Example route","date":"2027-01-04","amount":85}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideCostHistory } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideCostHistory\n  items={[{"id":"example-1","route":"Example route","date":"2027-01-04","amount":85}]}\n/>',
    },
  },
};
