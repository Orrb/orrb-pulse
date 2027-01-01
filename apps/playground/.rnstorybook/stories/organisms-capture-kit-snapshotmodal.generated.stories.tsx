import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/SnapshotModal",
  id: "organisms-capture-kit-snapshotmodal",
  component: getFixture("SnapshotModal").component,
  args: { ...{}, ...getFixture("SnapshotModal").props },
  argTypes: {
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-capture-kit-snapshotmodal",
    docs: {
      description: {
        component:
          "Opens a focused native camera picker and emits the captured attachment.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SnapshotModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SnapshotModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onError", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SnapshotModal } from "@orrb/pulse";',
      setup: "",
      code: "<SnapshotModal\n  open\n  onClose={() => undefined}\n  onCapture={() => undefined}\n  onError={() => undefined}\n/>",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="SnapshotModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SnapshotModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onError", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { SnapshotModal } from "@orrb/pulse";',
      setup: "",
      code: "<SnapshotModal\n  open\n  onClose={() => undefined}\n  onCapture={() => undefined}\n  onError={() => undefined}\n/>",
    },
  },
};
