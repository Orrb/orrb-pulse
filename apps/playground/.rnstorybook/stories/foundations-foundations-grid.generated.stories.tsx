import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/Grid",
  id: "foundations-foundations-grid",
  component: getFixture("Grid").component,
  args: { ...{ columns: 2 }, ...getFixture("Grid").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    columns: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "2" },
      },
    },
    gap: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "primitive.spacing.md" },
      },
    },
    compactColumns: {
      control: "number",
      description: "Optional column count below 360 logical points.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-foundations-grid",
    docs: {
      description: { component: "Grid using the supplied columns, children." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Grid" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Grid",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: { columns: "2", gap: "primitive.spacing.md" },
      imports:
        'import { Grid } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Grid><Text>Your morning commute</Text></Grid>",
    },
  },
};
export const Example1: Story = {
  name: "Compact responsive grid",
  args: { columns: 3, compactColumns: 2 },
  render: (args) => <InteractiveExample name="Grid" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Grid",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: ["columns", "compactColumns"],
      defaults: { columns: "2", gap: "primitive.spacing.md" },
      imports:
        'import { Grid } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Grid columns={3} compactColumns={2}><Text>Your morning commute</Text></Grid>",
    },
  },
};
