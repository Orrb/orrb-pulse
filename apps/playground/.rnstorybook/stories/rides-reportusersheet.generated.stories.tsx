import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/ReportUserSheet",
  id: "rides-reportusersheet",
  component: getFixture("ReportUserSheet").component,
  args: { ...{}, ...getFixture("ReportUserSheet").props },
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
    onReport: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(reason: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(reason: string) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-reportusersheet",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ReportUserSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ReportUserSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onReport", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ReportUserSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ReportUserSheet open={false} onClose={() => undefined} onReport={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="ReportUserSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ReportUserSheet",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "onReport", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { ReportUserSheet } from "@orrb/pulse-rides";',
      setup: "",
      code: "<ReportUserSheet open onClose={() => undefined} onReport={() => undefined} />",
    },
  },
};
