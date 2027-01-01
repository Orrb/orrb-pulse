import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/ToolPicker",
  id: "organisms-markup-kit-toolpicker",
  component: getFixture("ToolPicker").component,
  args: { ...{ defaultValue: "pin" }, ...getFixture("ToolPicker").props },
  argTypes: {
    value: {
      control: "select",
      options: ["note", "pin", "issue"],
      description: "Current value supplied to the component.",
      type: { name: "enum", value: ["note", "pin", "issue"], required: false },
      table: { type: { summary: "MarkupTool | undefined" } },
    },
    defaultValue: {
      control: "select",
      options: ["note", "pin", "issue"],
      description: "Initial value for uncontrolled use.",
      type: { name: "enum", value: ["note", "pin", "issue"], required: false },
      table: {
        type: { summary: "MarkupTool | undefined" },
        defaultValue: { summary: '"pin"' },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((tool: MarkupTool) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((tool: MarkupTool) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-toolpicker",
    docs: {
      description: {
        component: "Selects a pin, note or issue annotation tool.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ToolPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ToolPicker",
      fields: [],
      explicit: [],
      defaults: { defaultValue: '"pin"' },
      imports: 'import { ToolPicker } from "@orrb/pulse";',
      setup: "",
      code: "<ToolPicker />",
    },
  },
};
