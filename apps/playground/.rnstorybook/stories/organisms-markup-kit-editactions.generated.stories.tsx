import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/EditActions",
  id: "organisms-markup-kit-editactions",
  component: getFixture("EditActions").component,
  args: {
    ...{ canUndo: false, canRedo: false },
    ...getFixture("EditActions").props,
  },
  argTypes: {
    canUndo: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    canRedo: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onUndo: {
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
    onRedo: {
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
    onSave: {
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
    pulseDocId: "organisms-markup-kit-editactions",
    docs: {
      description: {
        component:
          "Groups undo, redo and save actions, enabling them only when host callbacks and availability allow.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EditActions" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EditActions",
      fields: [
        { name: "canUndo", expression: "true" },
        { name: "canRedo", expression: "false" },
        { name: "onUndo", expression: "()=>undefined" },
        { name: "onRedo", expression: "()=>undefined" },
        { name: "onSave", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { canUndo: "false", canRedo: "false" },
      imports: 'import { EditActions } from "@orrb/pulse";',
      setup: "",
      code: "<EditActions\n  canUndo\n  onUndo={() => undefined}\n  onRedo={() => undefined}\n  onSave={() => undefined}\n/>",
    },
  },
};
