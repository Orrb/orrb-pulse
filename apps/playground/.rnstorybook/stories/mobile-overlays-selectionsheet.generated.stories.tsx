import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/SelectionSheet",
  id: "mobile-overlays-selectionsheet",
  component: getFixture("SelectionSheet").component,
  args: { ...{}, ...getFixture("SelectionSheet").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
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
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    dismissible: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    fullScreen: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-selectionsheet",
    docs: {
      description: {
        component: "Selection Sheet using the supplied title, options, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SelectionSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectionSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "options", expression: '[{label:"Morning",value:"morning"}]' },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SelectionSheet } from "@orrb/pulse";',
      setup: "",
      code: '<SelectionSheet\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  options={[{label:"Morning",value:"morning"}]}\n  value="morning"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="SelectionSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SelectionSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "options", expression: '[{label:"Morning",value:"morning"}]' },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { SelectionSheet } from "@orrb/pulse";',
      setup: "",
      code: '<SelectionSheet\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  options={[{label:"Morning",value:"morning"}]}\n  value="morning"\n  onChange={() => undefined}\n/>',
    },
  },
};
