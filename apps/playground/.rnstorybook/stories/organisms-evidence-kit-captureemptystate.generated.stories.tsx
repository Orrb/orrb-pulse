import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/CaptureEmptyState",
  id: "organisms-evidence-kit-captureemptystate",
  component: getFixture("CaptureEmptyState").component,
  args: {
    ...{
      title: "No evidence captured",
      description: "Add a photo, recording or document.",
    },
    ...getFixture("CaptureEmptyState").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"No evidence captured"' },
      },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Add a photo, recording or document."' },
      },
    },
    onAction: {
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
    pulseDocId: "organisms-evidence-kit-captureemptystate",
    docs: {
      description: {
        component:
          "Provides an empty evidence state with an optional add action.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CaptureEmptyState" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CaptureEmptyState",
      fields: [{ name: "onAction", expression: "()=>undefined" }],
      explicit: [],
      defaults: {
        title: '"No evidence captured"',
        description: '"Add a photo, recording or document."',
      },
      imports: 'import { CaptureEmptyState } from "@orrb/pulse";',
      setup: "",
      code: "<CaptureEmptyState onAction={() => undefined} />",
    },
  },
};
