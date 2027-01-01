import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/EvidenceUploadBar",
  id: "organisms-reference-workflows-evidenceuploadbar",
  component: getFixture("EvidenceUploadBar").component,
  args: {
    ...{ allowCamera: true, allowGallery: true, readOnly: false, maxFiles: 8 },
    ...getFixture("EvidenceUploadBar").props,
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
    pulseDocId: "organisms-reference-workflows-evidenceuploadbar",
    docs: {
      description: {
        component:
          "Compatibility name for EvidenceUpload. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EvidenceUploadBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadBar",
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
      imports: 'import { EvidenceUploadBar } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceUploadBar onChange={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="EvidenceUploadBar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadBar",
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
      imports: 'import { EvidenceUploadBar } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceUploadBar onChange={() => undefined} readOnly />",
    },
  },
};
