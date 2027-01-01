import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/EvidenceFlyout",
  id: "organisms-reference-patterns-evidenceflyout",
  component: getFixture("EvidenceFlyout").component,
  args: { ...{}, ...getFixture("EvidenceFlyout").props },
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
    allowCamera: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    allowGallery: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    readOnly: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    maxFiles: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    files: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "Attachment[] | undefined",
        required: false,
      },
      table: { type: { summary: "Attachment[] | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((files: Attachment[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((files: Attachment[]) => void) | undefined" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((message: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((message: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-evidenceflyout",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EvidenceFlyout" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceFlyout",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "files", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { EvidenceFlyout } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceFlyout open onClose={() => undefined} files={[]} onChange={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="EvidenceFlyout" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceFlyout",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "files", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["readOnly"],
      defaults: {},
      imports: 'import { EvidenceFlyout } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceFlyout\n  open\n  onClose={() => undefined}\n  files={[]}\n  onChange={() => undefined}\n  readOnly\n/>",
    },
  },
};
export const Example2: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="EvidenceFlyout" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceFlyout",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "files", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { EvidenceFlyout } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceFlyout open onClose={() => undefined} files={[]} onChange={() => undefined} />",
    },
  },
};
