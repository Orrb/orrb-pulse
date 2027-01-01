import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/Tooltip",
  id: "mobile-overlays-tooltip",
  component: getFixture("Tooltip").component,
  args: { ...{}, ...getFixture("Tooltip").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-tooltip",
    docs: {
      description: {
        component: "Displays short supporting information for a control.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Tooltip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Tooltip",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { Tooltip } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Tooltip label="Book ride"><Text>Your morning commute</Text></Tooltip>',
    },
  },
};
