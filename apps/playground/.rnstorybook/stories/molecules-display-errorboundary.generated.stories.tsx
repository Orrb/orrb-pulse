import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/ErrorBoundary",
  id: "molecules-display-errorboundary",
  component: getFixture("ErrorBoundary").component,
  args: { ...{}, ...getFixture("ErrorBoundary").props },
  argTypes: {},
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-errorboundary",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ErrorBoundary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ErrorBoundary",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { ErrorBoundary } from "@orrb/pulse";',
      setup: "",
      code: "<ErrorBoundary />",
    },
  },
};
