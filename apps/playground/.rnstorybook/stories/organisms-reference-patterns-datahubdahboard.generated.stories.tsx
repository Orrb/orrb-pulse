import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/DatahubDahboard",
  id: "organisms-reference-patterns-datahubdahboard",
  component: getFixture("DatahubDahboard").component,
  args: {
    ...{ title: "Data overview" },
    ...getFixture("DatahubDahboard").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Data overview"' },
      },
    },
    sources: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          '{ id: string; name: string; status: "connected" | "offline" | "syncing"; records: number; }[]',
        required: true,
      },
      table: {
        type: {
          summary:
            '{ id: string; name: string; status: "connected" | "offline" | "syncing"; records: number; }[]',
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-datahubdahboard",
    docs: {
      description: {
        component:
          "Compatibility name for DatahubDashboard. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DatahubDahboard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DatahubDahboard",
      fields: [
        {
          name: "sources",
          expression:
            '[{id:"1",name:"Ride history",status:"connected",records:126}]',
        },
      ],
      explicit: [],
      defaults: { title: '"Data overview"' },
      imports: 'import { DatahubDahboard } from "@orrb/pulse";',
      setup: "",
      code: '<DatahubDahboard sources={[{id:"1",name:"Ride history",status:"connected",records:126}]} />',
    },
  },
};
