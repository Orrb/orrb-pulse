import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/Profile",
  id: "organisms-reference-patterns-profile",
  component: getFixture("Profile").component,
  args: { ...{}, ...getFixture("Profile").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    details: {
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
    onEdit: {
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
    onSignOut: {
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
    pulseDocId: "organisms-reference-patterns-profile",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Profile" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Profile",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "subtitle", expression: '"ORRB member"' },
        {
          name: "details",
          expression: '[{label:"Preferred pickup",value:"Cyber Towers"}]',
        },
        { name: "onEdit", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { details: "[]" },
      imports: 'import { Profile } from "@orrb/pulse";',
      setup: "",
      code: '<Profile\n  name="Ananya Rao"\n  subtitle="ORRB member"\n  details={[{label:"Preferred pickup",value:"Cyber Towers"}]}\n  onEdit={() => undefined}\n/>',
    },
  },
};
