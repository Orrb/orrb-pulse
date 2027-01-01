import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/FormSection",
  id: "molecules-inputs-formsection",
  component: getFixture("FormSection").component,
  args: { ...{}, ...getFixture("FormSection").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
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
    pulseDocId: "molecules-inputs-formsection",
    docs: {
      description: {
        component: "Groups related fields beneath a section title.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FormSection" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FormSection",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {},
      imports:
        'import { FormSection } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<FormSection title="Your upcoming commute"><Text>Your morning commute</Text></FormSection>',
    },
  },
};
