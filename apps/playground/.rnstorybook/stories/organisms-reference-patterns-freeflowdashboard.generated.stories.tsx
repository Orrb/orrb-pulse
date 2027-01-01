import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/FreeflowDashboard",
  id: "organisms-reference-patterns-freeflowdashboard",
  component: getFixture("FreeflowDashboard").component,
  args: { ...{}, ...getFixture("FreeflowDashboard").props },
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
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(widgets: DashboardWidget[]) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(widgets: DashboardWidget[]) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-freeflowdashboard",
    docs: {
      description: {
        component: "Freeflow Dashboard using the supplied title, widgets.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FreeflowDashboard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FreeflowDashboard",
      fields: [
        { name: "title", expression: '"Your dashboard"' },
        {
          name: "widgets",
          expression:
            '[{id:"1",title:"Upcoming rides",content:exampleNode},{id:"2",title:"Saved routes",content:exampleNode}]',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { FreeflowDashboard } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<FreeflowDashboard\n  title="Your dashboard"\n  widgets={[{id:"1",title:"Upcoming rides",content:exampleNode},{id:"2",title:"Saved routes",content:exampleNode}]}\n  onChange={() => undefined}\n/>',
    },
  },
};
