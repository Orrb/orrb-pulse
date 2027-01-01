import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/Snackbar",
  id: "molecules-display-snackbar",
  component: getFixture("Snackbar").component,
  args: { ...{}, ...getFixture("Snackbar").props },
  argTypes: {
    message: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    actionLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onAction: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onDismiss: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-snackbar",
    docs: {
      description: {
        component: "Displays transient feedback with an optional user action.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Snackbar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Snackbar",
      fields: [
        { name: "message", expression: '"Your ride is ready"' },
        { name: "actionLabel", expression: '"Continue"' },
        { name: "onAction", expression: "() => undefined" },
        { name: "onDismiss", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { Snackbar } from "@orrb/pulse";',
      setup: "",
      code: '<Snackbar\n  message="Your ride is ready"\n  actionLabel="Continue"\n  onAction={() => undefined}\n  onDismiss={() => undefined}\n/>',
    },
  },
};
