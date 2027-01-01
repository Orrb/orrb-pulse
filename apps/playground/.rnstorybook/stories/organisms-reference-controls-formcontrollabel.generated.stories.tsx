import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/FormControlLabel",
  id: "organisms-reference-controls-formcontrollabel",
  component: getFixture("FormControlLabel").component,
  args: {
    ...{ labelPlacement: "end" },
    ...getFixture("FormControlLabel").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    control: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: true },
      table: { type: { summary: "React.ReactNode" } },
    },
    labelPlacement: {
      control: "select",
      options: ["start", "end"],
      description: "Side of the control the label sits on.",
      type: { name: "enum", value: ["start", "end"], required: false },
      table: {
        type: { summary: '"start" | "end" | undefined' },
        defaultValue: { summary: '"end"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-formcontrollabel",
    docs: {
      description: {
        component: "Form Control Label using the supplied label, description.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FormControlLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FormControlLabel",
      fields: [
        { name: "label", expression: '"Share ride location"' },
        { name: "control", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { labelPlacement: '"end"' },
      imports:
        'import { FormControlLabel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "const exampleNode = <Text>Your morning commute</Text>;",
      code: '<FormControlLabel label="Share ride location" control={exampleNode} />',
    },
  },
};
