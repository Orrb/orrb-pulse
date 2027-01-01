import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/EvidenceAndAttachments",
  id: "organisms-reference-workflows-evidenceandattachments",
  component: getFixture("EvidenceAndAttachments").component,
  args: {
    ...{ readOnly: false },
    ...getFixture("EvidenceAndAttachments").props,
  },
  argTypes: {
    evidence: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment[]", required: true },
      table: { type: { summary: "Attachment[]" } },
    },
    attachments: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment[]", required: true },
      table: { type: { summary: "Attachment[]" } },
    },
    readOnly: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onEvidenceChange: {
      control: false,
      description: "",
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
    onAttachmentsChange: {
      control: false,
      description: "",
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
    pulseDocId: "organisms-reference-workflows-evidenceandattachments",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="EvidenceAndAttachments" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EvidenceAndAttachments",
      fields: [
        { name: "evidence", expression: "[]" },
        { name: "attachments", expression: "[]" },
        { name: "onEvidenceChange", expression: "()=>undefined" },
        { name: "onAttachmentsChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { readOnly: "false" },
      imports: 'import { EvidenceAndAttachments } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceAndAttachments\n  evidence={[]}\n  attachments={[]}\n  onEvidenceChange={() => undefined}\n  onAttachmentsChange={() => undefined}\n/>",
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => (
    <InteractiveExample name="EvidenceAndAttachments" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EvidenceAndAttachments",
      fields: [
        { name: "evidence", expression: "[]" },
        { name: "attachments", expression: "[]" },
        { name: "onEvidenceChange", expression: "()=>undefined" },
        { name: "onAttachmentsChange", expression: "()=>undefined" },
      ],
      explicit: ["readOnly"],
      defaults: { readOnly: "false" },
      imports: 'import { EvidenceAndAttachments } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceAndAttachments\n  evidence={[]}\n  attachments={[]}\n  onEvidenceChange={() => undefined}\n  onAttachmentsChange={() => undefined}\n  readOnly\n/>",
    },
  },
};
