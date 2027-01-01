import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/RecurringRideManagementScreen",
  id: "templates-recurringridemanagementscreen",
  component: getFixture("RecurringRideManagementScreen").component,
  args: { ...{}, ...getFixture("RecurringRideManagementScreen").props },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; title: string; schedule: string; }[]",
        required: true,
      },
      table: {
        type: { summary: "{ id: string; title: string; schedule: string; }[]" },
      },
    },
    onEdit: {
      control: false,
      description: "",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-recurringridemanagementscreen",
    docs: {
      description: {
        component: "Recurring Ride Management Screen using the supplied items.",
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
    <InteractiveExample name="RecurringRideManagementScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "RecurringRideManagementScreen",
      fields: [
        {
          name: "items",
          expression:
            '[{"id":"example-1","title":"Your upcoming commute","schedule":"Example schedule"}]',
        },
        { name: "onEdit", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { RecurringRideManagementScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RecurringRideManagementScreen\n  items={[{"id":"example-1","title":"Your upcoming commute","schedule":"Example schedule"}]}\n  onEdit={() => undefined}\n/>',
    },
  },
};
