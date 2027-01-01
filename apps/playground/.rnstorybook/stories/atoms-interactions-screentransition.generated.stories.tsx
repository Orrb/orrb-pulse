import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Foundations/Motion/ScreenTransition",
  id: "atoms-interactions-screentransition",
  component: getFixture("ScreenTransition").component,
  args: { ...{}, ...getFixture("ScreenTransition").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    transitionKey: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "string | number | undefined",
        required: false,
      },
      table: { type: { summary: "string | number | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-screentransition",
    docs: {
      description: {
        component: "Screen Transition using the supplied children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ScreenTransition" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScreenTransition",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: {},
      imports:
        'import { ScreenTransition } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<ScreenTransition><Text>Your morning commute</Text></ScreenTransition>",
    },
  },
};
