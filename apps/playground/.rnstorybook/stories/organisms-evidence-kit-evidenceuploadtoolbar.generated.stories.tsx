import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/EvidenceUploadToolbar",
  id: "organisms-evidence-kit-evidenceuploadtoolbar",
  component: getFixture("EvidenceUploadToolbar").component,
  args: {
    ...{ allowCamera: true, allowGallery: true, allowDocument: true },
    ...getFixture("EvidenceUploadToolbar").props,
  },
  argTypes: {
    onPick: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(file: Attachment) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(file: Attachment) => void" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(message: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(message: string) => void" },
      },
    },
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
    allowDocument: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-evidence-kit-evidenceuploadtoolbar",
    docs: {
      description: {
        component:
          "Offers configurable camera, gallery and document picker actions; receives picked files through a callback.",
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
    <InteractiveExample name="EvidenceUploadToolbar" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadToolbar",
      fields: [
        { name: "onPick", expression: "()=>undefined" },
        { name: "onError", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        allowCamera: "true",
        allowGallery: "true",
        allowDocument: "true",
      },
      imports: 'import { EvidenceUploadToolbar } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceUploadToolbar onPick={() => undefined} onError={() => undefined} />",
    },
  },
};
