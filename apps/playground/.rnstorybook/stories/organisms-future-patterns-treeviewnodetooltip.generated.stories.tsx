import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/TreeViewNodeTooltip",
  id: "organisms-future-patterns-treeviewnodetooltip",
  component: getFixture("TreeViewNodeTooltip").component,
  args: { ...{}, ...getFixture("TreeViewNodeTooltip").props },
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
    path: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: { type: { summary: "string[] | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-treeviewnodetooltip",
    docs: {
      description: {
        component:
          "Displays contextual node metadata and its hierarchy path; use inside a tooltip or contextual surface.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="TreeViewNodeTooltip" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "TreeViewNodeTooltip",
      fields: [
        { name: "title", expression: '"Inspection reports"' },
        { name: "description", expression: '"3 records"' },
        { name: "path", expression: '["Quality","Site A"]' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TreeViewNodeTooltip } from "@orrb/pulse";',
      setup: "",
      code: '<TreeViewNodeTooltip\n  title="Inspection reports"\n  description="3 records"\n  path={["Quality","Site A"]}\n/>',
    },
  },
};
