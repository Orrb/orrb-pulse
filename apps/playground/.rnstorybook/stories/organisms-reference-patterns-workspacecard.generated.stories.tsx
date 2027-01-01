import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";
const meta = {
  title: "Molecules/Cards/WorkspaceCard",
  id: "organisms-reference-patterns-workspacecard",
  component: getFixture("WorkspaceCard").component,
  args: { ...{}, ...getFixture("WorkspaceCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    status: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    icon: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Icon element.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    onOpen: {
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
    pulseDocId: "organisms-reference-patterns-workspacecard",
    docs: {
      description: {
        component:
          "Workspace Card using the supplied title, description, status.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="WorkspaceCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "WorkspaceCard",
      fields: [
        { name: "title", expression: '"Office commute"' },
        { name: "description", expression: '"Manage your regular rides"' },
        { name: "status", expression: '"Active"' },
        { name: "onOpen", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { WorkspaceCard } from "@orrb/pulse";',
      setup: "",
      code: '<WorkspaceCard\n  title="Office commute"\n  description="Manage your regular rides"\n  status="Active"\n  onOpen={() => undefined}\n/>',
    },
  },
};
