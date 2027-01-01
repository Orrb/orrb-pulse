import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/EvidenceUpload",
  id: "organisms-reference-workflows-evidenceupload",
  component: getFixture("EvidenceUpload").component,
  args: {
    ...{ allowCamera: true, allowGallery: true, readOnly: false, maxFiles: 8 },
    ...getFixture("EvidenceUpload").props,
  },
  argTypes: {
    allowCamera: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    allowGallery: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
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
    maxFiles: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "8" },
      },
    },
    files: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "Attachment[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "Attachment[] | undefined" },
        defaultValue: { summary: "[]" },
      },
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
    pulseDocId: "organisms-reference-workflows-evidenceupload",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EvidenceUpload" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUpload",
      fields: [
        { name: "files", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        files: "[]",
        allowCamera: "true",
        allowGallery: "true",
        readOnly: "false",
        maxFiles: "8",
      },
      imports: 'import { EvidenceUpload } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceUpload onChange={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="EvidenceUpload" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUpload",
      fields: [
        { name: "files", expression: "[]" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["readOnly"],
      defaults: {
        files: "[]",
        allowCamera: "true",
        allowGallery: "true",
        readOnly: "false",
        maxFiles: "8",
      },
      imports: 'import { EvidenceUpload } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceUpload onChange={() => undefined} readOnly />",
    },
  },
};
