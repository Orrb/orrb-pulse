import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/Spacer",
  id: "foundations-foundations-spacer",
  component: getFixture("Spacer").component,
  args: { ...{}, ...getFixture("Spacer").props },
  argTypes: {
    size: {
      control: "number",
      description: "Component size preset.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "foundations-foundations-spacer",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Spacer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Spacer",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { Spacer } from "@orrb/pulse";',
      setup: "",
      code: "<Spacer />",
    },
  },
};
export const Example1: Story = {
  name: "Size 32",
  args: { size: 32 },
  render: (args) => <InteractiveExample name="Spacer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Spacer",
      fields: [],
      explicit: ["size"],
      defaults: {},
      imports: 'import { Spacer } from "@orrb/pulse";',
      setup: "",
      code: "<Spacer size={32} />",
    },
  },
};
export const Example2: Story = {
  name: "Size 44",
  args: { size: 44 },
  render: (args) => <InteractiveExample name="Spacer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Spacer",
      fields: [],
      explicit: ["size"],
      defaults: {},
      imports: 'import { Spacer } from "@orrb/pulse";',
      setup: "",
      code: "<Spacer size={44} />",
    },
  },
};
export const Example3: Story = {
  name: "Size 56",
  args: { size: 56 },
  render: (args) => <InteractiveExample name="Spacer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Spacer",
      fields: [],
      explicit: ["size"],
      defaults: {},
      imports: 'import { Spacer } from "@orrb/pulse";',
      setup: "",
      code: "<Spacer size={56} />",
    },
  },
};
