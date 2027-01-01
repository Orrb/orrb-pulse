import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/LinkModal",
  id: "organisms-future-patterns-linkmodal",
  component: getFixture("LinkModal").component,
  args: { ...{ defaultUrl: "" }, ...getFixture("LinkModal").props },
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
    onSave: {
      control: false,
      description: "",
      type: { name: "other", value: "(url: string) => void", required: true },
      table: { category: "Events", type: { summary: "(url: string) => void" } },
    },
    defaultUrl: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '""' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-linkmodal",
    docs: {
      description: {
        component: "Validates an HTTP(S) URL and emits it to the application.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LinkModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinkModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onSave", expression: "()=>undefined" },
        { name: "defaultUrl", expression: '"https://example.com"' },
      ],
      explicit: [],
      defaults: { defaultUrl: '""' },
      imports: 'import { LinkModal } from "@orrb/pulse";',
      setup: "",
      code: '<LinkModal\n  open\n  onClose={() => undefined}\n  onSave={() => undefined}\n  defaultUrl="https://example.com"\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="LinkModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LinkModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "onSave", expression: "()=>undefined" },
        { name: "defaultUrl", expression: '"https://example.com"' },
      ],
      explicit: ["open"],
      defaults: { defaultUrl: '""' },
      imports: 'import { LinkModal } from "@orrb/pulse";',
      setup: "",
      code: '<LinkModal\n  open\n  onClose={() => undefined}\n  onSave={() => undefined}\n  defaultUrl="https://example.com"\n/>',
    },
  },
};
