import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/FlyoutErrorBoundary",
  id: "organisms-reference-workflows-flyouterrorboundary",
  component: getFixture("FlyoutErrorBoundary").component,
  args: { ...{}, ...getFixture("FlyoutErrorBoundary").props },
  argTypes: {},
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-workflows-flyouterrorboundary",
    docs: {
      description: {
        component:
          "Compatibility name for ErrorBoundary. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="FlyoutErrorBoundary" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "FlyoutErrorBoundary",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { FlyoutErrorBoundary } from "@orrb/pulse";',
      setup: "",
      code: "<FlyoutErrorBoundary />",
    },
  },
};
