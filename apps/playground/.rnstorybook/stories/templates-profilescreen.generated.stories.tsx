import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/ProfileScreen",
  id: "templates-profilescreen",
  component: getFixture("ProfileScreen").component,
  args: { ...{}, ...getFixture("ProfileScreen").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    profile: {
      control: false,
      description: "",
      type: { name: "other", value: "ProfileProps", required: true },
      table: { type: { summary: "ProfileProps" } },
    },
    onEdit: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-profilescreen",
    docs: {
      description: { component: "Profile Screen using the supplied children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ProfileScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ProfileScreen",
      fields: [
        {
          name: "profile",
          expression:
            '{name:"Ananya Rao",rating:4.8,verified:true,detail:"ORRB member",onView:()=>undefined}',
        },
        { name: "onEdit", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ProfileScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<ProfileScreen\n  profile={{name:"Ananya Rao",rating:4.8,verified:true,detail:"ORRB member",onView:()=>undefined}}\n  onEdit={() => undefined}\n/>',
    },
  },
};
