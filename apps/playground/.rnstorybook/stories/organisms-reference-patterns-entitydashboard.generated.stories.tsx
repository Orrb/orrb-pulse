import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/EntityDashboard",
  id: "organisms-reference-patterns-entitydashboard",
  component: getFixture("EntityDashboard").component,
  args: { ...{}, ...getFixture("EntityDashboard").props },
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
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    details: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; value: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ label: string; value: string; }[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-entitydashboard",
    docs: {
      description: {
        component:
          "Entity Dashboard using the supplied title, description, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EntityDashboard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EntityDashboard",
      fields: [
        { name: "title", expression: '"Morning commute"' },
        {
          name: "details",
          expression:
            '[{label:"Pickup",value:"Cyber Towers"},{label:"Destination",value:"Gachibowli"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { EntityDashboard } from "@orrb/pulse";',
      setup: "",
      code: '<EntityDashboard\n  title="Morning commute"\n  details={[{label:"Pickup",value:"Cyber Towers"},{label:"Destination",value:"Gachibowli"}]}\n/>',
    },
  },
};
