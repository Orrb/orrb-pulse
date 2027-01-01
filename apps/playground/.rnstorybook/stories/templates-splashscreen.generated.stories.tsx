import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/SplashScreen",
  id: "templates-splashscreen",
  component: getFixture("SplashScreen").component,
  args: {
    ...{ title: "ORRB", subtitle: "Share your everyday journey" },
    ...getFixture("SplashScreen").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"ORRB"' },
      },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Share your everyday journey"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-splashscreen",
    docs: {
      description: { component: "Splash Screen using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SplashScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SplashScreen",
      fields: [{ name: "title", expression: '"Your upcoming commute"' }],
      explicit: [],
      defaults: { title: '"ORRB"', subtitle: '"Share your everyday journey"' },
      imports: 'import { SplashScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SplashScreen title="Your upcoming commute" />',
    },
  },
};
