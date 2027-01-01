import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/AttachmentPreviewModal",
  id: "organisms-reference-workflows-attachmentpreviewmodal",
  component: getFixture("AttachmentPreviewModal").component,
  args: { ...{}, ...getFixture("AttachmentPreviewModal").props },
  argTypes: {
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    file: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment", required: true },
      table: { type: { summary: "Attachment" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    text: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    renderDocument: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((file: Attachment) => React.ReactNode) | undefined",
        required: false,
      },
      table: {
        type: {
          summary: "((file: Attachment) => React.ReactNode) | undefined",
        },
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
    pulseDocId: "organisms-reference-workflows-attachmentpreviewmodal",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="AttachmentPreviewModal" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AttachmentPreviewModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        {
          name: "file",
          expression:
            '{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}',
        },
        { name: "text", expression: '"Meet near the security booth."' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AttachmentPreviewModal } from "@orrb/pulse";',
      setup: "",
      code: '<AttachmentPreviewModal\n  open\n  onClose={() => undefined}\n  file={{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}}\n  text="Meet near the security booth."\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="AttachmentPreviewModal" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AttachmentPreviewModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        {
          name: "file",
          expression:
            '{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}',
        },
        { name: "text", expression: '"Meet near the security booth."' },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { AttachmentPreviewModal } from "@orrb/pulse";',
      setup: "",
      code: '<AttachmentPreviewModal\n  open\n  onClose={() => undefined}\n  file={{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}}\n  text="Meet near the security booth."\n/>',
    },
  },
};
