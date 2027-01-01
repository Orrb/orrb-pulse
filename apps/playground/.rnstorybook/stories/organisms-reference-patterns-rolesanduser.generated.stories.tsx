import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/RolesAndUser",
  id: "organisms-reference-patterns-rolesanduser",
  component: getFixture("RolesAndUser").component,
  args: { ...{}, ...getFixture("RolesAndUser").props },
  argTypes: {
    users: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; name: string; role: string; }[]",
        required: true,
      },
      table: {
        type: { summary: "{ id: string; name: string; role: string; }[]" },
      },
    },
    roles: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(userId: string, role: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(userId: string, role: string) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-rolesanduser",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RolesAndUser" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RolesAndUser",
      fields: [
        {
          name: "users",
          expression: '[{id:"1",name:"Ananya Rao",role:"passenger"}]',
        },
        {
          name: "roles",
          expression:
            '[{label:"Passenger",value:"passenger"},{label:"Driver",value:"driver"}]',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RolesAndUser } from "@orrb/pulse";',
      setup: "",
      code: '<RolesAndUser\n  users={[{id:"1",name:"Ananya Rao",role:"passenger"}]}\n  roles={[{label:"Passenger",value:"passenger"},{label:"Driver",value:"driver"}]}\n  onChange={() => undefined}\n/>',
    },
  },
};
