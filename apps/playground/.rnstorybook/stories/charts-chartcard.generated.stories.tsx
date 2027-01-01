import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Charts/ChartCard",
  id: "charts-chartcard",
  component: getFixture("ChartCard").component,
  args: { ...{}, ...getFixture("ChartCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    filterValue: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    filterOptions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; value: string; }[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "{ label: string; value: string; }[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onFilterChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((value: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string) => void) | undefined" },
      },
    },
    onRefresh: {
      control: false,
      description: "",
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
    pulseDocId: "charts-chartcard",
    docs: {
      description: {
        component: "Chart Card using the supplied title, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ChartCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ChartCard",
      fields: [
        { name: "title", expression: '"Commute trends"' },
        { name: "subtitle", expression: '"This week"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { filterOptions: "[]" },
      imports:
        'import { ChartCard } from "@orrb/pulse-charts";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<ChartCard\n  title="Commute trends"\n  subtitle="This week"\n>\n  <Text>Your morning commute</Text>\n</ChartCard>',
    },
  },
};
