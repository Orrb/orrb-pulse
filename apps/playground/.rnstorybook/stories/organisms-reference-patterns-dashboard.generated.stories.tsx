import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/Dashboard",
  id: "organisms-reference-patterns-dashboard",
  component: getFixture("Dashboard").component,
  args: { ...{ columns: 1 }, ...getFixture("Dashboard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    widgets: {
      control: false,
      description: "",
      type: { name: "other", value: "DashboardWidget[]", required: true },
      table: { type: { summary: "DashboardWidget[]" } },
    },
    columns: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-dashboard",
    docs: {
      description: {
        component: "Dashboard using the supplied title, widgets, columns.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Dashboard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Dashboard",
      fields: [
        { name: "title", expression: '"Commute dashboard"' },
        {
          name: "widgets",
          expression: '[{id:"1",title:"This week",content:exampleNode}]',
        },
      ],
      explicit: [],
      defaults: { columns: "1" },
      imports:
        'import { Dashboard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<Dashboard\n  title="Commute dashboard"\n  widgets={[{id:"1",title:"This week",content:exampleNode}]}\n/>',
    },
  },
};
