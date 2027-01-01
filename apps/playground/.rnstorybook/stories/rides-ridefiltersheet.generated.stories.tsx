import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Discovery & routes/RideFilterSheet",
  id: "rides-ridefiltersheet",
  component: getFixture("RideFilterSheet").component,
  args: { ...{}, ...getFixture("RideFilterSheet").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: { name: "other", value: "string[]", required: true },
      table: { type: { summary: "string[]" } },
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
      type: { name: "other", value: "(v: string[]) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string[]) => void" } },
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
    pulseDocId: "rides-ridefiltersheet",
    docs: {
      description: {
        component:
          "Compatibility name for FilterSheet. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RideFilterSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideFilterSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "options", expression: '[{label:"Morning",value:"morning"}]' },
        { name: "value", expression: '["morning"]' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RideFilterSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideFilterSheet\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  options={[{label:"Morning",value:"morning"}]}\n  value={["morning"]}\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="RideFilterSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RideFilterSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "options", expression: '[{label:"Morning",value:"morning"}]' },
        { name: "value", expression: '["morning"]' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { RideFilterSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: '<RideFilterSheet\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  options={[{label:"Morning",value:"morning"}]}\n  value={["morning"]}\n  onChange={() => undefined}\n/>',
    },
  },
};
