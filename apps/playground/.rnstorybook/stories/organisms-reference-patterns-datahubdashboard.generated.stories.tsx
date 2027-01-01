import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/DatahubDashboard",
  id: "organisms-reference-patterns-datahubdashboard",
  component: getFixture("DatahubDashboard").component,
  args: {
    ...{ title: "Data overview" },
    ...getFixture("DatahubDashboard").props,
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
    pulseDocId: "organisms-reference-patterns-datahubdashboard",
    docs: {
      description: { component: "Datahub Dashboard using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DatahubDashboard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DatahubDashboard",
      fields: [
        {
          name: "sources",
          expression:
            '[{id:"1",name:"Ride history",status:"connected",records:126},{id:"2",name:"Saved routes",status:"syncing",records:3}]',
        },
      ],
      explicit: [],
      defaults: { title: '"Data overview"' },
      imports: 'import { DatahubDashboard } from "@orrb/pulse";',
      setup: "",
      code: '<DatahubDashboard\n  sources={[{id:"1",name:"Ride history",status:"connected",records:126},{id:"2",name:"Saved routes",status:"syncing",records:3}]}\n/>',
    },
  },
};
