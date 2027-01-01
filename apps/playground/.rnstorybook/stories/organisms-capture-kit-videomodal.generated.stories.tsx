import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/VideoModal",
  id: "organisms-capture-kit-videomodal",
  component: getFixture("VideoModal").component,
  args: { ...{}, ...getFixture("VideoModal").props },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    error: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    recording: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    busy: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    onCapture: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((source: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((source: string) => void) | undefined" },
      },
    },
    onStop: {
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
    file: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment | undefined", required: false },
      table: { type: { summary: "Attachment | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-capture-kit-videomodal",
    docs: {
      description: {
        component:
          "Displays an existing video or source selection and host recording controls.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="VideoModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onStop", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { VideoModal } from "@orrb/pulse";',
      setup: "",
      code: "<VideoModal\n  open\n  onClose={() => undefined}\n  onCapture={() => undefined}\n  onStop={() => undefined}\n/>",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="VideoModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onStop", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { VideoModal } from "@orrb/pulse";',
      setup: "",
      code: "<VideoModal\n  open\n  onClose={() => undefined}\n  onCapture={() => undefined}\n  onStop={() => undefined}\n/>",
    },
  },
};
export const Example2: Story = {
  name: "Validation error",
  args: { error: "Choose a valid pickup point" },
  render: (args) => <InteractiveExample name="VideoModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onStop", expression: "()=>undefined" },
      ],
      explicit: ["error"],
      defaults: {},
      imports: 'import { VideoModal } from "@orrb/pulse";',
      setup: "",
      code: '<VideoModal\n  open\n  onClose={() => undefined}\n  onCapture={() => undefined}\n  onStop={() => undefined}\n  error="Choose a valid pickup point"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Recording",
  args: { recording: true },
  render: (args) => <InteractiveExample name="VideoModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onStop", expression: "()=>undefined" },
      ],
      explicit: ["recording"],
      defaults: {},
      imports: 'import { VideoModal } from "@orrb/pulse";',
      setup: "",
      code: "<VideoModal\n  open\n  onClose={() => undefined}\n  onCapture={() => undefined}\n  onStop={() => undefined}\n  recording\n/>",
    },
  },
};
