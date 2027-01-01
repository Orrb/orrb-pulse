import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Form controls/CharacterCounter",
  id: "molecules-inputs-charactercounter",
  component: getFixture("CharacterCounter").component,
  args: { ...{}, ...getFixture("CharacterCounter").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-charactercounter",
    docs: {
      description: { component: "Character Counter using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CharacterCounter" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CharacterCounter",
      fields: [
        { name: "value", expression: '"Meet near the security booth."' },
        { name: "max", expression: "120" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CharacterCounter } from "@orrb/pulse";',
      setup: "",
      code: '<CharacterCounter value="Meet near the security booth." max={120} />',
    },
  },
};
