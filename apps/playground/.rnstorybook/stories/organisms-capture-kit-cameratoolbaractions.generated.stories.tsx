import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/CameraToolbarActions",
  id: "organisms-capture-kit-cameratoolbaractions",
  component: getFixture("CameraToolbarActions").component,
  args: { ...{}, ...getFixture("CameraToolbarActions").props },
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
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
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
    onCancel: {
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
    pulseDocId: "organisms-capture-kit-cameratoolbaractions",
    docs: {
      description: {
        component:
          "Groups capture and cancel actions with busy and disabled states.",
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
    <InteractiveExample name="CameraToolbarActions" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CameraToolbarActions",
      fields: [
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onCancel", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CameraToolbarActions } from "@orrb/pulse";',
      setup: "",
      code: "<CameraToolbarActions onCapture={() => undefined} onCancel={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => (
    <InteractiveExample name="CameraToolbarActions" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CameraToolbarActions",
      fields: [
        { name: "onCapture", expression: "()=>undefined" },
        { name: "onCancel", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports: 'import { CameraToolbarActions } from "@orrb/pulse";',
      setup: "",
      code: "<CameraToolbarActions onCapture={() => undefined} onCancel={() => undefined} disabled />",
    },
  },
};
