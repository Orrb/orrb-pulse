import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/SmartCapture",
  id: "organisms-reference-workflows-smartcapture",
  component: getFixture("SmartCapture").component,
  args: { ...{ mode: "image" }, ...getFixture("SmartCapture").props },
  argTypes: {
    onCapture: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(file: Attachment) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(file: Attachment) => void" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(message: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(message: string) => void" },
      },
    },
    mode: {
      control: "select",
      options: ["image", "document", "camera"],
      description: "",
      type: {
        name: "enum",
        value: ["image", "document", "camera"],
        required: false,
      },
      table: {
        type: { summary: '"image" | "document" | "camera" | undefined' },
        defaultValue: { summary: '"image"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-workflows-smartcapture",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SmartCapture" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SmartCapture",
      fields: [
        { name: "onCapture", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { mode: '"image"' },
      imports: 'import { SmartCapture } from "@orrb/pulse";',
      setup: "",
      code: "<SmartCapture onCapture={() => undefined} onError={() => undefined} />",
    },
  },
};
